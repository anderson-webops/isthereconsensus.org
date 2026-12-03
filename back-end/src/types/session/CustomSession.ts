export interface CustomSession {
	userID?: string;
	adminID?: string;
	adminExpiresAt?: number;
	sessionVersion?: number;
}
