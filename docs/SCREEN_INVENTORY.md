# Screen inventory

Compared the six committed module snapshots with the active `AgriConnect-Master` tab and the v1 route catalog on 25 November 2026. Names are compared, not pixel equivalence or remote synchronization. Do not remove live duplicates without collaborator review.

| Module | Distinct live top-level names | Snapshot names | v1 trading routes | Finding |
| --- | ---: | ---: | ---: | --- |
| Onboarding | 12 | 12 | Separate onboarding map | Four live nodes per name; snapshot has one. Includes the onboarding input component. |
| Buyer | 10 | 10 | 10 | Four live nodes per name; snapshot has one. |
| Grower | 11 | 11 | 11 | Names match. |
| Trade | 6 | 6 | 6 | Names match. |
| Monetization | 6 | 6 | 6 | Names match. |
| Account | 5 | 5 | 5 | Names match. |

The product flow matrix describes additional states that are not necessarily separate routes or frames. Name coverage does not establish functional coverage. The current snapshots contain the listed frames even where `openpencil pages` reports a zero node count; use `openpencil tree --page` to inspect. The shared master remains authoritative for editable design and was not changed during this comparison.

## User feedback 01

The normal identity route combines PAN and Aadhaar upload on `pan`, then proceeds to bank details. The standalone `aadhaar` route remains for corrections and replacement. The review index labels those roles accordingly. Full consolidation of the remaining onboarding steps and moving the preference choice to review remain open.

## Simplified onboarding · current journey

Welcome → language → mobile → OTP → trading preference → personal details → PAN and Aadhaar → bank details → review and submit → verification status. The introduction and standalone Aadhaar frames remain as reference and correction states; they are not mandatory steps in the normal journey. The review index lists the normal order first and keeps the recovery/reference routes available.
