import { applyAdditions, prepareAdditions, rehearsalScope } from "./lib/catalog-additions.mjs";
import { runCatalogCommand } from "./lib/catalog-command.mjs";

await runCatalogCommand({
	selector: "batch",
	prepare: prepareAdditions,
	applyBatch: applyAdditions,
	scope: rehearsalScope
});
