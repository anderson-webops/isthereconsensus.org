import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { lstat } from "node:fs/promises";
import { isAbsolute } from "node:path";
import { test } from "node:test";
import mongoose from "mongoose";
import { QuestionFlag, submitQuestionFlag } from "../src/models/schemas/QuestionFlag.js";

const socket = process.env.CONSENSUS_TEST_MONGO_SOCKET;

test("ordinary flag retries preserve the report and its completed review", { skip: !socket }, async () => {
	assert.ok(socket && isAbsolute(socket) && socket.endsWith(".sock"));
	assert.ok((await lstat(socket)).isSocket());
	const database = `consensus_flag_${randomUUID().replaceAll("-", "")}`;
	await mongoose.connect(`mongodb://${encodeURIComponent(socket)}/${database}`, {
		serverSelectionTimeoutMS: 3000
	});
	try {
		await QuestionFlag.init();
		const identity = {
			question: new mongoose.Types.ObjectId(),
			reporter: new mongoose.Types.ObjectId(),
			reporterModel: "User" as const
		};
		const submission = { reporterName: "Test Reporter", reason: "needs-sources" as const, note: "Please add a source." };
		const first = await submitQuestionFlag(identity, submission);
		assert.equal(first.created, true);
		assert.equal(first.flag?.status, "open");
		assert.ok(first.flag?.createdAt instanceof Date);
		const retry = await submitQuestionFlag(identity, submission);
		assert.equal(retry.created, false);
		assert.deepEqual(retry.flag, first.flag);

		const review = await QuestionFlag.findById(first.flag._id);
		assert.ok(review);
		review.status = "reviewed";
		review.reviewNote = "The source was added.";
		review.reviewedAt = new Date();
		review.reviewedBy = new mongoose.Types.ObjectId();
		await review.save();
		const storedReview = await QuestionFlag.findById(review._id).lean();
		const afterReview = await submitQuestionFlag(identity, submission);
		assert.equal(afterReview.created, false);
		assert.equal(afterReview.flag?.status, "reviewed");
		assert.deepEqual(afterReview.flag, storedReview);
		assert.equal(await QuestionFlag.countDocuments(identity), 1);
	}
	finally {
		try {
			await mongoose.connection.dropDatabase();
		}
		finally {
			await mongoose.disconnect();
		}
	}
});
