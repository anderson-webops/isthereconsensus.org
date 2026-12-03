import type { Types } from "mongoose";
import type { IQuestion } from "../models/schemas/Question.js";
import { Question } from "../models/schemas/Question.js";

export function questionCanBeRouted(question: Pick<IQuestion, "status" | "routingStatus" | "moderatedAt">) {
	return question.status === "open" && question.routingStatus !== "duplicate" && question.moderatedAt == null;
}

export async function linkRoutableQuestion(
	questionId: Types.ObjectId,
	topicId: Types.ObjectId | string,
	claimId: Types.ObjectId,
	editorId: Types.ObjectId
) {
	const result = await Question.updateOne(
		{
			_id: questionId,
			topic: topicId,
			status: "open",
			routingStatus: { $ne: "duplicate" },
			moderatedAt: null
		},
		{
			$set: {
				claim: claimId,
				routingStatus: "linked",
				linkedBy: editorId,
				linkedAt: new Date()
			}
		},
		{ runValidators: true }
	);
	return result.matchedCount === 1;
}
