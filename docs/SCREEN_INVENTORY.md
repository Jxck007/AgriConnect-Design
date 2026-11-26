# Screen inventory

The active design file was confirmed through Penpot MCP on 25 November 2026 as `AgriConnect-Shared-Master-Candidate` (`7d3e61e0-34c6-81f6-8009-0002743b7462`, revision 29 before the coordination comment). All 13 pages were accessible read-only. Page IDs and verified reusable component IDs are maintained in `assets/manifest.json`; semantic route IDs and legacy review links remain in `v1/route-identities.mjs` and the same manifest. This inventory distinguishes page and route coverage; it does not claim full visual parity or live two-editor verification.

Current Penpot module pages: `Benchmark screens`, `Components & states`, `Trading preference / Alternate selections`, `Phase 2 · Onboarding and authentication`, `Phase 2.5 · Interaction states`, `02 · Buyer`, `03 · Grower`, `04 · Trade`, `05 · Monetization`, `06 · Account`, `Visual staging · recovered assets`, `Review · Empty states`, and `External components`.

Do not remove live duplicates or change collaborator-owned frames without a handoff.

| Module | Distinct live top-level names | Snapshot names | v1 trading routes | Finding |
| --- | ---: | ---: | ---: | --- |
| Onboarding | 12 | 12 | Separate onboarding map | Four live nodes per name; snapshot has one. Includes the onboarding input component. |
| Buyer | 10 | 10 | 10 | Four live nodes per name; snapshot has one. |
| Grower | 11 | 11 | 11 | Names match. |
| Trade | 6 | 6 | 6 | Names match. |
| Monetization | 6 | 6 | 6 | Names match. |
| Account | 5 | 5 | 5 | Names match. |

The product flow matrix describes additional states that are not necessarily separate routes or frames. Name coverage does not establish functional coverage. This six-module snapshot comparison is historical and is not a fresh page-by-page comparison against Penpot revision 29. Live named-board findings from this session are tracked in `CLOUD_PENDING_CHANGES.md`. The shared Penpot master remains authoritative and no screen layers were changed during this inspection.

## User feedback 01

The normal identity route combines PAN and Aadhaar upload on `pan`, then proceeds to bank details. The standalone `aadhaar` route remains for corrections and replacement. The review index labels those roles accordingly. Full consolidation of the remaining onboarding steps and moving the preference choice to review remain open.

## Simplified onboarding · current journey

Welcome → language → mobile → OTP → trading preference → personal details → PAN and Aadhaar → bank details → review and submit → verification status. The introduction and standalone Aadhaar frames remain as reference and correction states; they are not mandatory steps in the normal journey. The review index lists the normal order first and keeps the recovery/reference routes available.
