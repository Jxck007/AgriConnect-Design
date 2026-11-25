# Cloud pending changes — buyer experience

Status: prototype-side implementation prepared and tested; not published to Cloud. Both shared Cloud documents remain unchanged. The latest user feedback explicitly excludes Cloud writes until collaboration is healthy.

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

## Current feedback batch: authentication and subscription-only model

This pass is based on commit `290e2b8`. It changes the interactive prototype source and deploy-only review packaging; it does not edit the editable FIG, either Cloud document, or pre-existing modified FIG snapshots.

- Added a dedicated returning-user Sign In entry that reuses mobile OTP; successful verified users go directly to the Buyer home. Create Account remains separate. Incomplete drafts resume their saved verification stage, including entered values and uploaded-document metadata.
- Moved verification reasons and update actions into the PAN and bank sections. Upload cancel/retry keeps the previous attachment selected and reports cancellation on the visible combined identity screen.
- Removed wallet routes, balances, recharge, payment failure/history pages and wallet navigation from the prototype. One free contact unlock is shared across roles; subsequent unlock is gated only at contact reveal. Monthly membership is simulated directly, payment failure is inline with retry, and a successful retry resumes the pending contact unlock. Previously unlocked contacts remain available and the trade model does not debit stock for contact access.
- Added confirmation and completion feedback for eligible bid withdrawal; added account role switching and confirmed sign-out within Account; improved the incoming-bid empty state with Manage Listings and Add Produce recovery actions.
- The review index now has 48 customer screen links and five review-state links. Direct onboarding deep links open the selected state even if a draft exists; ordinary prototype visits still resume an incomplete draft.
- The deploy-only package contains the self-contained HTML, review index, mobile screenshots and test summary. It excludes source, FIG files, internal docs and credentials. `.github/workflows/deploy-private-review.yml` is prepared for `codex/agriconnect-completion` and hard-fails unless the server-side Access gate and scoped Pages deployment credentials are configured. Cloudflare project/Access setup and deployment remain pending; the Pages URLs are not yet available.

## Verification and screenshots

- Passed `node v1/test.mjs`; route, expiry, role, edit, withdrawal, counter, stock and contact/subscription assertions pass with wallet behavior removed.
- Passed JavaScript syntax checks and the Playwright 1.64.0 suite using Hermes Chromium 1248 after a narrow sandbox approval for the browser process.
- All 33 customer-facing app routes passed at `360×800`, `390×844` and `430×932` for page titles, no horizontal overflow, accessible names on visible controls and minimum 44 px touch targets. Short viewport `360×560` focus checks passed for Sign In, OTP, personal details, PAN, bank and review.
- Interaction passes: returning-user OTP; Create Account and incomplete bank verification resume; PAN correction retaining values; cancel/retain/retry Aadhaar upload; shared free allowance, membership payment failure/retry and resumed unlock; bid withdrawal dialog/success; role switch preserving verified state; sign-out confirmation; incoming-bid empty state recovery; zero browser exceptions.
- Current screenshots: `candidates/release-review/screenshots/feedback/market-390.png`, `incoming-390.png`, `account-390.png`, `subscription-390.png`, `history-390.png`, `signin-390.png`, `upload-recovery-390.png`, `free-contact-unlocked-390.png`, `membership-payment-failure-390.png`, and `bid-withdrawn-390.png`. Machine-readable results: `candidates/release-review/feedback-test-results.json`.

## Reconciliation boundary

The ten buyer screen pairs above remain overlapping collaborator and prototype flows. This feedback pass also touches shared product behavior across onboarding, grower incoming bids, trade contact reveal and Account. Keep both buyer frame sets untouched until the collaborator compares the browser changes against the referenced frames. No new FIG collection is created. Final subscription pricing and eligibility beyond the already documented contact unlock rule remain intentionally unspecified.

## Reconciliation boundary

All listed prototype routes overlap the collaborator's buyer work at the product-flow level. This change only addresses HTML behavior; Cloud nodes are unchanged. When collaboration is stable, compare these routes against the listed buyer frames and propose incremental Cloud edits, preserving both frame sets until the collaborator resolves their duplicates. No design-to-code synchronization or Cloud publication is implied.
