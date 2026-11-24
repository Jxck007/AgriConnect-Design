# Accelerated Prototype v1 QA

## Delivered

54 editable mobile screens, five interaction-state examples and six independent module files. The 16 approved frames retain their node IDs. Buyer and Grower definitions live in separate modules. The shared trade service owns stock, bids, deals, contact access and the account wallet.

## Verified

- OpenPencil exported the master, six module files, 54 individual screen PNGs and five interaction-state PNGs. Reviewed the full contact sheet, plus larger samples across all modules.
- OpenPencil lint found zero errors. The nine touch-target warnings identify 20 px radio indicators inside existing 76 px interactive rows.
- Browser walkthrough covered OTP autofill, account verification, buyer bid, grower counter, buyer acceptance and contact unlock. The accepted 100 kg reduced the mango lot from 500 kg to 400 kg.
- A second trade exercised the subscription gate, wallet funding, PayU processing, failed bank transfer, UPI retry, plan activation and return to acceptance. No external payment or messages were sent.
- Also exercised listing creation and edits, persistence after refresh, role switching, notification navigation, empty search and recovery, language preference, logout and returning verification.
- Checked the packaged prototype at 360 × 800. The trading viewport had no horizontal overflow, and the measured primary and secondary actions were 56 px and 48 px.
- `node v1/test.mjs` verifies route references, expiry, counter eligibility, editing, withdrawal, duplicate acceptance protection, stock conflicts, contact gates and wallet arithmetic.

## Remaining verification

Regional language names render in their scripts and the chosen language is persisted. The remaining strings are English and need translation and native-speaker review. Dates, rates and service outcomes use fictional data. No usability study with buyers or growers was run.

Native links do not persist reliably in the installed OpenPencil CLI. Browser interactions use the generated prototype map. The desktop bridge was unavailable, so the six module files and consolidated master are ready for manual OpenPencil Cloud import.

See [customer journey and decision register](JOURNEY-V1.md) for unresolved business rules.

## Rebuild

Run `node build.mjs` for the OpenPencil master, previews and browser prototype. Run `node v1/export-modules.mjs` to re-export the independent files from an existing master. The approved `AgriConnect-Onboarding.fig` is the retained source design.
