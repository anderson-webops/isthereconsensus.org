import type { ClientSession, HydratedDocument, Types } from "mongoose";
import type { ClaimStatus, IClaim } from "../models/schemas/Claim.js";
import mongoose from "mongoose";
import { Claim } from "../models/schemas/Claim.js";

export class ClaimSourceMutationError extends Error {
	constructor(public readonly status: 400 | 403 | 404, message: string) {
		super(message);
	}
}

export function invalidateEvidenceLandscapeApproval(claim: Pick<IClaim, "evidenceLandscape">) {
	const workflow = claim.evidenceLandscape.workflow;
	workflow.status = workflow.status === "changes_requested"
		? "changes_requested"
		: "draft";
	workflow.reviewedById = undefined;
	workflow.approvedById = undefined;
	workflow.publishedAt = undefined;
	claim.evidenceLandscape.publicFlags.showEvidenceLandscape = false;
}

export async function mutateClaimSources<Result>(
	claimId: Types.ObjectId,
	allowedStatuses: readonly ClaimStatus[],
	mutate: (claim: HydratedDocument<IClaim>, session: ClientSession, fromStatus: string) => Promise<Result>
) {
	const session = await mongoose.startSession();
	try {
		const outcome = await session.withTransaction(async () => {
			const claim = await Claim.findById(claimId).session(session);
			if (!claim) throw new ClaimSourceMutationError(404, "Claim not found.");
			if (!allowedStatuses.includes(claim.status)) {
				throw new ClaimSourceMutationError(
					403,
					"Claim edits require draft status, or needs-update status for an admin. Use the review workflow for published or archived records."
				);
			}
			const fromStatus = claim.evidenceLandscape.workflow.status;
			claim.sourceRevision = (claim.sourceRevision ?? 0) + 1;
			invalidateEvidenceLandscapeApproval(claim);
			await claim.save({ session });
			return { result: await mutate(claim, session, fromStatus) };
		}, {
			readConcern: { level: "snapshot" },
			writeConcern: { w: "majority" },
			readPreference: "primary",
			maxCommitTimeMS: 10_000,
			timeoutMS: 30_000
		});
		if (outcome === undefined) throw new Error("Claim source mutation did not complete.");
		return outcome.result;
	}
	finally {
		await session.endSession();
	}
}
