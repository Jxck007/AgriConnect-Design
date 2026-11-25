# Test results

## Verified for the current HTML candidate

- `./scripts/qa-offline.sh` passed. Model assertions cover routes, expiry, role rules, editing, withdrawal, decline, counters, remaining stock, the shared free contact allowance, monthly/annual membership and retained contacts. Legacy offline snapshot lint reported 262 findings and zero errors; this does not certify the Penpot file.
- Playwright 1.64.0 with the preinstalled Hermes Chromium 1248 passed 34 trading/account routes at 360×800, 390×844 and 430×932. Checks cover page title, accessible control names and sizes, no horizontal overflow and no uncaught browser errors.
- Functional browser journeys passed for returning-user OTP sign-in, incomplete verification resume, upload cancel/retry, PAN correction retention, simulated annual and monthly checkout with inline failure/retry, shared free allowance, resumed contact unlock, phone copy/call actions, bid withdrawal confirmation, role switching, sign-out confirmation, empty states, decline confirmation for both roles and closed/sold-out stock updates preserving competing bids.
- OTP, PAN, bank and review forms passed focus-visibility checks at 360×560. One staged attachment, identity fields and existing verification data were preserved in targeted recovery checks.
- Wallet, recharge, top-up and wallet-balance UI/copy were absent from the generated interactive HTML.

## Artifacts

- `feedback-test-results.json` records the browser/version, viewport matrix, checks and screenshot list.
- `screenshots/feedback/` contains the meaningful captures, including empty bid states, membership failure, sign-in, contact unlock, role switch, withdrawal and closed listing.

## Unverified

- The Penpot connected-instance preflight did not succeed, so the 13-page migration visual spot-check and any shared design edits were not performed. No Penpot page was modified.
- Tailscale Serve URLs were not verified from this workspace. The existing review bundle files were updated, but remote serving and the stable phone URLs remain unconfirmed.
- Simulated OTP, files and payment are prototype behavior only. No real authentication, verification, payment, notification delivery or backend stock concurrency is implemented.
