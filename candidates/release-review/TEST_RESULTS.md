# Test results

## Verified for the current HTML candidate

- 2026-11-27: rebuilt from the current `v1/` source. The full onboarding browser
  journey passed, including all ten progress steps, validation, document upload,
  review edits, resume and final verification state.
- 2026-11-27: 60 onboarding screen/viewport combinations passed at 360×800,
  390×844, 430×932 and 360×560 with zero route, overflow, target-size, accessible
  name, focus-visibility or browser-error failures. Premium onboarding checks
  also passed at 360×800, 390×844 and 430×932, including language keyboard
  selection and the simulated keyboard viewport.
- Current onboarding screenshots and matrix results are under
  `/tmp/agri-onboarding-final3` on the test machine.
- `./scripts/qa-offline.sh` passed. Model assertions cover routes, expiry, role rules, editing, withdrawal, decline, counters, remaining stock, the shared free contact allowance, monthly/annual membership and retained contacts. Legacy offline snapshot lint reported 262 findings and zero errors; this does not certify the Penpot file.
- Playwright 1.64.0 with the preinstalled Hermes Chromium 1248 passed 34 trading/account routes at 360×800, 390×844 and 430×932. Checks cover page title, accessible control names and sizes, no horizontal overflow and no uncaught browser errors.
- The dedicated Account suite passed 13 Account routes at 360×800, 390×844, 430×932 and a short 360×560 viewport. It covered profile validation and draft preservation, mobile-number OTP update, language keyboard navigation and role persistence, notification preference persistence, all five membership-card states (free, active monthly, active annual, expired and pending), simulated payment failure/retry, sign-out confirmation, Account navigation and the review-index route. No browser errors were recorded.
- Functional browser journeys passed for returning-user OTP sign-in, incomplete verification resume, upload cancel/retry, PAN correction retention, simulated annual and monthly checkout with inline failure/retry, shared free allowance, resumed contact unlock, phone copy/call actions, bid withdrawal confirmation, role switching, sign-out confirmation, empty states, decline confirmation for both roles and closed/sold-out stock updates preserving competing bids.
- OTP, PAN, bank, review and Account profile forms passed focus-visibility checks at 360×560. One staged attachment, identity fields and existing verification data were preserved in targeted recovery checks.
- Wallet, recharge, top-up and wallet-balance UI/copy were absent from the generated interactive HTML.
- The seven supplied transparent TAVI masters matched their reviewed semantic poses; all seven optimized WebP derivatives loaded at 640×640. Buyer, Grower and combined preference choices displayed their mapped poses. Membership/contact poses rendered at compact sizes without obscuring prices or contact actions.
- Route metadata distinguishes `agri.market` from `onboarding.introduction` while preserving the existing `?review=` and `?screen=` links, including their shared visual number `04`.

## Artifacts

- `feedback-test-results.json` records the browser/version, viewport matrix, checks and screenshot list.
- `screenshots/feedback/` contains the meaningful captures, including empty bid states, membership failure, sign-in, contact unlock, role switch, withdrawal and closed listing.
- `screenshots/account/` contains the prior Account baseline (`account-390-before.png`), updated HTML Account/verification/language/review-index captures, and the Penpot `50-account` export (`penpot-account-after.png`).
- `screenshots/tavi-before-after.jpg` compares the previous mascot treatment with the supplied transparent TAVI poses across onboarding, verification, membership and contact unlock.

## Unverified

- Penpot MCP identity was verified as `AgriConnect-Shared-Master-Candidate` at file ID `7d3e61e0-34c6-81f6-8009-0002743b7462`. The existing `50-account` board was updated incrementally on `06 — Account & settings` and confirmed by a fresh read. The account summary, role, free-membership state, grouped settings rows, sign-out action and Account-active bottom navigation are editable Penpot layers. Other Account boards were preserved; no duplicate board was removed. TAVI assets/placements were not changed.
- Penpot PNG export for `41-contacts` repeats the “View trade history” label although the component instance text layers contain “Copy Number” and “Call Number”. A page comment requests collaborator verification and ownership handoff. The export mismatch on board `13a` also needs verification in the Penpot editor.
- The existing local Tailscale-serving directory at `/tmp/agriconnect-review-site/` contains byte-identical prototype and review-index files to this candidate. The hosted HTTPS URLs were not independently fetched in this session.
- A second-editor visual review was not performed. Existing boards beyond `50-account` were left unchanged to preserve collaborator work.
- Simulated OTP, files and payment are prototype behavior only. No real authentication, verification, payment, notification delivery or backend stock concurrency is implemented.

## Penpot onboarding update — 2026-11-27

- The connected editor was verified on the canonical file and onboarding page.
  Existing onboarding boards were edited incrementally; the review board gained
  a grouped Mobile number summary with an Edit action to Verify mobile.
- Presentation mode was exercised from `12 · Account verified`. `Open
  marketplace` opened Buyer `18-market` (`13 / 14`) in a new viewer tab.
- The Penpot file remains the authoritative editable design. Browser-based
  checks below cover the generated HTML candidate and do not certify a live
  backend or a second-editor review.
