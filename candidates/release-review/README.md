# AgriConnect review candidate

- `AgriConnect-Editable.fig`: isolated editable design candidate, with original benchmark layers retained and recovered artwork added. It is a snapshot, not the shared Cloud master.
- `Prototype.html`: self-contained interactive demo using fictional data, local storage, simulated OTP and document upload. Membership payment is simulated; no wallet or real payment exists.
- `screenshots/feedback/`: current mobile captures from the subscription-only and authentication regression run.
- `feedback-test-results.json`: passing Playwright 1.64.0 / Hermes Chromium 1248 results, including viewport sizes and tested journeys.
- `results.json`, `onboarding-results.json`: automated screen checks. See `docs/LINT_TRIAGE.md` and `docs/SCREEN_INVENTORY.md` for the design findings and canonical inventory.
- `staged-references/`: four read-only vector exports of the 390 px live staging screens, preserved as visual references.

Three recovered staging illustrations are integrated into benchmark frames and the corresponding HTML views; all four extracted assets are retained in the editable FIG on `Visual staging · recovered assets`. The staged mango photo is used in HTML trading views. The four complete staged layouts and their 360/430 variants have not been merged into the editable screen frames, and trading layouts in HTML are implemented views rather than pixel-identical exports. The alternate trading-preference frames also retain their earlier illustration. This is a review candidate, not a fully reconciled release.

The prototype has English interface copy with native-script language choices; selecting a language does not translate the whole application. Only targeted keyboard and recovery interactions were tested; screen reader operation, contrast across every element, localized copy and all recovery branches still require review. FIG lint reports 9 warnings and 1,155 informational findings, no errors. No live data, real payment or production verification is implemented.

`prototype-map.json` records the build mapping used for this candidate. To reproduce the targeted HTML update, invoke `v1/rebuild-html.mjs` with the prior generated HTML, that mapping, and a new output path. To add recovered SVG layers to a fresh FIG copy, use `v1/integrate-staged.mjs` with separate input and output paths. The master and pre-existing modified snapshots must remain untouched.

For local review, `Review-index.html` links 48 customer screens and five review states, including empty lists and an open bid eligible for withdrawal. Regenerate it with `node scripts/build-review-index.mjs`. It embeds `Prototype.html` using review-only route fixtures and contains no developer controls in the customer-facing app. Direct links open their selected onboarding state while ordinary visits still resume an unfinished verification draft.

`scripts/package-review-site.mjs` creates a deploy-only bundle containing the self-contained prototype, review index, mobile screenshots and test report. The bundle excludes editable FIGs, source maps, repository documentation and credentials. Cloudflare Pages deployment is guarded by a repository variable confirming that a server-side Access policy is already enabled; deployment cannot run until the private Pages project, Access email allowlist and scoped Pages secrets are configured. Configure `codex/agriconnect-completion` as the Pages production branch to get a stable project URL. Cloudflare requires tightening the Access application hostname to the exact project hostname to protect the stable `*.pages.dev` domain as well as preview URLs.

## User feedback 01

Trading headers use borderless 48 px Back, role and Alerts controls, and bottom navigation includes labeled icons and active states. The prototype has a purposeful Notifications empty state and a shared treatment for empty lists. PAN and Aadhaar are combined on the normal identity-verification step; the standalone Aadhaar screen remains available for correction. OTP and identity input visibility were tested at 360×800, 390×844, 430×932 and 360×600, including a reduced viewport simulating a keyboard. The editable FIG includes the matching header and identity changes; editable empty-state variants are on the Review · Empty states page.

The normal onboarding journey now places trading preference after OTP, followed by personal details, combined identity, bank details and review. The introduction and standalone Aadhaar screens remain as reference and recovery states. The contact sheet and screenshot archive above reflect the earlier review baseline, not this onboarding update.
