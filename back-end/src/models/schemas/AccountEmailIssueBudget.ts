import type { Model } from "mongoose";
import mongoose, { Schema } from "mongoose";

interface IAccountEmailIssueBudget {
	_id: string;
	count: number;
	expiresAt: Date;
}

const accountEmailIssueBudgetSchema = new Schema<IAccountEmailIssueBudget>({
	_id: { type: String, required: true },
	count: { type: Number, required: true },
	expiresAt: { type: Date, required: true }
});

accountEmailIssueBudgetSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const AccountEmailIssueBudget: Model<IAccountEmailIssueBudget>
	= mongoose.model<IAccountEmailIssueBudget>("AccountEmailIssueBudget", accountEmailIssueBudgetSchema);
