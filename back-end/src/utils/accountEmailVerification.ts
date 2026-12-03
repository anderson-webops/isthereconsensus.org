import { spawn } from "node:child_process";
import { createHash, randomBytes } from "node:crypto";
import { constants } from "node:fs";
import { access } from "node:fs/promises";
import { env } from "node:process";
import { AccountEmailIssueBudget } from "../models/schemas/AccountEmailIssueBudget.js";
import { accountEmailSchema } from "./accountValidation.js";

const MAIL_TIMEOUT_MS = 10_000;
const SENDMAIL_PATH = "/usr/sbin/sendmail";
const ISSUE_WINDOW_MS = 15 * 60_000;
const ISSUE_LIMIT = 5;

export function hashEmailCode(code: string) {
	return createHash("sha256").update(code).digest("hex");
}

export function createEmailCode() {
	return randomBytes(24).toString("base64url");
}

function configuredSender() {
	const sender = accountEmailSchema.safeParse(env.ACCOUNT_MAIL_FROM);
	if (!sender.success) throw new Error("Account verification mail is not configured.");
	return sender.data;
}

export async function assertAccountEmailDeliveryReady(required = true) {
	if (!required) return;
	configuredSender();
	try {
		await access(SENDMAIL_PATH, constants.X_OK);
	}
	catch {
		throw new Error("Account verification mail transport is unavailable.");
	}
}

async function reserveEmailAttempt(address: string) {
	const now = Date.now();
	const windowStart = Math.floor(now / ISSUE_WINDOW_MS) * ISSUE_WINDOW_MS;
	const key = createHash("sha256").update(address).digest("hex");
	const filter = {
		_id: `${windowStart}:${key}`,
		count: { $lt: ISSUE_LIMIT }
	};
	try {
		await AccountEmailIssueBudget.findOneAndUpdate(
			filter,
			{
				$inc: { count: 1 },
				$setOnInsert: {
					expiresAt: new Date(windowStart + ISSUE_WINDOW_MS * 2)
				}
			},
			{ upsert: true, returnDocument: "after" }
		);
		return true;
	}
	catch (error) {
		if (typeof error === "object" && error !== null && "code" in error && error.code === 11000) {
			const claimed = await AccountEmailIssueBudget.findOneAndUpdate(
				filter,
				{
					$inc: { count: 1 }
				},
				{ returnDocument: "after" }
			);
			return Boolean(claimed);
		}
		throw error;
	}
}

async function sendWithLocalMail(to: string, code: string) {
	const sender = configuredSender();
	const recipient = accountEmailSchema.safeParse(to);
	if (!recipient.success || recipient.data.startsWith("-")) {
		throw new Error("Account verification recipient is invalid.");
	}
	const message = [
		`From: ${sender}`,
		`To: ${recipient.data}`,
		"Subject: Verify your IsThereConsensus email",
		"MIME-Version: 1.0",
		"Content-Type: text/plain; charset=utf-8",
		"",
		"Enter this code to verify your email address:",
		code,
		"",
		"This code expires in 15 minutes. If you did not request it, ignore this message.",
		""
	].join("\r\n");
	await new Promise<void>((resolve, reject) => {
		const child = spawn(SENDMAIL_PATH, ["-i", "-f", sender, recipient.data], {
			stdio: ["pipe", "ignore", "ignore"],
			timeout: MAIL_TIMEOUT_MS
		});
		child.once("error", () => reject(new Error("Account verification mail is unavailable.")));
		child.once("close", (code) => {
			if (code === 0) resolve();
			else reject(new Error("Account verification mail was not accepted."));
		});
		child.stdin.on("error", () => {});
		child.stdin.end(message);
	});
}

export const accountEmailVerification = {
	reserve: reserveEmailAttempt,
	send: sendWithLocalMail
};
