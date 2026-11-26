# Customer-facing screen inventory

This inventory describes the current HTML review candidate. It is generated from the application route catalog and does not assert that the corresponding Penpot pages were inspected or reconciled. Penpot is the authoritative design canvas; this inventory does not replace it.

| Group | Routes | Count |
| --- | --- | ---: |
| Onboarding, sign-in and recovery | `welcome`, `signin`, `language`, `preference`, `introduction`, `mobile`, `otp`, `business`, `pan`, `aadhaar`, `bank`, `review`, `pending`, `approved`, `correction` | 15 |
| Buyer | Home, marketplace, search, listing details, competition, bid creation/review, active bids, bid details and editing | 10 |
| Grower | Home, inventory, listing creation/media/review/details/editing, incoming bids, bid details and counter creation/review | 11 |
| Shared trade | Acceptance, accepted deal, pending contact unlock, contacts, trade history and deal history | 6 |
| Account and monetization | Subscription, account hub, role switch, profile edit, verification status, notification feed and preferences, language, privacy/security, legal, support, about and help | 13 |

The review index links to 55 routes and 8 review-state fixtures. Account links include the profile hub, grouped profile form, verification status, role switching, membership, language, notification preferences, privacy/security, legal information, support, about and help. The 8 fixtures are incoming bids empty, buyer active bids empty, Grower negotiations empty, sold-out listing, closed listing, marketplace empty, history empty and an open bid eligible for withdrawal. Routes share components and are not all unique visual frames.

The former OpenPencil inventory and FIG exports are recovery references only. Penpot edits, if applied, are scoped to existing Account boards; no board is removed because the role, notification and verification layouts carry distinct states.
