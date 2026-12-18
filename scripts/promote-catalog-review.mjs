import { createHash } from "node:crypto";
import { constants } from "node:fs";
import { open, writeFile } from "node:fs/promises";
import process from "node:process";
import { parseArgs } from "node:util";
import mongoose from "mongoose";
import { canonicalRefreshJSON, RefreshConflict, refreshDigest } from "../back-end/src/utils/claimRefreshPromotion.ts";
import { resolveMongoConfiguration } from "../back-end/src/utils/mongoConfiguration.ts";
import { applyCatalogBatch, prepareCatalogBatch, rehearsalScope } from "./lib/catalog-review-publication.mjs";

async function privateFile(path, maxBytes, digest) {
	const file = await open(path, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
	try {
		const stat = await file.stat();
		if (!stat.isFile() || !stat.size || stat.size > maxBytes || stat.uid !== process.getuid() || (stat.mode & 0o077) !== 0) {
			throw new RefreshConflict("Expected a bounded, owner-only regular file.");
		}
		if (!digest) return JSON.parse(await file.readFile("utf8"));
		const hash = createHash("sha256");
		for await (const chunk of file.createReadStream({ autoClose: false })) hash.update(chunk);
		if (hash.digest("hex") !== digest) throw new RefreshConflict("Backup digest mismatch.");
	}
	finally {
		await file.close();
	}
}

async function main() {
	const { values } = parseArgs({
		options: {
			preview: { type: "boolean" },
			ids: { type: "string" },
			plan: { type: "string" },
			apply: { type: "string" },
			approval: { type: "string" },
			backup: { type: "string" }
		}
	});
	const { preview, ids, plan, apply, approval, backup } = values;
	const isPreview = preview && ids && Object.keys(values).length === 3;
	const isApply = ["rehearsal", "publication"].includes(apply) && approval && backup && Object.keys(values).length === 4;
	if (!plan || !(isPreview || isApply)) {
		throw new RefreshConflict("See docs/catalog-review-publication.md for preview and protected apply requirements.");
	}
	let reviewed;
	let evidence;
	if (apply) {
		reviewed = await privateFile(plan, 8 * 1024 * 1024);
		evidence = await privateFile(approval, 4096);
		if (evidence.mode !== apply || evidence.planSha256 !== refreshDigest(reviewed) || !/^[a-f0-9]{64}$/.test(evidence.backupSha256)) {
			throw new RefreshConflict("Approval must match the selected mode and reviewed plan.");
		}
		await privateFile(backup, Number.MAX_SAFE_INTEGER, evidence.backupSha256);
	}
	const { uri } = await resolveMongoConfiguration();
	await mongoose.connect(uri, {
		autoIndex: false,
		autoCreate: false,
		connectTimeoutMS: 10000,
		serverSelectionTimeoutMS: 10000,
		socketTimeoutMS: 70000
	});
	if (preview) {
		if (!/^\d+(?:,\d+){0,19}$/.test(ids)) throw new RefreshConflict("Use comma-separated article numbers.");
		const batch = await prepareCatalogBatch(ids.split(",").map(Number));
		await writeFile(plan, canonicalRefreshJSON(batch), { mode: 0o600, flag: "wx" });
		console.log(JSON.stringify({
			status: "preview",
			count: batch.ids.length,
			planSha256: refreshDigest(batch)
		}));
	}
	else {
		const status = await applyCatalogBatch(reviewed, evidence);
		console.log(JSON.stringify({
			mode: apply,
			status,
			count: reviewed.ids.length,
			planSha256: evidence.planSha256,
			...(apply === "rehearsal" && status === "already_applied" && {
				rehearsedScopeSha256: rehearsalScope(reviewed, evidence.backupSha256)
			})
		}));
	}
}

try {
	await main();
}
catch (error) {
	console.error(error instanceof RefreshConflict
		? error.message
		: "Catalog operation failed. Inspect the protected environment before proceeding.");
	process.exitCode = 1;
}
finally {
	await mongoose.disconnect();
}
