# AgriConnect review candidate

- `AgriConnect-Editable.fig`: isolated editable design candidate, with original benchmark layers retained and recovered artwork added. It is a snapshot, not the shared Cloud master.
- `Prototype.html`: self-contained interactive demo using fictional data, local storage, simulated OTP, upload, wallet and payment.
- `Contact-sheet.png`, `Screenshots.zip`: browser captures of 38 trading and 14 onboarding routes at 360×800, 390×844 and 430×932. Matrix screenshots use seeded demo state; they do not prove every recovery path.
- `results.json`, `onboarding-results.json`: automated screen checks. See `docs/LINT_TRIAGE.md` and `docs/SCREEN_INVENTORY.md` for the design findings and canonical inventory.
- `staged-references/`: four read-only vector exports of the 390 px live staging screens, preserved as visual references.

Three recovered staging illustrations are integrated into benchmark frames and the corresponding HTML views; all four extracted assets are retained in the editable FIG on `Visual staging · recovered assets`. The staged mango photo is used in HTML trading views. The four complete staged layouts and their 360/430 variants have not been merged into the editable screen frames, and trading layouts in HTML are implemented views rather than pixel-identical exports. The alternate trading-preference frames also retain their earlier illustration. This is a review candidate, not a fully reconciled release.

The prototype has English interface copy with native-script language choices; selecting a language does not translate the whole application. Only targeted keyboard and recovery interactions were tested; screen reader operation, contrast across every element, localized copy and all recovery branches still require review. FIG lint reports 9 warnings and 1,155 informational findings, no errors. No live data, real payment or production verification is implemented.

`prototype-map.json` records the build mapping used for this candidate. To reproduce the targeted HTML update, invoke `v1/rebuild-html.mjs` with the prior generated HTML, that mapping, and a new output path. To add recovered SVG layers to a fresh FIG copy, use `v1/integrate-staged.mjs` with separate input and output paths. The master and pre-existing modified snapshots must remain untouched.

For local review, `Review-index.html` links the 52 demo routes and five static interaction-state references. Serve this folder on loopback port 8765 for the index and on 8766 for the standalone `Prototype.html`; separate origins keep index fixtures from resetting the standalone prototype's stored progress. The `Interaction-states` link refers to the committed `previews/v1` images in this repository.

## User feedback 01

Trading headers use borderless 48 px Back, role and Alerts controls, and bottom navigation includes labeled icons and active states. The prototype has a purposeful Notifications empty state and a shared treatment for empty lists. PAN and Aadhaar are combined on the normal identity-verification step; the standalone Aadhaar screen remains available for correction. OTP and identity input visibility were tested at 360×800, 390×844, 430×932 and 360×600, including a reduced viewport simulating a keyboard. The editable FIG includes the matching header and identity changes; editable empty-state variants are on the Review · Empty states page.

The normal onboarding journey now places trading preference after OTP, followed by personal details, combined identity, bank details and review. The introduction and standalone Aadhaar screens remain as reference and recovery states. The contact sheet and screenshot archive above reflect the earlier review baseline, not this onboarding update.
