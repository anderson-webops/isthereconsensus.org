import type { CustomSession } from "../types/session/CustomSession.js";

export const ADMIN_SESSION_MAX_AGE_MS = 8 * 60 * 60 * 1000;

export function adminSessionIsValid(session: CustomSession | undefined, now = Date.now()) {
	const expiresAt = session?.adminExpiresAt;
	return typeof expiresAt === "number"
		&& Number.isSafeInteger(expiresAt)
		&& expiresAt > now
		&& expiresAt <= now + ADMIN_SESSION_MAX_AGE_MS;
}
