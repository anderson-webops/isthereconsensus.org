import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { questionCanBeRouted } from "../src/utils/questionRouting.js";

describe("editorial question routing", () => {
	it("keeps ordinary open and previously linked questions available", () => {
		assert.equal(questionCanBeRouted({ status: "open", routingStatus: "unassigned" }), true);
		assert.equal(questionCanBeRouted({ status: "open", routingStatus: "linked" }), true);
	});

	it("respects administrative moderation and closed states", () => {
		assert.equal(questionCanBeRouted({ status: "flagged", routingStatus: "unassigned" }), false);
		assert.equal(questionCanBeRouted({ status: "archived", routingStatus: "unassigned" }), false);
		assert.equal(questionCanBeRouted({ status: "open", routingStatus: "duplicate" }), false);
		assert.equal(questionCanBeRouted({
			status: "open",
			moderatedAt: new Date()
		}), false);
	});
});
