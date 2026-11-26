# AgriConnect prototype QA

## Onboarding coverage

The functional HTML flow covers Welcome, language, buyer/grower preference,
optional trading area, mobile OTP, business details, PAN, Aadhaar upload, bank
details, review, pending, approved, and correction states. The location stage
offers manual entry and requests browser location only after the user selects
that action. OTP, file selection, and verification outcomes are simulated;
there is no production identity service or external message delivery.

## Regression commands

- `node v1/test.mjs` — route, expiry, role, edit, trade, contact-access and
  membership assertions.
- `scripts/qa-onboarding-journey.mjs` — full browser journey through language,
  role, optional area, OTP, business details, PAN, Aadhaar upload, bank, review,
  edit recovery, pending and verified completion.
- `scripts/qa-onboarding-matrix.mjs` — rendered onboarding screens at 360×800,
  390×844, 430×932, and 360×560. Checks route resolution, horizontal overflow,
  48 px targets, accessible names, browser errors, and keyboard focus visibility
  in the short viewport.
- `./scripts/qa-offline.sh` — prototype regression, JavaScript syntax, and
  available offline snapshot lint. Snapshot lint does not validate Penpot.
- `node scripts/build-review-index.mjs` — regenerate the screen review index.

Use the repository-pinned Chromium and Playwright paths in `AGENTS.md` when
running browser checks. Screenshot directories and JSON result files can be
placed under `/tmp` for review without adding machine-specific test output to
the repository.

## Reported evidence

Record the actual command, screen sizes, route count, failed checks, and
browser errors for each run. Keep HTML screenshots separate from Penpot
screenshots. A disconnected Penpot session leaves live design inspection,
supported Penpot lint, and presentation-mode interaction verification pending;
do not infer those results from generated HTML.

### 2026-11-27 redesign run

- `node v1/test.mjs`: passed registration, OTP, edit/back, trading, contact,
  subscription and route assertions.
- `scripts/qa-onboarding-journey.mjs`: passed language → role → optional area →
  mobile OTP → business → PAN → Aadhaar → bank → review → verified completion,
  including validation and edit recovery.
- `scripts/qa-premium-onboarding.mjs`: passed TAVI role and persistence checks,
  language keyboard selection, 12 onboarding screens at 360×800, 390×844 and
  430×932, 380 px keyboard viewport focus visibility, and notification empty
  state checks.
- `scripts/qa-onboarding-matrix.mjs`: 60 rendered views across 360×800,
  390×844, 430×932, and 360×560; zero route, overflow, target, focus, accessible
  name, or browser error failures.
- `scripts/qa-onboarding-recovery.mjs` and
  `scripts/qa-onboarding-states.mjs`: verify document correction/replacement,
  upload cancellation, OTP expiry, and resend recovery.
- `scripts/qa-account-settings.mjs`: 13 Account routes across the same four
  viewports; all journeys passed with zero console errors.
- `scripts/qa-product-feedback.mjs`: 34 Buyer/Grower/trading screens across
  360×800, 390×844, and 430×932; returning-user sign-in, verification resume,
  upload replacement, membership retry, contact unlock, role switching, and
  trade recovery passed with no browser exceptions.
- `./scripts/qa-offline.sh`: passed prototype regression and syntax checks;
  optional legacy snapshot lint reported 262 findings and zero errors. This
  lints a recovery snapshot, not the canonical Penpot file.
- The release-review prototype was rebuilt from `v1/` sources before the browser
  runs. HTML screenshots are under `/tmp/agri-onboarding-final3` for this
  machine.

- The live editor was open on `AgriConnect-Shared-Master-Candidate` and MCP
  connected. The review board now includes a mobile-number summary and Edit
  action connected to mobile verification. Presentation mode confirmed the
  approved account CTA opened Buyer `18-market` (13 / 14). The presentation
  handoff opens the destination in a new viewer tab.
- Penpot review-board export and current presentation screenshot remain in the
  live file/browser session; the offline snapshot lint below does not lint the
  canonical Penpot document.

Use fictional mobile, PAN, Aadhaar, and bank values only. Never store real
identity information or credentials in screenshots, fixtures, or Git.
