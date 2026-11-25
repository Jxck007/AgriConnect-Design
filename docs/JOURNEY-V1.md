# AgriConnect customer journey

| Stage | Buyer | Grower | Shared system |
|---|---|---|---|
| Join | Choose language and trading preference. Verify mobile and submit business details. | Same account flow. Switch mode from the trading header. | SMS notification, one-time code, document picker, verification review and correction. |
| Discover | Find a lot using crop, region and minimum stock. Compare anonymous rates. | Publish a lot with photo, quality, asking rate and available quantity. | One editable inventory record drives both views. |
| Negotiate | Send a quantity and rate. Edit or withdraw before a counter. | Compare incoming bids. Accept an eligible buyer bid or send a counter. | Original offer expires after 12 hours in the prototype. Each counter updates the current quote and history. |
| Agree | Accept a grower counter, where available. | Accept the buyer bid, where available. | Acceptance checks stock and subscription access, closes the offer once, and deducts quantity. |
| Connect | Open the confirmed deal and retrieve contacts. | See the same accepted deal and remaining stock. | Confirmation precedes contact unlock. Completed deals and unlocked contacts stay in history. |
| Unlock another contact | After using the one free contact unlock, review the contextual membership sheet and choose Monthly or Annual Membership. | The same account membership applies in Grower and Buyer modes. | Payment goes directly to a simulated external provider. Confirmed success activates membership and resumes the requested contact unlock. |

## Decisions pending client confirmation

- D1. Contacts remain masked before acceptance in the prototype. Q29 asks for earlier visibility and conflicts with the privacy and contact-unlock flow.
- D2. Either receiving party can accept a current offer, following Q14. Confirm against the earlier negotiation description.
- D3. The prototype retains the first 12-hour deadline after edits and counters. Reset rules remain open.
- D4–D5. The redesign gates additional contact unlocks, not deal acceptance. Monthly and Annual Membership are the only plans. Price, billing, expiry, auto-renewal and renewal policy remain unconfigured; the prototype does not invent values or wallet rules.
- D6. Dummy account, document and bank values are local fixtures. Real onboarding scope, data handling and approval controls remain open.
- D7. An offer that exceeds current stock stays in the record and cannot close. Competing-offer invalidation and notifications remain open.
- D8. Contact availability follows simulated confirmation. Confirm whether acceptance, unlock or any downstream exception changes the free allowance.
- D9. A buyer can request less than the stock in one grower’s lot. Combining lots across growers is outside the prototype.
