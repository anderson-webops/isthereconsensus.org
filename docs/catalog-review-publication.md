# December 2026 catalog correction batches

Use the operator script from the reviewed tooling commit in an isolated, locked
source checkout (`node --import tsx`). It is separate from the application
artifact, startup, runtime approval and the earlier refresh registries.

| Binding | Value |
| --- | --- |
| Runtime | v1.39.44, `e2d51b44910da0fbdaac75de2871e7eecc181e2d` |
| Reviewed source tree | `6dd5f8ec313998dab404a79bba4898ec94b6b617` |
| SHA-256 of the 654 proposal targets | `f8d8256caf3a5dcfb748833be7210a9181782fda69455064bb558941030ce513` |

The separate `prepareCatalogReview.ts --citation-titles` proposal compares the
December review with the indexed titles for ten citations on articles 50, 51,
194, 201, 212, 269, 586 and 618. Its kind is `catalog-citation-titles-2026-12`.
Articles 50 and 51 use the original proposal's postimages, including correction
notices. The title changes preserve citation identifiers, check dates, review
dates and conclusions. They are outside the batch publisher's approved scope.
The default proposal and its digest remain unchanged.

## Supplemental publisher checks

`prepareCatalogReview.ts --publisher-notices` produces the separate
`catalog-publisher-notices-2026-12` proposal, SHA-256
`1d07a5d1043d3bcb09dc6c0d64997fe7bf91c350309f246cff4c981a76223deb`.
It uses the post-title catalog as its baseline. There are 19 citation changes
on 15 articles, including 18 corrected works with 21 notice links. The union
of all three proposals is 670 distinct routes. Both earlier proposal digests
and the batch publisher's selection remain unchanged.

Reconcile this supplement through the authenticated editor after matching
the prior stages and checking for new warnings or assessments. Preserve
source identities, provenance labels, review dates and unchanged summaries.
For 167, 174, 199 and 208, verify the earlier edits first. The eight other
independent candidates are 177, 180, 185, 188, 190, 198, 213 and 216.

- Keep 169 on its existing hold for citation 4. The separate
  [sunbed correction](https://www.bmj.com/content/345/bmj.e8503) covers citation 3 only.
- Hold 200 and 209 pending the full text and impact of the Lancet corrections
  linked to [the vision trial](https://pubmed.ncbi.nlm.nih.gov/28712537/)
  and [the carbohydrate review](https://pubmed.ncbi.nlm.nih.gov/30638909/).
  The index confirms the notices but does not describe their scope.
- On 174 retain both the [concern](https://www.bmj.com/content/385/bmj.q1025)
  and the [BMJ correction closing it](https://www.bmj.com/content/388/bmj.r111).
  Preserve independent monitoring observations for review.
- On 190 distinguish the [BMJ guideline](https://www.bmj.com/content/370/bmj.m3379)
  from the WHO document and the [ACTIV-6 trial](https://jamanetwork.com/journals/jama/fullarticle/2801827)
  from its accompanying editorial. On 216 the [authors' limitations](https://www.mdpi.com/2072-6643/17/6/965)
  rule out a systematic review, and the [funding disclosure](https://www.mdpi.com/2072-6643/18/11/1701) changed.

The twelve candidates add eight distinct routes to the earlier 649.
The maximum combined selection under these holds is 657. Rehearse with
verified recovery, account for revisions separately from the earlier receipts,
and check each public notice, link and article after authorized publication.
An earlier receipt describes its own postimage, not a later editorial revision.

## Initial selection

Article numbers are one-based in that revision's `defaultClaims`. The command
checks the ordered numbers and route keys as well as the proposal digest. The
notice holds cover 26, 169, 238, 521, 593, 611, 612, 613 and 721. Numbers 72
and 345 await separate decisions. All eleven are excluded in both modes.
Any change to these boundaries requires a reviewed source change.

Fourteen additional targets match the [September editorial publication](living-evidence-publication-2026-09-13.json):
10, 14, 55, 73, 88, 90, 96, 99, 103, 104, 111, 117, 126 and 176.
Their retained reviews require [authenticated editorial reconciliation](claim-refresh-reconciliation.md).
This leaves at most 629 batch candidates on that baseline. The actual restored
records can further restrict the selection. A retained review blocks its entire
batch, even when the reviewer ID is absent and only the review basis remains.

## Protected operator requirements

The operator verifies the exact tooling and runtime identities, the target
database and the independent scope of approval. A plan or an approval reference
is evidence, not authority. Keep the plan, approval record, receipt and backup
private. Use the existing protected database configuration and access controls.
Keep other writers, including integrity monitoring, quiescent for the approved
window. Require a verified full backup, restoration of documents, indexes and
private state, and an isolated rehearsal against that restored state. Use a
dedicated database named `catalog_rehearsal_<identifier>` on the isolated host.

Use a transaction-capable deployment with the existing
`claimrefreshpromotions` receipt collection. An unavailable collection or
unsupported topology requires separate operator review. No schema or topology
change is part of this command. Preview uses read access. Apply requires the
approved write scope for articles, citations and private receipts.

## Review an explicit selection

Choose 1 to 20 distinct eligible numbers per batch. For example:

```sh
node --import tsx scripts/promote-catalog-review.mjs --preview \
  --ids 15,101,127 --plan /private/plan.json
```

The new owner-only plan contains the original article and citation records,
collection identity, proposed changes and history. Inspect the exact diff,
including every citation replacement, removal, reader announcement and any
reconciliation. A batch fails together if one article conflicts. Preserve the
conflict for editorial review; other selections can proceed separately.

The tool accounts for schema defaults, including empty evidence magnitudes.
It recognizes the retained check date on 15:1 and the exact historical
provenance labels on matching references. The old uncertainty wording on 101
and 127 is accepted only on those two records and recorded in `reconciled`.
Unchanged text variants are listed separately in `retained`: recognized
historical driver suffixes and 13 article-specific summary fingerprints
from the v1.39.41 public comparison. These values remain untouched.
Six of these are historical evidence summaries with a magnitude longer than
280 characters (122, 129, 135, 167, 175, 181). The full source proposal and
every database update use the current schema. No patch writes those six
summaries. Their original fingerprints must match after application, and the
actual saved article and sources must pass public readiness.
The editor recognizes those six unchanged historical magnitudes by slug
and exact digest on saved records. New or revised magnitudes remain limited
to 280 characters. An unchanged form submission preserves the entire summary.
It preserves existing review dates and schedules. It holds unexpected changes
to the baseline, reviewed evidence, stronger warnings, and conflicting references
to removed or replaced sources. The private receipt retains the preimages.
Reader history records the correction without attributing expert review.

## Rehearse and publish separately

The protected operator supplies a new owner-only JSON record for each batch
and mode through the independent approval process. Use these fields:

- `mode`: `rehearsal` for the isolated copy or `publication` for the separately
  authorized live transition.
- `planSha256`: the reviewed preview digest, also the SHA-256 of the exact
  canonical plan file.
- `backupSha256`: SHA-256 of the verified, owner-only full backup.
- `approvalRef`, `restoreRef`: private record identifiers for the applicable
  authorization and verified restore.
- `reconciliationRef`: required if any entry lists `reconciled` or `retained`
  fields. Identify the exact editorial comparison and its approved disposition.
- `rehearsalRef`: required for publication, identifying successful isolated
  application, replay, readback and recovery of this scope.
- `rehearsedScopeSha256`: required for publication. Copy the digest emitted
  by successful rehearsal replay. It binds the same backup, ordered selection,
  typed document fingerprints, corrections and history to the live plan.

References are short identifiers, not secrets or free-form operator notes.
The script checks the mode, digests and reference format. The protected
operator verifies the authority and contents of the referenced evidence.

```sh
node --import tsx scripts/promote-catalog-review.mjs --apply rehearsal \
  --plan /private/plan.json --approval /private/rehearsal.json \
  --backup /private/verified.archive.gz
```

Reapply the identical approved input to verify `already_applied` and unchanged
state. Check failure rollback and restore the entire isolated backup. Verify
article and source identities, notices, private records, history and indexes.
For a separately approved publication, prepare and inspect a fresh plan against
the actual target, compare the changes with the rehearsal, and use
`--apply publication` with its own approval record and verified backup.
Collection identity ties each plan to its database. First apply expires after
24 hours. An uncertain result calls for checking the private receipt and
replaying the same inputs. A changed postimage stops replay.

Transactions are atomic per batch. Account for earlier successful batches
separately if a later batch fails. Use the operator's reviewed recovery plan
for a committed change. Verify the public API, rendered claims, citation links,
notices and preserved holds separately from runtime health and release identity.

## Local regression check

With the locked workspace dependencies, `mongod`, `mongodump` and
`mongorestore` available, run:

```sh
node --import tsx scripts/test-catalog-review-publication.mjs
```

This creates its own loopback replica set and synthetic data, exercises both CLI
modes and 643 synthetic records without prior reviews, and removes its temporary
database. A separate case checks the September overlap and rejects mixed batches
when a review appears after preview. These checks do not establish protected-copy
compatibility or permission to publish.
