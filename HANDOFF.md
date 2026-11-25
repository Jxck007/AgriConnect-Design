# Handoff

## Current verified checkpoint — 2026-11-25

This section supersedes older OpenPencil-current-state notes below. The supplied `AGENTS.md` identifies Penpot Cloud as authoritative. This Codex session's Penpot `execute_code` call returned “No Penpot instance connected for user token,” and browser inventory reported the browser access host unavailable. No Penpot page was read or changed; collaborator ownership, current board visuals, component IDs and live-save status are not verified. Do not edit shared boards until the canonical-file preflight and ownership coordination succeed.

- Local implementation branch: `codex/premium-guided-onboarding`; latest local checkpoint before this handoff update: `8b387de` (includes the collaborator's PR #4 handoff commit); local branch is ahead of remote PR #3. PR #3 has not yet been updated or merged.
- TAVI assets: seven supplied transparent PNG masters were verified byte-for-byte and retained under `assets/mascot/tavi/`; optimized 640×640 WebP derivatives are embedded in the HTML. Screen, role, state and component mappings live in the existing asset manifests.
- Generated candidate and review index are in `candidates/release-review/`. The local served package at `/tmp/agriconnect-review-site/` has matching HTML SHA-256 hashes. The two supplied Tailscale URLs could not be queried from this session because DNS resolution failed; do not claim remote serving is verified.
- QA: offline QA passed (262 informational lint findings, zero errors); Playwright passed the 34 customer routes at 360×800, 390×844 and 430×932, guided onboarding on 12 screens at the same sizes, the 360×560 simulated keyboard viewport, OTP/recovery, monthly/annual checkout retry, free contact, bid actions, role switching, sign-out and no-wallet content. Screenshots are in `candidates/release-review/screenshots/`.
- The collaborator handoff has proposed separate PAN/bank error pages, payment-method/result screens, role-specific notifications, a second role-switch confirmation and a cancellation/dispute flow. Existing HTML already covers inline verification recovery, direct simulated monthly/annual payment with inline retry, decline dialogs and one-step role switching. The role-specific notification audience and cancellation/dispute policy remain unresolved; do not implement these proposals without live-board review and product confirmation.
- Remote refs fetched: PR #1 and #2 heads are ancestors of PR #3. The only additional current head is PR #4 (`penpot/design-handoff-reconciliation`, commit `869a029`), a handoff-only change; its commit is preserved locally as `8b387de`. GitHub API/CLI metadata and required-check status could not be retrieved, so do not merge PRs until those checks and live Penpot reconciliation are available.

## Current state

- Branch: `codex/product-refinement`. The live tab identifies itself as `AgriConnect-Master` and lists onboarding, interaction states, Buyer, Grower, Trade, Monetization and Account pages. Local tab identity is confirmed; current remote synchronization and share-room exclusivity have not been independently verified. No live edit was made.
- The pre-existing modified FIGs and onboarding client, plus `_mcp_live_test.fig`, were copied to `/tmp/agriconnect-preservation` before inspection. This is temporary storage, not a durable backup. The originals remain untouched.
- Compared with HEAD, the onboarding FIG structural diff reports one added text node (`done` on Benchmark screens); all other pages are structurally unchanged. The prototype FIG structural diff reports no node-tree change, although its binary differs. These comparisons cannot establish what earlier unsaved or overwritten edits existed before the build, or detect every non-structural difference.
- The existing onboarding client contains uncommitted OTP expiry labeling and upload cancellation/progress changes. They remain uncommitted and require interaction testing, including cancellation, retry, replacement, expiry and resend. No build was run: `v1/build.mjs` writes directly to the modified FIG, prototype and module outputs. Run generation only in a separate worktree or isolated copy.
- Offline QA passed: route and trade-model assertions, JavaScript syntax, and snapshot lint (262 findings, zero errors). This is not a browser or live-design review.

## Inventory and open work

The source catalog defines 38 Buyer, Grower, Trade, Monetization and Account routes; onboarding and benchmark routes are separate. The six module snapshots exist, and the live tab lists corresponding pages, but individual frame-by-frame parity, duplicates and remote sync remain unverified. Do not delete duplicate-looking frames until their content and collaborator history have been compared. Existing `v1` source includes listing, bidding, counter, acceptance, contacts, wallet and account flows; this does not establish that every journey works end to end.

Complete the requested canonical inventory by comparing each module snapshot's frame names with its live page and `v1/catalog.mjs` plus onboarding routes. Recover absent frames from existing sources only after confirming Cloud synchronization and no concurrent editor. Complete interaction, accessibility, responsive and browser regression checks before treating these flows as finished.

## Next visual review batch

Review Buyer market and lot details, Grower listing photo and review, then Trade acceptance and contact states at 360 × 800, 390 × 844 and 430 × 932. Inspect editable layers, crop and contrast, focus states, 48 px targets, localization wrapping and safe areas. Use `ASSET_BRIEF.md` for existing images and container targets; confirm live dimensions before placement. Keep reusable components and any collaborator edits intact.

## Isolated implementation update

Worktree `/tmp/agriconnect-implementation`, branch `codex/agriconnect-completion`, was created from `codex/product-refinement`; the original modified artifacts remain untouched. See `docs/SCREEN_INVENTORY.md` for the six-module comparison and repeated live nodes. The prototype model now reserves the single free connection while a deal awaits contact unlock, preventing another acceptance from using the same allowance; this remains a provisional treatment of product decision D4. Offline model and QA checks pass. The isolated onboarding upload cancellation, focus and navigation changes need browser validation before release. The available browser host was unavailable during this session.

## Candidate rebuild and browser checks

A separate candidate copy was rebuilt from the latest isolated source without overwriting the original modified FIGs. `candidates/product-refinement/` contains its combined editable FIG, self-contained HTML, and contact sheet. The six module pages are present in the combined candidate; the canonical name comparison is `docs/SCREEN_INVENTORY.md`.

Existing local Playwright and sandboxed Chromium passed OTP wrong-code/autofill, expiry/resend, upload cancellation/retry and replacement preservation, Buyer bid → Grower counter → Buyer acceptance → contact unlock, wallet recharge and subscription activation. At 360, 390 and 430 px the tested subscription view had no horizontal overflow or visible buttons below 48 px. This is not a complete accessibility or visual review. Offline QA passed with 262 legacy lint findings and no errors.

The four staged visual refinements and their 360/390/430 variants were identified on the live staging page. CLI JSX/HTML export from a live tab was unavailable, and the existing discovery endpoint stopped responding during read-only extraction. They have not been transferred or reconciled into the candidate; preserve the live frames and complete that work when the existing connection is available. Do not treat the candidate as client-ready until that transfer and full design review are complete.

## Targeted visual and accessibility pass

`candidates/release-review/` holds the new isolated review candidate and browser captures. Recovered staging assets are in `assets/staged/`; three illustrations were added to the FIG's benchmark frames and HTML, and the staged mango asset is used in HTML trading views. Original FIG layers remain. The four full staging layouts were exported as vector references but have not been merged as editable responsive screens. Complete layout parity, localization and assistive-technology review before client approval.

The screen matrix exercised 38 trading routes and 14 onboarding routes at 360×800, 390×844 and 430×932. The first onboarding sweep found undersized controls at 360; HTML hit bounds were enlarged and the repeat passed. Language and preference arrow-key selection and focus were tested. A counter quote is now persisted across reload. See `docs/LINT_TRIAGE.md` for 887 baseline findings and 1,164 after vector import.

## User feedback 01

The local review URL now serves a targeted update: simpler trading and onboarding back controls, labeled bottom-navigation icons, purposeful empty states, PAN and Aadhaar in one normal identity step, and focus/overflow adjustments. The editable candidate contains corresponding header and grouped identity changes. OTP/identity viewport and upload/back preservation tests passed. Full onboarding consolidation, moving the initial preference to review, and editable FIG empty-state parity remain unfinished. Previous contact-sheet captures predate this update.

## Simplified onboarding pass

The normal journey is welcome, language, mobile, OTP, preference, personal details, PAN and Aadhaar, bank, review and verification. Required fields use format validation and retain their values when navigating back; correction retains the old attachment until replacement succeeds. Five editable empty-state variants are on Review · Empty states. Existing reference and correction screens remain in the index. Contact sheet and screenshot archives predate this pass.
