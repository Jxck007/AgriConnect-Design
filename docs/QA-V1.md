# Accelerated Prototype v1 QA

## Delivered

The interactive v1 HTML prototype covers onboarding, Buyer, Grower, trade and Account flows. The shared trade service owns stock, bids, deals and contact access. Monetization now uses a contextual contact-unlock sheet, two selectable membership plans, confirmation, simulated provider handoff, processing, success, failure/retry, pending/status check and subscription management. Wallet and recharge are excluded from active prototype navigation.

## Verified

- The canonical Penpot Cloud file was edited through its connected MCP session. Approved TAVI poses are embedded in the file media library and placed on Welcome, Buyer/Grower selection variants, trade guidance, verification success, contact unlock, subscription and payment-state boards.
- Penpot exports verified the Welcome, trade guidance, verification success, contact unlock, contextual paywall, plan selection, payment processing, payment success, payment failure/retry and pending/status-check layouts.
- Penpot pages now have seven numbered active module names. Five legacy and state collections remain explicitly marked `Archive`; the empty external-components page was removed after confirming it had no shapes or flows. Cross-page reparenting was unavailable through the connected Penpot API, so the preserved archival boards were not moved or deleted.
- `./scripts/qa-offline.sh` passed. It reported 262 local snapshot lint findings and zero errors; this lint covers a recovery `.fig`, not the canonical Penpot file.
- Browser walkthrough covered OTP autofill, account verification, buyer bid, grower counter, buyer acceptance and contact unlock. The accepted 100 kg reduced the mango lot from 500 kg to 400 kg.
- Membership activates only after simulated provider success. The prototype simulates success, failure and pending returns without collecting payment or sending external messages. Pending payments block duplicate attempts; checking a pending status simulates a confirmed return.
- Also exercised listing creation and edits, persistence after refresh, role switching, notification navigation, empty search and recovery, language preference, logout and returning verification.
- Checked membership selection at 360 × 800, 390 × 844, 430 × 932 and 360 × 640. No horizontal overflow; both plan cards and the 56 px primary action are available at every size.
- Monetization regression assertions cover one free contact unlock per account, later contact gating, plan selection, activation only after confirmed success, failed retry and unresolved pending-payment protection.
- Browser screenshots for the contextual gate and payment states were captured under `/tmp/agriconnect-*.png` during this review.

## Remaining verification

Regional language names render in their scripts and the chosen language is persisted. The remaining strings are English and need translation and native-speaker review. Dates, rates and service outcomes use fictional data. No usability study with buyers or growers was run.

No dedicated Penpot lint was available through the connected API. Penpot-to-HTML parity is verified for contact-unlock gating, two plans, direct simulated checkout, processing, success, failure/retry and pending/status check. Prices, billing rules, expiry and renewal remain unconfigured. Some legacy benchmark and empty-state boards remain in clearly labeled archive pages pending a safe cross-page move workflow; component references and prototype links were preserved.

See [customer journey and decision register](JOURNEY-V1.md) for unresolved business rules. Subscription prices, billing terms, expiry and renewal rules are not confirmed and are not represented as configured.

## Rebuild

Run `node v1/build.mjs` to regenerate the browser prototype and its mapping. The active editable design is the canonical Penpot Cloud file; local `.fig` files are recovery references only.
