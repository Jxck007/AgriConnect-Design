# AgriConnect review candidate

- `Prototype.html`: self-contained interactive HTML prototype with fictional data, local storage, simulated OTP and file upload, and simulated subscription checkout. It contains no wallet, recharge, top-up or wallet-balance UI.
- `Review-index.html`: direct links to 49 onboarding and product routes plus 8 review states. The index is separate from customer-facing prototype screens.
- `SCREEN_INVENTORY.md`: current route-level inventory for this HTML candidate; it does not claim that Penpot pages were verified.
- `feedback-test-results.json` and `TEST_RESULTS.md`: tested journeys, viewport matrix, results and remaining limits.
- `assets/illustrations/tavi/manifest.json`: approved supplied TAVI PNG masters, optimized WebP derivatives, pose-to-screen mapping and HTML component placements. `assets/mascot/tavi/` contains the preserved raster masters and generated WebPs.
- `screenshots/tavi-before-after.jpg`: before/after comparison of the mascot integration.
- Stable semantic routes (`agri.market`, `onboarding.introduction`) remain separate from the legacy visual `04` names; existing review links remain unchanged.
- `screenshots/feedback/`: current browser captures from this candidate.
- `AgriConnect-Editable.fig` and staged files are historical recovery/reference artifacts only. Penpot Cloud remains the collaborative design source of truth; these local exports are not current or synchronized design copies.

The normal review journey keeps the onboarding sequence at welcome → language → mobile → OTP → trading preference → personal details → combined PAN/Aadhaar → bank details → review/submission. Sign in and recovery screens remain available as separate states. Monthly and annual membership choices are available with no prices shown; the final price and renewal rules are unresolved. Recipient-side decline actions preserve bid history and stock, with final notification/eligibility policy pending sign-off.

The review index is generated with `node scripts/build-review-index.mjs`. The isolated HTML build is generated with `node scripts/build-review-prototype.mjs <output-path>`; it does not generate or upload a FIG. The canonical Penpot file was not accessed or modified in this pass because the required connected MCP preflight was unavailable. Tailscale delivery and phone-accessible URLs are also unverified from this workspace.

The prototype has English interface copy and native-script language choices; selecting a language does not translate the whole application. Real authentication, verification, upload persistence, payment, backend stock concurrency and notification delivery are not implemented.
