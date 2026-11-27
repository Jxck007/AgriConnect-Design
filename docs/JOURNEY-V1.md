# AgriConnect customer journey

| Stage | Buyer | Grower | Shared system |
|---|---|---|---|
| Join | Choose language and trading preference, verify mobile, then add business details and an optional trading area together. Enter PAN and upload Aadhaar together, then add bank details and review. | Same account flow. Switch mode from the trading header. | Business address is required; trading area and device location are optional. SMS notification, one-time code, document picker, verification review and correction are simulated in the prototype. The role choices use the approved Buyer, Grower and combined TAVI art. |
| Discover | Find a lot using crop, region and minimum stock. Compare anonymous rates. | Publish a lot with photo, quality, asking rate and available quantity. | One editable inventory record drives both views. |
| Negotiate | Send a quantity and rate. Edit or withdraw before a counter. | Compare incoming bids. Accept an eligible buyer bid or send a counter. | Original offer expires after 12 hours in the prototype. Each counter updates the current quote and history. |
| Agree | Accept a grower counter, where available. | Accept the buyer bid, where available. | Acceptance checks stock and subscription access, closes the offer once, and deducts quantity. |
| Connect | Open the confirmed deal and retrieve contacts. | See the same accepted deal and remaining stock. | Confirmation precedes contact unlock. Completed deals and unlocked contacts stay in history. |
| Subscribe | After the account's free contact unlock is consumed, choose a monthly or annual membership only when another eligible contact is opened. | Membership and free allowance are shared across Buyer and Grower roles. | Prototype checkout is simulated, prices and renewal terms are unconfirmed, and failed payment can be retried inline. Existing unlocked contacts remain accessible after expiry. |

## Decisions pending client confirmation

- D1. Contacts remain masked before acceptance in the prototype. Q29 asks for earlier visibility and conflicts with the privacy and contact-unlock flow.
- D2. Either receiving party can accept a current offer, following Q14. Confirm against the earlier negotiation description.
- D3. The prototype retains the first 12-hour deadline after edits and counters. Reset rules remain open.
- D4–D5. The prototype deducts stock on acceptance, then checks contact eligibility only when an eligible contact is opened. One account-level unlock is free; subsequent unlocks require an active monthly or annual membership. Prices, renewal, pause and cancellation remain open; no wallet or real payment is modeled.
- D6. Dummy account, document and bank values are local fixtures. Real onboarding scope, data handling and approval controls remain open.
- D7. An offer that exceeds current stock stays in the record and cannot close. Competing-offer invalidation and notifications remain open.
- D8. Contact availability follows simulated confirmation. Confirm whether acceptance, unlock or any downstream exception changes the free allowance.
- D9. A buyer can request less than the stock in one grower’s lot. Combining lots across growers is outside the prototype.
- D10. The latest client feedback requests recipient-side decline actions for Buyer and Grower with confirmation. The prototype retains the quote history and does not deduct stock; final eligibility, reason capture and notification policy need sign-off.
