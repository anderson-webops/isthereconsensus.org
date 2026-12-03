import type { Model } from "mongoose";
import mongoose, { Schema } from "mongoose";

export interface IAccountEmailChallenge {
	_id: mongoose.Types.ObjectId;
	purpose: "registration" | "email_change";
	email: string;
	name?: string;
	passwordHash?: string;
	accountId?: mongoose.Types.ObjectId;
	accountType?: "user" | "admin";
	sessionVersion?: number;
	tokenHash: string;
	attempts: number;
	expiresAt: Date;
	consumedAt?: Date;
	createdAt: Date;
}

const accountEmailChallengeSchema = new Schema<IAccountEmailChallenge>(
	{
		purpose: {
			type: String,
			required: true,
			enum: ["registration", "email_change"]
		},
		email: {
			type: String,
			required: true,
			lowercase: true,
			trim: true
		},
		name: { type: String },
		passwordHash: { type: String, select: false },
		accountId: { type: Schema.Types.ObjectId },
		accountType: {
			type: String,
			enum: ["user", "admin"]
		},
		sessionVersion: { type: Number, min: 0 },
		tokenHash: { type: String, required: true, select: false },
		attempts: {
			type: Number,
			required: true,
			default: 0,
			min: 0
		},
		expiresAt: { type: Date, required: true },
		consumedAt: { type: Date }
	},
	{
		timestamps: { createdAt: true, updatedAt: false }
	}
);

accountEmailChallengeSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
accountEmailChallengeSchema.index({ purpose: 1, email: 1, createdAt: -1 });
accountEmailChallengeSchema.index({ purpose: 1, accountId: 1, createdAt: -1 });

export const AccountEmailChallenge: Model<IAccountEmailChallenge>
	= mongoose.model<IAccountEmailChallenge>("AccountEmailChallenge", accountEmailChallengeSchema);
