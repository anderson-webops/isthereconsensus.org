import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { Types } from "mongoose";
import { Claim } from "../src/models/schemas/Claim.js";
import { invalidateEvidenceLandscapeApproval } from "../src/utils/claimSourceMutation.js";

describe("evidence approval after source changes", () => {
	it("clears an existing approval and public visibility", () => {
		const claim = new Claim();
		const { workflow, publicFlags } = claim.evidenceLandscape;
		workflow.status = "approved";
		workflow.reviewedById = new Types.ObjectId();
		workflow.approvedById = new Types.ObjectId();
		workflow.publishedAt = new Date();
		publicFlags.showEvidenceLandscape = true;

		invalidateEvidenceLandscapeApproval(claim);

		assert.equal(workflow.status, "draft");
		assert.equal(workflow.reviewedById, undefined);
		assert.equal(workflow.approvedById, undefined);
		assert.equal(workflow.publishedAt, undefined);
		assert.equal(publicFlags.showEvidenceLandscape, false);
	});

	it("preserves an editorial request for changes", () => {
		const claim = new Claim();
		claim.evidenceLandscape.workflow.status = "changes_requested";

		invalidateEvidenceLandscapeApproval(claim);

		assert.equal(claim.evidenceLandscape.workflow.status, "changes_requested");
	});
});
