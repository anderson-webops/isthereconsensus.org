import type { RequestHandler } from "express";
import type { IAdmin } from "../types/entities/IAdmin.js";
import type { IUser } from "../types/entities/IUser.js";
import type { CustomSession } from "../types/session/CustomSession.js";
import type { AccountActivityActor, AccountActivityTarget } from "../utils/accountActivity.js";
import argon2 from "argon2";
import mongoose from "mongoose";
import { AccountEmailChallenge } from "../models/schemas/AccountEmailChallenge.js";
import { Admin } from "../models/schemas/Admin.js";
import { User } from "../models/schemas/User.js";
import { emailFingerprint, recordAccountActivity } from "../utils/accountActivity.js";
import { accountEmailVerification, createEmailCode, hashEmailCode } from "../utils/accountEmailVerification.js";
import {
	adminPasswordSchema,
	emailChangeSchema,
	emailVerificationSchema,
	firstValidationError,
	loginSchema,
	passwordChangeSchema,
	registrationSchema
} from "../utils/accountValidation.js";
import { adminIsEnabled } from "../utils/adminAccess.js";
import { ADMIN_SESSION_MAX_AGE_MS, adminSessionIsValid } from "../utils/adminSession.js";
import { verifyCaptcha } from "../utils/captcha.js";
import { logError } from "../utils/safeLog.js";

type Entity = IUser | IAdmin;

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;
const TERMS_VERSION = "2026-04-11";
const EMAIL_CODE_TTL_MS = 15 * 60 * 1000;
const dummyPasswordHash = argon2.hash("not-a-real-account-password");

function accountType(entity: Entity): "admin" | "user" {
	return entity instanceof Admin
		? "admin"
		: "user";
}

function accountTarget(entity: Entity): AccountActivityTarget {
	return {
		id: entity._id.toString(),
		type: accountType(entity),
		email: entity.email
	};
}

function accountActor(entity: Entity): AccountActivityActor {
	return {
		id: entity._id.toString(),
		type: accountType(entity)
	};
}

function sessionVersion(entity: Entity) {
	return Number(entity.sessionVersion || 0);
}

function clearSession(req: Parameters<RequestHandler>[0]) {
	(req.session as unknown) = null;
}

function hasAmbiguousIdentity(session: CustomSession | undefined) {
	return Boolean(session?.userID && session?.adminID);
}

function setSession(req: Parameters<RequestHandler>[0], entity: Entity) {
	const session = req.session as CustomSession;
	session.sessionVersion = sessionVersion(entity);
	if (entity instanceof Admin) {
		session.adminID = entity._id.toString();
		session.userID = undefined;
	}
	else {
		session.adminID = undefined;
		session.adminExpiresAt = undefined;
		session.userID = entity._id.toString();
	}
}

function currentEntity(req: Parameters<RequestHandler>[0]): Entity | null {
	return req.currentAdmin ?? req.currentUser ?? null;
}

async function consumeDummyPasswordCheck(password: string) {
	const hash = await dummyPasswordHash;
	await argon2.verify(hash, password);
}

function loginFailureReason(disabledAdmin: boolean, matchesExactlyOneAccount: boolean) {
	if (disabledAdmin) return "disabled_account";
	return matchesExactlyOneAccount ? "bad_credentials" : "unknown_or_ambiguous_account";
}

function configureLoginSession(req: Parameters<RequestHandler>[0], entity: Entity, rememberRequested: boolean) {
	const options = (req.sessionOptions ??= {});
	const admin = entity instanceof Admin;
	const remember = !admin && rememberRequested;
	if (admin) {
		(req.session as CustomSession).adminExpiresAt = Date.now() + ADMIN_SESSION_MAX_AGE_MS;
	}
	options.maxAge = admin
		? ADMIN_SESSION_MAX_AGE_MS
		: remember ? THIRTY_DAYS_MS : undefined;
	return {
		remember: remember ? "true" : "false",
		sessionClass: admin
			? "admin_8h"
			: remember ? "remembered_user" : "browser_session"
	};
}

export const registerUser: RequestHandler = async (req, res) => {
	const parsed = registrationSchema.safeParse(req.body);
	if (!parsed.success) {
		return res.status(400).json({
			error: firstValidationError(parsed.error)
		});
	}

	const captcha = await verifyCaptcha(parsed.data.captchaToken, req.ip);
	if (!captcha.ok) {
		return res.status(403).json({ error: captcha.error || "Captcha verification failed." });
	}
	if (!(await accountEmailVerification.reserve(parsed.data.email))) {
		return res.status(429).json({ error: "Try again later." });
	}

	const code = createEmailCode();
	const challenge = await AccountEmailChallenge.create({
		purpose: "registration",
		name: parsed.data.name,
		email: parsed.data.email,
		passwordHash: await argon2.hash(parsed.data.password),
		tokenHash: hashEmailCode(code),
		expiresAt: new Date(Date.now() + EMAIL_CODE_TTL_MS)
	});
	try {
		await accountEmailVerification.send(parsed.data.email, code);
	}
	catch {
		await AccountEmailChallenge.deleteOne({ _id: challenge._id });
		return res.status(503).json({ error: "Email verification is unavailable." });
	}

	return res.status(202).json({
		requestId: challenge._id.toString(),
		message: "Check your email for a verification code."
	});
};

async function consumeEmailChallenge(
	requestId: string,
	code: string,
	purpose: "registration" | "email_change",
	identity: Record<string, unknown> = {}
) {
	const filter = {
		_id: new mongoose.Types.ObjectId(requestId),
		purpose,
		...identity,
		tokenHash: hashEmailCode(code),
		attempts: { $lt: 5 },
		expiresAt: {
			$gt: new Date()
		},
		consumedAt: { $exists: false }
	};
	const challenge = await AccountEmailChallenge.findOneAndUpdate(
		filter,
		{
			$set: {
				consumedAt: new Date()
			}
		},
		{ returnDocument: "after" }
	).select("+passwordHash");
	if (!challenge) {
		await AccountEmailChallenge.updateOne(
			{
				_id: filter._id,
				purpose,
				...identity,
				attempts: { $lt: 5 },
				expiresAt: {
					$gt: new Date()
				},
				consumedAt: { $exists: false }
			},
			{
				$inc: { attempts: 1 }
			}
		);
	}
	return challenge;
}

export const confirmRegistration: RequestHandler = async (req, res) => {
	const parsed = emailVerificationSchema.safeParse(req.body);
	if (!parsed.success) {
		return res.status(400).json({ error: "Verification could not be completed." });
	}
	const challenge = await consumeEmailChallenge(parsed.data.requestId, parsed.data.code, "registration");
	if (!challenge?.name || !challenge.passwordHash?.startsWith("$argon2id$")) {
		return res.status(400).json({ error: "Verification could not be completed." });
	}
	const [existingUser, existingAdmin] = await Promise.all([
		User.exists({ email: challenge.email }),
		Admin.exists({ email: challenge.email })
	]);
	if (existingUser || existingAdmin) {
		return res.status(400).json({ error: "Verification could not be completed." });
	}
	const user = new User({
		name: challenge.name,
		email: challenge.email,
		password: challenge.passwordHash,
		termsVersion: TERMS_VERSION,
		termsAcceptedAt: challenge.createdAt
	});
	user.$locals.verifiedEmailPasswordHash = challenge.passwordHash;
	try {
		await user.save();
	}
	catch (error) {
		if (typeof error === "object" && error !== null && "code" in error && error.code === 11000) {
			return res.status(400).json({ error: "Verification could not be completed." });
		}
		throw error;
	}
	setSession(req, user);
	await recordAccountActivity({
		req,
		action: "user.registered",
		actor: { type: "anonymous" },
		target: accountTarget(user),
		metadata: { source: "verified_registration", termsVersion: TERMS_VERSION }
	});

	return res.status(201).json({ currentUser: user, currentAdmin: null });
};

export const login: RequestHandler = async (req, res) => {
	const parsed = loginSchema.safeParse(req.body);
	if (!parsed.success) {
		return res.status(400).json({ error: "Email and password are required." });
	}

	if (parsed.data.captchaToken) {
		const captcha = await verifyCaptcha(parsed.data.captchaToken, req.ip);
		if (!captcha.ok) {
			return res.status(403).json({ error: captcha.error || "Captcha verification failed." });
		}
	}

	const [user, admin] = await Promise.all([
		User.findOne({ email: parsed.data.email }).exec(),
		Admin.findOne({ email: parsed.data.email }).exec()
	]);
	const matchesExactlyOneAccount = Number(Boolean(user)) + Number(Boolean(admin)) === 1;
	const entity = matchesExactlyOneAccount
		? (admin ?? user)
		: null;
	const matches = entity
		? await entity.comparePassword(parsed.data.password)
		: (await consumeDummyPasswordCheck(parsed.data.password), false);
	const disabledAdmin = entity instanceof Admin && !adminIsEnabled(entity);

	if (!entity || !matches || disabledAdmin) {
		await recordAccountActivity({
			req,
			action: "login.failed",
			actor: { type: "anonymous" },
			target: entity
				? accountTarget(entity)
				: { type: "unknown", email: parsed.data.email },
			metadata: {
				reason: loginFailureReason(disabledAdmin, matchesExactlyOneAccount)
			}
		});
		return res.status(403).json({ error: "Invalid email or password." });
	}

	setSession(req, entity);
	const metadata = configureLoginSession(req, entity, parsed.data.remember);

	await recordAccountActivity({
		req,
		action: "login.success",
		actor: accountActor(entity),
		target: accountTarget(entity),
		metadata
	});

	return entity instanceof Admin
		? res.json({ currentAdmin: entity, currentUser: null })
		: res.json({ currentUser: entity, currentAdmin: null });
};

export const logout: RequestHandler = async (req, res) => {
	const session = req.session as CustomSession;
	clearSession(req);

	if (session?.adminID && !adminSessionIsValid(session)) return res.sendStatus(200);

	try {
		const entity = hasAmbiguousIdentity(session)
			? null
			: session?.adminID
				? await Admin.findById(session.adminID)
				: session?.userID
					? await User.findById(session.userID)
					: null;

		if (entity && session.sessionVersion === sessionVersion(entity)) {
			await recordAccountActivity({
				req,
				action: "logout",
				actor: accountActor(entity),
				target: accountTarget(entity)
			});
		}
	}
	catch (error) {
		logError("Logout audit lookup failed", error);
	}

	return res.sendStatus(200);
};

export const me: RequestHandler = async (req, res) => {
	const session = req.session as CustomSession | undefined;
	if (hasAmbiguousIdentity(session) || (session?.adminID && !adminSessionIsValid(session))) {
		clearSession(req);
		return res.json({ currentUser: null, currentAdmin: null });
	}
	let entity: Entity | null = null;
	if (session?.adminID) entity = await Admin.findById(session.adminID);
	else if (session?.userID) entity = await User.findById(session.userID);

	if (
		!entity
		|| (entity instanceof Admin && !adminIsEnabled(entity))
		|| session?.sessionVersion !== sessionVersion(entity)
	) {
		if (session?.adminID || session?.userID) clearSession(req);
		return res.json({ currentUser: null, currentAdmin: null });
	}

	return entity instanceof Admin
		? res.json({ currentAdmin: entity, currentUser: null })
		: res.json({ currentUser: entity, currentAdmin: null });
};

export const changeEmail: RequestHandler = async (req, res) => {
	const entity = currentEntity(req);
	if (!entity) return res.status(403).json({ error: "Login required." });

	const parsed = emailChangeSchema.safeParse(req.body);
	if (!parsed.success) {
		return res.status(400).json({
			error: firstValidationError(parsed.error)
		});
	}

	if (!(await entity.comparePassword(parsed.data.currentPassword))) {
		return res.status(403).json({ error: "Current password is incorrect." });
	}
	if (!(await accountEmailVerification.reserve(parsed.data.email))) {
		return res.status(429).json({ error: "Try again later." });
	}

	const code = createEmailCode();
	const challenge = await AccountEmailChallenge.create({
		purpose: "email_change",
		email: parsed.data.email,
		accountId: entity._id,
		accountType: accountType(entity),
		sessionVersion: sessionVersion(entity),
		tokenHash: hashEmailCode(code),
		expiresAt: new Date(Date.now() + EMAIL_CODE_TTL_MS)
	});
	try {
		await accountEmailVerification.send(parsed.data.email, code);
	}
	catch {
		await AccountEmailChallenge.deleteOne({ _id: challenge._id });
		return res.status(503).json({ error: "Email verification is unavailable." });
	}
	return res.status(202).json({
		requestId: challenge._id.toString(),
		message: "Check the new address for a verification code."
	});
};

export const confirmEmailChange: RequestHandler = async (req, res) => {
	const entity = currentEntity(req);
	if (!entity) return res.status(403).json({ error: "Login required." });
	const parsed = emailVerificationSchema.safeParse(req.body);
	if (!parsed.success) {
		return res.status(400).json({ error: "Verification could not be completed." });
	}
	const challenge = await consumeEmailChallenge(parsed.data.requestId, parsed.data.code, "email_change", {
		accountId: entity._id,
		accountType: accountType(entity),
		sessionVersion: sessionVersion(entity)
	});
	if (!challenge) {
		return res.status(400).json({ error: "Verification could not be completed." });
	}
	const isAdmin = entity instanceof Admin;
	const conflicts = await Promise.all([
		User.exists(isAdmin
			? { email: challenge.email }
			: {
					email: challenge.email,
					_id: { $ne: entity._id }
				}),
		Admin.exists(isAdmin
			? {
					email: challenge.email,
					_id: { $ne: entity._id }
				}
			: { email: challenge.email })
	]);
	if (conflicts.some(Boolean)) {
		return res.status(400).json({ error: "Verification could not be completed." });
	}

	const previousEmail = entity.email;
	entity.email = challenge.email;
	entity.sessionVersion = sessionVersion(entity) + 1;
	try {
		await entity.save();
	}
	catch (error) {
		if (typeof error === "object" && error !== null && "code" in error && error.code === 11000) {
			return res.status(400).json({ error: "Verification could not be completed." });
		}
		throw error;
	}
	setSession(req, entity);

	const previousEmailFingerprint = emailFingerprint(previousEmail);
	const newEmailFingerprint = emailFingerprint(challenge.email);
	await recordAccountActivity({
		req,
		action: "email.changed",
		actor: accountActor(entity),
		target: accountTarget(entity),
		metadata: {
			previousEmailHash: previousEmailFingerprint.targetEmailHash,
			previousEmailDomain: previousEmailFingerprint.targetEmailDomain,
			newEmailHash: newEmailFingerprint.targetEmailHash,
			newEmailDomain: newEmailFingerprint.targetEmailDomain
		}
	});

	return entity instanceof Admin
		? res.json({ message: "Email updated successfully.", currentAdmin: entity, currentUser: null })
		: res.json({ message: "Email updated successfully.", currentUser: entity, currentAdmin: null });
};

export const changePassword: RequestHandler = async (req, res) => {
	const entity = currentEntity(req);
	if (!entity) return res.status(403).json({ error: "Login required." });

	const parsed = passwordChangeSchema.safeParse(req.body);
	if (!parsed.success) {
		return res.status(400).json({
			error: firstValidationError(parsed.error)
		});
	}
	if (entity instanceof Admin) {
		const adminPassword = adminPasswordSchema.safeParse(parsed.data.newPassword);
		if (!adminPassword.success) {
			return res.status(400).json({
				error: firstValidationError(adminPassword.error)
			});
		}
	}
	if (!(await entity.comparePassword(parsed.data.currentPassword))) {
		return res.status(403).json({ error: "Current password is incorrect." });
	}

	entity.password = parsed.data.newPassword;
	entity.sessionVersion = sessionVersion(entity) + 1;
	await entity.save();
	setSession(req, entity);

	await recordAccountActivity({
		req,
		action: "password.changed",
		actor: accountActor(entity),
		target: accountTarget(entity),
		metadata: {
			revokedOtherSessions: "true"
		}
	});
	return res.json({ message: "Password updated successfully." });
};
