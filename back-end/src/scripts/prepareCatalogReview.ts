import { execFileSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { createCatalogReviewProposal } from "../utils/catalogReviewProposal.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");
const git = (...args: string[]) => execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();
const [option, ...extra] = process.argv.slice(2);
if (extra.length || (option !== undefined && option !== "--citation-titles" && option !== "--publisher-notices")) {
	throw new Error("Expected no arguments, --citation-titles or --publisher-notices.");
}
const scope = option === "--publisher-notices"
	? "publisher-notices"
	: option === "--citation-titles"
		? "citation-titles"
		: "initial";
if (git("status", "--porcelain")) throw new Error("Commit the reviewed catalog before preparing a publication proposal.");
process.stdout.write(`${JSON.stringify(createCatalogReviewProposal({
	commit: git("rev-parse", "HEAD"),
	tree: git("rev-parse", "HEAD^{tree}")
}, scope), null, 2)}\n`);
