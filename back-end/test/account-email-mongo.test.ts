import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { env, pid } from "node:process";
import { it } from "node:test";
import argon2 from "argon2";
import cookieSession from "cookie-session";
import express from "express";
import mongoose from "mongoose";
import { AccountEmailChallenge } from "../src/models/schemas/AccountEmailChallenge.js";
import { AccountEmailIssueBudget } from "../src/models/schemas/AccountEmailIssueBudget.js";
import { Admin } from "../src/models/schemas/Admin.js";
import { User } from "../src/models/schemas/User.js";
import { authRoutes } from "../src/routes/authRoutes.js";
import { accountEmailVerification, createEmailCode, hashEmailCode } from "../src/utils/accountEmailVerification.js";

const testMongoUri = env.ACCOUNT_EMAIL_TEST_MONGO_URI;

it("enforces atomic email issue limits and one-time proof in isolated MongoDB", { skip: !testMongoUri }, async () => {
	const parsedUri = new URL(testMongoUri!);
	assert.ok(["127.0.0.1", "localhost"].includes(parsedUri.hostname));
	assert.equal(parsedUri.username, "");
	assert.equal(parsedUri.password, "");
	const databaseName = `account-email-test-${pid}-${randomBytes(4).toString("hex")}`;
	await mongoose.connect(testMongoUri!, { dbName: databaseName, serverSelectionTimeoutMS: 5_000 });
	try {
		await Promise.all([
			AccountEmailChallenge.init(),
			AccountEmailIssueBudget.init(),
			Admin.init(),
			User.init()
		]);
		const issued = await Promise.all(
			Array.from({ length: 8 }, () => accountEmailVerification.reserve("reader@example.invalid"))
		);
		assert.equal(issued.filter(Boolean).length, 5);
		assert.equal(issued.filter(result => !result).length, 3);

		const code = createEmailCode();
		const challenge = await AccountEmailChallenge.create({
			purpose: "registration",
			email: "reader@example.invalid",
			name: "Reader",
			passwordHash: await argon2.hash("valid-password-123"),
			tokenHash: hashEmailCode(code),
			expiresAt: new Date(Date.now() + 60_000)
		});
		const accepted = await Promise.all(Array.from({ length: 2 }, () => AccountEmailChallenge.findOneAndUpdate(
			{
				_id: challenge._id,
				purpose: "registration",
				tokenHash: hashEmailCode(code),
				attempts: { $lt: 5 },
				expiresAt: {
					$gt: new Date()
				},
				consumedAt: { $exists: false }
			},
			{
				$set: {
					consumedAt: new Date()
				}
			},
			{ returnDocument: "after" }
		).select("+passwordHash")));
		assert.equal(accepted.filter(Boolean).length, 1);

		const verifiedChallenge = accepted.find(Boolean)!;
		const user = new User({
			name: verifiedChallenge.name,
			email: verifiedChallenge.email,
			password: verifiedChallenge.passwordHash
		});
		user.$locals.verifiedEmailPasswordHash = user.password;
		await user.save();
		const persisted = await User.findById(user._id);
		assert.ok(persisted);
		assert.equal(await persisted.comparePassword("valid-password-123"), true);
	}
	finally {
		await mongoose.connection.dropDatabase();
		await mongoose.disconnect();
	}
});

it("keeps account existence and sessions indistinguishable until mailbox proof", { skip: !testMongoUri }, async () => {
	const parsedUri = new URL(testMongoUri!);
	assert.ok(["127.0.0.1", "localhost"].includes(parsedUri.hostname));
	assert.equal(parsedUri.username, "");
	assert.equal(parsedUri.password, "");
	const databaseName = `account-email-http-${pid}-${randomBytes(4).toString("hex")}`;
	await mongoose.connect(testMongoUri!, { dbName: databaseName, serverSelectionTimeoutMS: 5_000 });
	const originalSend = accountEmailVerification.send;
	const originalCaptchaSecret = env.CAPTCHA_SECRET;
	const sentCodes = new Map<string, string>();
	accountEmailVerification.send = async (address, code) => {
		sentCodes.set(address, code);
	};
	delete env.CAPTCHA_SECRET;
	const app = express();
	app.use(express.json());
	app.use(cookieSession({
		name: "account-test",
		keys: ["synthetic-test-key"]
	}));
	app.use("/auth", authRoutes);
	const server = app.listen(0, "127.0.0.1");
	try {
		await Promise.all([
			AccountEmailChallenge.init(),
			AccountEmailIssueBudget.init(),
			Admin.init(),
			User.init()
		]);
		const occupied = new User({ name: "Existing", email: "occupied@example.invalid", password: "valid-password-123" });
		await occupied.save();
		const address = server.address();
		assert.ok(address && typeof address !== "string");
		const baseUrl = `http://127.0.0.1:${address.port}/auth`;
		const registration = async (email: string) => fetch(`${baseUrl}/register`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				name: "Reader",
				email,
				password: "valid-password-123",
				acceptTerms: true
			})
		});
		const occupiedResponse = await registration("occupied@example.invalid");
		const freeResponse = await registration("free@example.invalid");
		assert.equal(occupiedResponse.status, 202);
		assert.equal(freeResponse.status, 202);
		assert.equal(occupiedResponse.headers.get("set-cookie"), null);
		assert.equal(freeResponse.headers.get("set-cookie"), null);
		const occupiedBody = await occupiedResponse.json();
		const freeBody = await freeResponse.json();
		assert.deepEqual(Object.keys(occupiedBody).sort(), Object.keys(freeBody).sort());
		assert.equal(occupiedBody.message, freeBody.message);
		assert.equal(await User.countDocuments(), 1);

		const confirmation = await fetch(`${baseUrl}/register/confirm`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				requestId: freeBody.requestId,
				code: sentCodes.get("free@example.invalid")
			})
		});
		assert.equal(confirmation.status, 201);
		assert.ok(confirmation.headers.get("set-cookie"));
		assert.equal(await User.countDocuments(), 2);
		const oldCookie = confirmation.headers.getSetCookie().map(cookie => cookie.split(";")[0]).join("; ");
		const emailChange = async (email: string) => fetch(`${baseUrl}/email`, {
			method: "PATCH",
			headers: { "Content-Type": "application/json", "Cookie": oldCookie },
			body: JSON.stringify({ email, currentPassword: "valid-password-123" })
		});
		const occupiedChange = await emailChange("occupied@example.invalid");
		const freeChange = await emailChange("new@example.invalid");
		assert.equal(occupiedChange.status, 202);
		assert.equal(freeChange.status, 202);
		const occupiedChangeBody = await occupiedChange.json();
		const freeChangeBody = await freeChange.json();
		assert.deepEqual(Object.keys(occupiedChangeBody).sort(), Object.keys(freeChangeBody).sort());
		assert.equal(occupiedChangeBody.message, freeChangeBody.message);
		assert.equal((await User.findOne({ email: "free@example.invalid" }))?.email, "free@example.invalid");
		const changed = await fetch(`${baseUrl}/email/confirm`, {
			method: "POST",
			headers: { "Content-Type": "application/json", "Cookie": oldCookie },
			body: JSON.stringify({
				requestId: freeChangeBody.requestId,
				code: sentCodes.get("new@example.invalid")
			})
		});
		assert.equal(changed.status, 200);
		assert.ok(changed.headers.get("set-cookie"));
		assert.equal((await User.findOne({ email: "new@example.invalid" }))?.email, "new@example.invalid");
		const staleSession = await fetch(`${baseUrl}/me`, {
			headers: { Cookie: oldCookie }
		});
		assert.equal((await staleSession.json()).currentUser, null);
		const admin = new Admin({ name: "Administrator", email: "admin@example.invalid", password: "valid-admin-password-123" });
		await admin.save();
		const adminLogin = await fetch(`${baseUrl}/login`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ email: "admin@example.invalid", password: "valid-admin-password-123" })
		});
		assert.equal(adminLogin.status, 200);
		const adminCookie = adminLogin.headers.getSetCookie().map(cookie => cookie.split(";")[0]).join("; ");
		const adminChange = await fetch(`${baseUrl}/email`, {
			method: "PATCH",
			headers: { "Content-Type": "application/json", "Cookie": adminCookie },
			body: JSON.stringify({ email: "admin-new@example.invalid", currentPassword: "valid-admin-password-123" })
		});
		assert.equal(adminChange.status, 202);
		const adminPending = await adminChange.json();
		assert.equal((await Admin.findById(admin._id))?.email, "admin@example.invalid");
		const adminConfirmed = await fetch(`${baseUrl}/email/confirm`, {
			method: "POST",
			headers: { "Content-Type": "application/json", "Cookie": adminCookie },
			body: JSON.stringify({
				requestId: adminPending.requestId,
				code: sentCodes.get("admin-new@example.invalid")
			})
		});
		assert.equal(adminConfirmed.status, 200);
		assert.equal((await Admin.findById(admin._id))?.email, "admin-new@example.invalid");
		const replay = await fetch(`${baseUrl}/register/confirm`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				requestId: freeBody.requestId,
				code: sentCodes.get("free@example.invalid")
			})
		});
		assert.equal(replay.status, 400);
	}
	finally {
		accountEmailVerification.send = originalSend;
		env.CAPTCHA_SECRET = originalCaptchaSecret;
		await new Promise<void>(resolve => server.close(() => resolve()));
		await mongoose.connection.dropDatabase();
		await mongoose.disconnect();
	}
});
