# Test results

## Verified for the current HTML candidate

- `./scripts/qa-offline.sh` passed. Model assertions cover routes, expiry, role rules, editing, withdrawal, decline, counters, remaining stock, the shared free contact allowance, monthly/annual membership and retained contacts. Legacy offline snapshot lint reported 262 findings and zero errors; this does not certify the Penpot file.
- Playwright 1.64.0 with the preinstalled Hermes Chromium 1248 passed 34 trading/account routes at 360×800, 390×844 and 430×932. Checks cover page title, accessible control names and sizes, no horizontal overflow and no uncaught browser errors.
- Functional browser journeys passed for returning-user OTP sign-in, incomplete verification resume, upload cancel/retry, PAN correction retention, simulated annual and monthly checkout with inline failure/retry, shared free allowance, resumed contact unlock, phone copy/call actions, bid withdrawal confirmation, role switching, sign-out confirmation, empty states, decline confirmation for both roles and closed/sold-out stock updates preserving competing bids.
- OTP, PAN, bank and review forms passed focus-visibility checks at 360×560. One staged attachment, identity fields and existing verification data were preserved in targeted recovery checks.
- Wallet, recharge, top-up and wallet-balance UI/copy were absent from the generated interactive HTML.
- The seven supplied transparent TAVI masters matched their reviewed semantic poses; all seven optimized WebP derivatives loaded at 640×640. Buyer, Grower and combined preference choices displayed their mapped poses. Membership/contact poses rendered at compact sizes without obscuring prices or contact actions.
- Route metadata distinguishes `agri.market` from `onboarding.introduction` while preserving the existing `?review=` and `?screen=` links, including their shared visual number `04`.

## Artifacts

- `feedback-test-results.json` records the browser/version, viewport matrix, checks and screenshot list.
- `screenshots/feedback/` contains the meaningful captures, including empty bid states, membership failure, sign-in, contact unlock, role switch, withdrawal and closed listing.
- `screenshots/tavi-before-after.jpg` compares the previous mascot treatment with the supplied transparent TAVI poses across onboarding, verification, membership and contact unlock.

## Unverified

- Penpot MCP identity is now verified as `AgriConnect-Shared-Master-Candidate` at file ID `7d3e61e0-34c6-81f6-8009-0002743b7462`. All 13 pages were accessible read-only, and the listed collaborator boards were compared against the tested HTML behavior. No screen layers or TAVI assets/placements were changed.
- Penpot PNG export for `41-contacts` repeats the “View trade history” label although the component instance text layers contain “Copy Number” and “Call Number”. A page comment requests collaborator verification and ownership handoff. The export mismatch on board `13a` also needs verification in the Penpot editor.
- The existing local Tailscale-serving directory at `/tmp/agriconnect-review-site/` contains byte-identical prototype and review-index files to this candidate. The hosted HTTPS URLs were not independently fetched in this session.
- No independent second-editor visual review or Penpot design edits were performed; overlapping board ownership is awaiting collaborator confirmation.
- Simulated OTP, files and payment are prototype behavior only. No real authentication, verification, payment, notification delivery or backend stock concurrency is implemented.
