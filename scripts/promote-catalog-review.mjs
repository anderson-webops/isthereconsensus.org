import { RefreshConflict } from "../back-end/src/utils/claimRefreshPromotion.ts";
import { runCatalogCommand } from "./lib/catalog-command.mjs";
import { applyCatalogBatch, prepareCatalogBatch, rehearsalScope } from "./lib/catalog-review-publication.mjs";

await runCatalogCommand({
	selector: "ids",
	prepare(ids) {
		if (!/^\d+(?:,\d+){0,19}$/.test(ids)) throw new RefreshConflict("Use comma-separated article numbers.");
		return prepareCatalogBatch(ids.split(",").map(Number));
	},
	applyBatch: applyCatalogBatch,
	scope: rehearsalScope
});
