import type { RequestHandler } from "express";
import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import argon2 from "argon2";
import mongoose from "mongoose";
import { changeEmail, changePassword, confirmEmailChange, confirmRegistration, login, logout, me, registerUser } from "../src/controllers/authController.js";
import { optionalAuth, requireAdmin, requireUser } from "../src/middleware/auth.js";
import { AccountActivityLog } from "../src/models/schemas/AccountActivityLog.js";
import { AccountEmailChallenge } from "../src/models/schemas/AccountEmailChallenge.js";
import { Admin } from "../src/models/schemas/Admin.js";
import { User } from "../src/models/schemas/User.js";
import { accountEmailVerification, assertAccountEmailDeliveryReady, hashEmailCode } from "../src/utils/accountEmailVerification.js";

const originals = {
	accountActivityCreate: AccountActivityLog.create,
	challengeCreate: AccountEmailChallenge.create,
	challengeDeleteOne: AccountEmailChallenge.deleteOne,
	challengeFindOneAndUpdate: AccountEmailChallenge.findOneAndUpdate,
	challengeUpdateOne: AccountEmailChallenge.updateOne,
	mailReserve: accountEmailVerification.reserve,
	mailSend: accountEmailVerification.send,
	adminExists: Admin.exists,
	adminFindById: Admin.findById,
	adminFindOne: Admin.findOne,
	userExists: User.exists,
	userFindById: User.findById,
	userFindOne: User.findOne,
	userSave: User.prototype.save
};

const originalCaptchaSecret = process.env.CAPTCHA_SECRET;
const originalMailFrom = process.env.ACCOUNT_MAIL_FROM;

function mockResponse() {
	return {
		statusCode: 200,
		body: undefined as unknown,
		status(code: number) {
			this.statusCode = code;
			return this;
		},
		json(payload: unknown) {
			this.body = payload;
			return this;
		},
		sendStatus(code: number) {
			this.statusCode = code;
			return this;
		}
	};
}

async function runHandler(handler: RequestHandler, req: any, res = mockResponse()) {
	await handler(req, res as any, () => undefined);
	return res;
}

function account() {
	const user = new User({
		_id: new mongoose.Types.ObjectId(),
		name: "Account Owner",
		email: "owner@example.com",
		password: "existing-password-hash",
		sessionVersion: 4
	});
	(user as any).comparePassword = async (password: string) => password === "correct current password";
	(user as any).save = async () => user;
	return user;
}

afterEach(() => {
	AccountActivityLog.create = originals.accountActivityCreate;
	AccountEmailChallenge.create = originals.challengeCreate;
	AccountEmailChallenge.deleteOne = originals.challengeDeleteOne;
	AccountEmailChallenge.findOneAndUpdate = originals.challengeFindOneAndUpdate;
	AccountEmailChallenge.updateOne = originals.challengeUpdateOne;
	accountEmailVerification.reserve = originals.mailReserve;
	accountEmailVerification.send = originals.mailSend;
	Admin.exists = originals.adminExists;
	Admin.findById = originals.adminFindById;
	Admin.findOne = originals.adminFindOne;
	User.exists = originals.userExists;
	User.findById = originals.userFindById;
	User.findOne = originals.userFindOne;
	User.prototype.save = originals.userSave;
	process.env.CAPTCHA_SECRET = originalCaptchaSecret;
	if (originalMailFrom === undefined) delete process.env.ACCOUNT_MAIL_FROM;
	else process.env.ACCOUNT_MAIL_FROM = originalMailFrom;
});

describe("account security", () => {
	it("requires a validated sender before production mail activation", async () => {
		delete process.env.ACCOUNT_MAIL_FROM;
		await assert.rejects(assertAccountEmailDeliveryReady(), /not configured/);
		process.env.ACCOUNT_MAIL_FROM = "invalid\r\nInjected: header";
		await assert.rejects(assertAccountEmailDeliveryReady(), /not configured/);
	});

	it("returns the same pending response for occupied and free registration addresses without creating a session", async () => {
		delete process.env.CAPTCHA_SECRET;
		accountEmailVerification.reserve = (async () => true) as any;
		accountEmailVerification.send = (async () => {}) as any;
		AccountEmailChallenge.create = (async () => ({
			_id: new mongoose.Types.ObjectId()
		})) as any;
		User.exists = (async () => {
			throw new Error("availability lookup must wait for proof");
		}) as any;
		Admin.exists = (async () => {
			throw new Error("availability lookup must wait for proof");
		}) as any;
		const responses = [];
		for (const email of ["occupied@example.com", "free@example.com"]) {
			const session: Record<string, unknown> = {};
			const response = await runHandler(registerUser, {
				body: {
					name: "Reader",
					email,
					password: "valid-password-123",
					acceptTerms: true
				},
				ip: "198.51.100.10",
				session
			});
			assert.equal(response.statusCode, 202);
			assert.deepEqual(session, {});
			responses.push(response.body as { message: string });
		}
		assert.equal(responses[0].message, responses[1].message);
	});

	it("does not create an account when verification mail is unavailable", async () => {
		delete process.env.CAPTCHA_SECRET;
		let reserved = 0;
		let removed = 0;
		accountEmailVerification.reserve = (async () => {
			reserved++;
			return true;
		}) as any;
		accountEmailVerification.send = (async () => {
			throw new Error("synthetic mail failure");
		}) as any;
		AccountEmailChallenge.create = (async () => ({
			_id: new mongoose.Types.ObjectId()
		})) as any;
		AccountEmailChallenge.deleteOne = (async () => {
			removed++;
			return {};
		}) as any;
		User.prototype.save = (async () => {
			throw new Error("account must not be saved");
		}) as any;
		const session: Record<string, unknown> = {};
		const response = await runHandler(registerUser, {
			body: {
				name: "Reader",
				email: "reader@example.com",
				password: "valid-password-123",
				acceptTerms: true
			},
			ip: "198.51.100.10",
			session
		});
		assert.equal(response.statusCode, 503);
		assert.equal(reserved, 1);
		assert.equal(removed, 1);
		assert.deepEqual(session, {});
	});

	it("consumes registration proof once and saves the stored password hash", async () => {
		const requestId = new mongoose.Types.ObjectId();
		const code = "a".repeat(32);
		const passwordHash = await argon2.hash("valid-password-123");
		let consumed = false;
		let savedPassword = "";
		let savedId = "";
		AccountEmailChallenge.findOneAndUpdate = ((filter: any) => ({
			select: async () => {
				assert.equal(filter.tokenHash, hashEmailCode(code));
				if (consumed) return null;
				consumed = true;
				return {
					name: "Reader",
					email: "reader@example.com",
					passwordHash,
					createdAt: new Date()
				};
			}
		})) as any;
		AccountEmailChallenge.updateOne = (async () => ({})) as any;
		User.exists = (async () => null) as any;
		Admin.exists = (async () => null) as any;
		User.prototype.save = (async function (this: any) {
			savedPassword = this.password;
			savedId = this._id.toString();
			return this;
		}) as any;
		AccountActivityLog.create = (async (entry: unknown) => entry) as any;
		const request = {
			body: {
				requestId: requestId.toString(),
				code
			},
			session: {},
			headers: {},
			socket: {},
			get: () => ""
		};
		const accepted = await runHandler(confirmRegistration, request);
		assert.equal(accepted.statusCode, 201);
		assert.ok(savedId);
		assert.equal(savedPassword, passwordHash);
		assert.equal(await argon2.verify(savedPassword, "valid-password-123"), true);
		assert.equal((request.session as { userID?: string }).userID, savedId);
		assert.equal(JSON.stringify(accepted.body).includes(passwordHash), false);

		const replay = await runHandler(confirmRegistration, { ...request, session: {} });
		assert.equal(replay.statusCode, 400);
	});

	it("rejects unverified or expired registration codes without creating an account", async () => {
		let saved = false;
		AccountEmailChallenge.findOneAndUpdate = ((filter: any) => ({
			select: async () => {
				assert.ok(filter.expiresAt.$gt instanceof Date);
				assert.deepEqual(filter.attempts, { $lt: 5 });
				return null;
			}
		})) as any;
		AccountEmailChallenge.updateOne = (async () => ({})) as any;
		User.prototype.save = (async function (this: any) {
			saved = true;
			return this;
		}) as any;
		const response = await runHandler(confirmRegistration, {
			body: {
				requestId: new mongoose.Types.ObjectId().toString(),
				code: "b".repeat(32)
			},
			session: {}
		});
		assert.equal(response.statusCode, 400);
		assert.equal(saved, false);
	});

	it("allows a new proof after a failed account save without replaying the consumed code", async () => {
		delete process.env.CAPTCHA_SECRET;
		const challenges = new Map<string, any>();
		const codes = new Map<string, string>();
		let latestId = "";
		let failSave = true;
		accountEmailVerification.reserve = (async () => true) as any;
		AccountEmailChallenge.create = (async (input: any) => {
			latestId = new mongoose.Types.ObjectId().toString();
			challenges.set(latestId, {
				...input,
				createdAt: new Date(),
				consumed: false
			});
			return {
				_id: new mongoose.Types.ObjectId(latestId)
			};
		}) as any;
		accountEmailVerification.send = (async (_address: string, code: string) => {
			codes.set(latestId, code);
		}) as any;
		AccountEmailChallenge.findOneAndUpdate = ((filter: any) => ({
			select: async () => {
				const stored = challenges.get(filter._id.toString());
				if (!stored || stored.consumed || stored.tokenHash !== filter.tokenHash) return null;
				stored.consumed = true;
				return stored;
			}
		})) as any;
		AccountEmailChallenge.updateOne = (async () => ({})) as any;
		User.exists = (async () => null) as any;
		Admin.exists = (async () => null) as any;
		User.prototype.save = (async function (this: any) {
			if (failSave) throw new Error("synthetic database interruption");
			return this;
		}) as any;
		AccountActivityLog.create = (async (entry: unknown) => entry) as any;
		const register = () => runHandler(registerUser, {
			body: {
				name: "Reader",
				email: "reader@example.com",
				password: "valid-password-123",
				acceptTerms: true
			},
			ip: "198.51.100.10",
			session: {}
		});
		const firstPending = await register();
		assert.equal(firstPending.statusCode, 202);
		const firstId = (firstPending.body as { requestId: string }).requestId;
		const verify = (requestId: string, code: string) => runHandler(confirmRegistration, {
			body: { requestId, code },
			session: {},
			headers: {},
			socket: {},
			get: () => ""
		});
		await assert.rejects(verify(firstId, codes.get(firstId)!), /synthetic database interruption/);
		assert.equal((await verify(firstId, codes.get(firstId)!)).statusCode, 400);
		failSave = false;
		const secondPending = await register();
		assert.equal(secondPending.statusCode, 202);
		const secondId = (secondPending.body as { requestId: string }).requestId;
		assert.equal((await verify(secondId, codes.get(secondId)!)).statusCode, 201);
	});

	it("requires mailbox proof before changing email and revokes older sessions afterward", async () => {
		const user = account();
		const challengeId = new mongoose.Types.ObjectId();
		let sentCode = "";
		accountEmailVerification.reserve = (async () => true) as any;
		accountEmailVerification.send = (async (_address: string, code: string) => {
			sentCode = code;
		}) as any;
		AccountEmailChallenge.create = (async (input: any) => ({ ...input, _id: challengeId })) as any;
		AccountEmailChallenge.findOneAndUpdate = ((filter: any) => ({
			select: async () => {
				assert.equal(filter.tokenHash, hashEmailCode(sentCode));
				assert.equal(filter.accountId.toString(), user._id.toString());
				assert.equal(filter.sessionVersion, 4);
				return { email: "new.owner@example.com" };
			}
		})) as any;
		User.exists = (async () => null) as any;
		Admin.exists = (async () => null) as any;
		AccountActivityLog.create = (async (entry: unknown) => entry) as any;
		const session = {
			userID: user._id.toString(),
			sessionVersion: 4
		};

		const pending = await runHandler(
			changeEmail,
			{
				body: {
					email: "new.owner@example.com",
					currentPassword: "correct current password"
				},
				currentUser: user,
				session,
				headers: {},
				socket: {},
				get: () => ""
			}
		);

		assert.equal(pending.statusCode, 202);
		assert.equal(user.email, "owner@example.com");
		assert.equal(user.sessionVersion, 4);
		assert.equal(session.sessionVersion, 4);
		assert.equal(sentCode.length, 32);

		const response = await runHandler(confirmEmailChange, {
			body: {
				requestId: challengeId.toString(),
				code: sentCode
			},
			currentUser: user,
			session,
			headers: {},
			socket: {},
			get: () => ""
		});
		assert.equal(response.statusCode, 200);
		assert.equal(user.email, "new.owner@example.com");
		assert.equal(user.sessionVersion, 5);
		assert.equal(session.sessionVersion, 5);
	});

	it("requires the current password before changing an email", async () => {
		const user = account();
		const response = await runHandler(
			changeEmail,
			{
				body: {
					email: "attacker@example.com",
					currentPassword: "wrong password"
				},
				currentUser: user,
				session: {
					userID: user._id.toString(),
					sessionVersion: 4
				}
			}
		);

		assert.equal(response.statusCode, 403);
		assert.equal(user.email, "owner@example.com");
		assert.equal(user.sessionVersion, 4);
	});

	it("rejects short replacement passwords before mutating the account", async () => {
		const user = account();
		const response = await runHandler(
			changePassword,
			{
				body: {
					currentPassword: "correct current password",
					newPassword: "short"
				},
				currentUser: user,
				session: {
					userID: user._id.toString(),
					sessionVersion: 4
				}
			}
		);

		assert.equal(response.statusCode, 400);
		assert.equal(user.sessionVersion, 4);
	});

	it("keeps admin replacement passwords on the stronger minimum", async () => {
		const admin = new Admin({
			_id: new mongoose.Types.ObjectId(),
			name: "Administrator",
			email: "admin@example.com",
			password: "existing-password-hash",
			sessionVersion: 2,
			editAdmins: false,
			saveEdit: "Edit"
		});
		(admin as any).comparePassword = async () => true;
		(admin as any).save = async () => admin;

		const response = await runHandler(
			changePassword,
			{
				body: {
					currentPassword: "correct current password",
					newPassword: "twelve chars"
				},
				currentAdmin: admin,
				session: {
					adminID: admin._id.toString(),
					sessionVersion: 2
				}
			}
		);

		assert.equal(response.statusCode, 400);
		assert.equal(admin.sessionVersion, 2);
	});

	it("caps admin login cookies at eight hours even when remember is requested", async () => {
		const admin = new Admin({
			_id: new mongoose.Types.ObjectId(),
			name: "Administrator",
			email: "admin@example.com",
			password: "existing-password-hash",
			sessionVersion: 2,
			editAdmins: false,
			saveEdit: "Edit"
		});
		(admin as any).comparePassword = async () => true;
		User.findOne = (() => ({
			exec: async () => null
		})) as any;
		Admin.findOne = (() => ({
			exec: async () => admin
		})) as any;
		AccountActivityLog.create = (async (entry: unknown) => entry) as any;
		const req: any = {
			body: {
				email: "admin@example.com",
				password: "correct current password",
				remember: true
			},
			session: {},
			headers: {},
			socket: {},
			get: () => ""
		};

		const response = await runHandler(login, req);

		assert.equal(response.statusCode, 200);
		assert.equal(req.session.adminID, admin._id.toString());
		assert.equal(req.session.userID, undefined);
		assert.equal(req.sessionOptions.maxAge, 8 * 60 * 60 * 1000);
		assert.ok(req.session.adminExpiresAt > Date.now());
		assert.ok(req.session.adminExpiresAt <= Date.now() + req.sessionOptions.maxAge);

		(admin as any).save = async () => admin;
		const previousExpiry = Date.now() + 60_000;
		req.session.adminExpiresAt = previousExpiry;
		req.currentAdmin = admin;
		req.body = {
			currentPassword: "correct current password",
			newPassword: "new synthetic account password"
		};
		assert.equal((await runHandler(changePassword, req)).statusCode, 200);
		assert.equal(req.session.adminExpiresAt, previousExpiry);
	});

	it("rejects a disabled admin even when the submitted password is correct", async () => {
		const admin = new Admin({
			_id: new mongoose.Types.ObjectId(),
			enabled: false,
			name: "Disabled administrator",
			email: "disabled-admin@example.com",
			password: "existing-password-hash",
			sessionVersion: 7,
			editAdmins: false,
			saveEdit: "Edit"
		});
		(admin as any).comparePassword = async () => true;
		User.findOne = (() => ({
			exec: async () => null
		})) as any;
		Admin.findOne = (() => ({
			exec: async () => admin
		})) as any;
		AccountActivityLog.create = (async (entry: unknown) => entry) as any;
		const req: any = {
			body: {
				email: "disabled-admin@example.com",
				password: "correct current password"
			},
			session: {},
			headers: {},
			socket: {},
			get: () => ""
		};

		const response = await runHandler(login, req);

		assert.equal(response.statusCode, 403);
		assert.deepEqual(response.body, { error: "Invalid email or password." });
		assert.equal(req.session.adminID, undefined);
	});

	it("revokes a disabled admin session at every authorization check", async () => {
		const admin = new Admin({
			_id: new mongoose.Types.ObjectId(),
			enabled: false,
			name: "Disabled administrator",
			email: "disabled-admin@example.com",
			password: "existing-password-hash",
			sessionVersion: 7,
			editAdmins: false,
			saveEdit: "Edit"
		});
		let accountReads = 0;
		Admin.findById = (async () => {
			accountReads += 1;
			return admin;
		}) as any;
		const req: any = {
			session: {
				adminID: admin._id.toString(),
				adminExpiresAt: Date.now() + 60_000,
				sessionVersion: 7
			}
		};

		const response = await runHandler(requireAdmin, req);

		assert.equal(response.statusCode, 403);
		assert.equal(req.session, null);
		assert.deepEqual(response.body, { error: "Session expired" });
		assert.equal(accountReads, 1);
	});

	it("enforces the admin lifetime across protected, account-status, optional-auth and logout handlers", async () => {
		const admin = new Admin({
			_id: new mongoose.Types.ObjectId(),
			enabled: true,
			name: "Administrator",
			email: "admin@example.com",
			password: "existing-password-hash",
			sessionVersion: 2
		});
		let accountReads = 0;
		Admin.findById = (async () => {
			accountReads += 1;
			return admin;
		}) as any;
		const adminID = admin._id.toString();
		const requestWithExpiry = (adminExpiresAt?: number): any => ({
			session: { adminID, sessionVersion: 2, adminExpiresAt }
		});
		const expiredAt = Date.now() - 1;
		const tooFarAhead = Date.now() + 9 * 60 * 60 * 1000;
		for (const adminExpiresAt of [undefined, expiredAt, tooFarAhead]) {
			const req = requestWithExpiry(adminExpiresAt);
			assert.equal((await runHandler(requireAdmin, req)).statusCode, 403);
			assert.equal(req.session, null);
		}

		const statusRequest = requestWithExpiry(expiredAt);
		const optionalRequest = requestWithExpiry(expiredAt);
		const logoutRequest = requestWithExpiry(expiredAt);
		assert.deepEqual((await runHandler(me, statusRequest)).body, { currentUser: null, currentAdmin: null });
		assert.equal(statusRequest.session, null);
		let continued = false;
		await optionalAuth(optionalRequest, mockResponse() as any, () => {
			continued = true;
		});
		assert.ok(continued);
		assert.equal(optionalRequest.session, null);
		assert.equal((await runHandler(logout, logoutRequest)).statusCode, 200);
		assert.equal(logoutRequest.session, null);
		assert.equal(accountReads, 0);

		const current = requestWithExpiry(Date.now() + 60_000);
		assert.equal((await runHandler(requireAdmin, current)).statusCode, 200);
		assert.equal(current.currentAdmin, admin);
		assert.equal(accountReads, 1);
	});

	it("invalidates a cookie whose session version no longer matches the account", async () => {
		const user = account();
		User.findById = (async () => user) as any;
		const req: any = {
			session: {
				userID: user._id.toString(),
				sessionVersion: 3
			}
		};
		const response = await runHandler(requireUser, req);

		assert.equal(response.statusCode, 403);
		assert.equal(req.session, null);
		assert.deepEqual(response.body, { error: "Session expired" });
	});

	it("clears a stale optional session and continues as an anonymous request", async () => {
		const user = account();
		User.findById = (async () => user) as any;
		const req: any = {
			session: {
				userID: user._id.toString(),
				sessionVersion: 3
			}
		};
		const response = mockResponse();
		let continued = false;

		await optionalAuth(req, response as any, () => {
			continued = true;
		});

		assert.equal(continued, true);
		assert.equal(req.session, null);
		assert.equal(req.currentUser, undefined);
		assert.equal(response.statusCode, 200);
	});

	it("rejects a session that claims both user and admin identities", async () => {
		const req: any = {
			session: {
				userID: new mongoose.Types.ObjectId().toString(),
				adminID: new mongoose.Types.ObjectId().toString(),
				sessionVersion: 0
			}
		};
		const response = await runHandler(requireAdmin, req);

		assert.equal(response.statusCode, 403);
		assert.equal(req.session, null);
		assert.deepEqual(response.body, { error: "Invalid session" });
	});

	it("treats an ambiguous identity as logged out on the public account-status route", async () => {
		const req: any = {
			session: {
				userID: new mongoose.Types.ObjectId().toString(),
				adminID: new mongoose.Types.ObjectId().toString(),
				sessionVersion: 0
			}
		};
		const response = await runHandler(me, req);

		assert.equal(response.statusCode, 200);
		assert.equal(req.session, null);
		assert.deepEqual(response.body, { currentUser: null, currentAdmin: null });
	});

	it("clears the browser session even when the logout audit lookup cannot reach the database", async () => {
		User.findById = (async () => {
			throw new Error("database unavailable");
		}) as any;
		const req: any = {
			session: {
				userID: new mongoose.Types.ObjectId().toString(),
				sessionVersion: 4
			}
		};

		const response = await runHandler(logout, req);

		assert.equal(response.statusCode, 200);
		assert.equal(req.session, null);
	});
});
