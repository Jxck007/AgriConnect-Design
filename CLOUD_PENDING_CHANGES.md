# Cloud pending changes — buyer experience

Status: prototype-side implementation prepared; not published to Cloud. Both shared Cloud documents remain unchanged.

## Collaborator design references

Read-only MCP review of the newer Cloud document, `AgriConnect-Editable-098dcf2`, page `02 · Buyer` (`1091853821:205`), linked at [OpenPencil Cloud](https://cloud.openpencil.dev/documents/10c6bf56-5644-4d2e-9bdf-a8f90bb67a54). The references retain the Harvest Ledger identity and add a consistent buyer header across marketplace, search, lot detail, competition, bid entry/review, active bids, bid detail, and bid edit.

Referenced frame pairs observed on that page:

| Flow | Existing frame | Newer frame |
|---|---:|---:|
| Buyer home | `0:1008` | `1091853821:206` |
| Marketplace | `0:1049` | `1091853821:249` |
| Search | `0:1089` | `1091853821:305` |
| Lot details | `0:1115` | `1091853821:341` |
| Competition | `0:1151` | `1091853821:381` |
| Place bid | `0:1189` | `1091853821:421` |
| Bid review | `0:1223` | `1091853821:461` |
| Active bids | `0:1252` | `1091853821:494` |
| Bid details | `0:1278` | `1091853821:536` |
| Edit bid | `0:1315` | `1091853821:577` |

The paired frames are overlapping/duplicate design sets. They were kept intact; no frame was deleted, moved, or edited. Purchase history and deal history exist in the prototype but are not represented in this buyer-page reference set. Reconcile those screens with the collaborator before any Cloud edit.

## Prototype implementation

Source of changes: `v1/application.mjs` and `v1/app-shell.mjs`; built candidate: `candidates/release-review/Prototype.html`.

Affected routes: `buyer-home`, `market`, `search`, `lot-details`, `competition`, `place-bid`, `bid-review`, `active-bids`, `bid-detail`, `bid-edit`, `history`, and `deal-history`.

- Preserved the existing buyer route inventory, sample listings, bid/counter values, expiry and verification rules.
- Old saved sessions now receive default search filters when missing.
- Minimum available stock rejects negative and non-finite values; its numeric input advertises `min=0`.
- Empty market results, active bids and trade history have direct recovery actions; missing bid/deal selections return to their relevant lists.
- Candidate HTML was regenerated from the existing source and map. Onboarding and FIG files were not touched.

## Verification and screenshots

- Passed `node v1/test.mjs` (existing route, expiry, role, edit, withdrawal, counter, stock, contact, wallet and subscription assertions).
- Passed JavaScript syntax checks for modified application, shell and focused browser QA script; `git diff --check` passed.
- Focused Playwright QA is prepared in `scripts/qa-buyer-experience.mjs` to cover 12 buyer routes at 360×800, 390×844 and 430×932, plus search validation/recovery, counter-offer and history journeys and screenshots.
- Browser execution is blocked in this environment: Playwright is installed but its Chromium executable is absent; the available browser host reports unavailable. No viewport pass or new screenshot is claimed. Existing `candidates/release-review/Screenshots.zip` remains the earlier baseline and was not replaced.

## Reconciliation boundary

All listed prototype routes overlap the collaborator's buyer work at the product-flow level. This change only addresses HTML behavior; Cloud nodes are unchanged. When collaboration is stable, compare these routes against the listed buyer frames and propose incremental Cloud edits, preserving both frame sets until the collaborator resolves their duplicates. No design-to-code synchronization or Cloud publication is implied.
