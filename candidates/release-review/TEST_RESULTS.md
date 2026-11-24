# Test results

- Playwright: 38 trading routes × 3 viewports and 14 onboarding routes × 3 viewports. The matrix checked visible control names, visible control bounds, horizontal overflow and uncaught page errors: 156 checks, zero reported failures. Screens use seeded demo state. `results.json` and `onboarding-results.json` give per-screen results.
- Targeted keyboard checks: language arrow selection and focus, trading-preference arrow selection, focus after onboarding navigation. Tamil and Hindi language-choice labels were checked for bounds at all three sizes. This does not test translated app screens.
- Functional browser checks: OTP wrong code, autofill, expiry and resend; document upload cancel/retry and preservation on replacement cancel; buyer bid, grower counter, reload of counter review, buyer acceptance, contact unlock, recharge and subscription activation. Browser page errors: none on this journey.
- `./scripts/qa-offline.sh`: passed; legacy snapshot lint 262 findings, no errors. Integrated FIG lint: 1,164 findings, nine warnings and no errors. See `docs/LINT_TRIAGE.md` for categories and limitations.
- Captures are in `Screenshots.zip`; `Contact-sheet.png` shows the 390 px captures. These automated checks and a contact-sheet inspection do not establish full visual, contrast, screen-reader or recovery-state coverage.

## Simplified onboarding pass

The complete normal onboarding journey passed at 360×800, 390×844, 430×932 and 360×600, including wrong/valid input, OTP, preference selection, combined identity upload, Back navigation, bank, review, submission and approval. Targeted checks passed for OTP expiry/resend, upload cancellation, correction and replacement, choice-control keyboard selection and focus. The 52 review-index links were checked against their intended views. Existing trading, contact unlock and subscription regression passed. Existing screen captures and contact sheet remain from the earlier review baseline.
