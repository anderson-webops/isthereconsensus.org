import { execFileSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { createCatalogReviewProposal } from "../utils/catalogReviewProposal.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");
const git = (...args: string[]) => execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();
const args = process.argv.slice(2);
if (args.length > 1 || (args.length && args[0] !== "--citation-titles")) {
	throw new Error("Expected no arguments or --citation-titles.");
}
if (git("status", "--porcelain")) throw new Error("Commit the reviewed catalog before preparing a publication proposal.");
process.stdout.write(`${JSON.stringify(createCatalogReviewProposal({
	commit: git("rev-parse", "HEAD"),
	tree: git("rev-parse", "HEAD^{tree}")
}, args.length ? "citation-titles" : "initial"), null, 2)}\n`);
