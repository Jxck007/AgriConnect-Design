# AgriConnect — product flows and prototype scope
Source: Questions-1.docx, client answers Q1–36. This is a proposed design specification, not a signed-off product requirements document.

Current prototype direction from the latest client feedback supersedes conflicting legacy UI notes below: no wallet or recharge; one free contact unlock per account, then a simulated subscription checkout with monthly and annual choices; final prices and renewal terms remain unset. Decline actions are available to the receiving party with confirmation, while the exact policy and notifications remain for client sign-off.

## Confirmed scope
- Q1–2: zero commission, one free connection, subscription from second deal; one account switches Buyer/Grower; collect name, address, mobile, PAN, Aadhaar upload, bank account.
- Q3–10: buyer bids on a specific grower's fruit lot; open prices, anonymized competing buyers; edits/withdrawals only until counter-quoted; 12-hour offer expiry, no round limit; recipient may accept, counter, decline with confirmation or stay idle; in-app and WhatsApp notifications. Decline eligibility and notification policy need sign-off.
- Q12–15: accepted quantity deducted from lot, remaining inventory open; grower alone replenishes; history retained. Acceptance of buyer bid by grower or grower counter by buyer closes the deal, without second confirmation from original sender. Contact sharing; subsequent physical trade off-platform.
- Q17–22: email confirmation then contact sharing; permanent access to unlocked contacts; free allowance is one contact unlock per account, regardless of mode.
- Q24–28: account-level plan. The current prototype offers monthly and annual choices, but shows no price and simulates payment locally; no wallet, recharge, PayU or automatic billing. Existing unlocked contacts remain accessible after membership expiry; renewal and visibility policy remains open.
- Q29–36: manually onboarded users, no verification badge required; block accounts, operator suspension and listing/bid administration; target 100 initial / 1,000 milestone users (not UI stats).

## Client decisions to resolve (design provisional variants)
| ID | Question | Proposed prototype treatment, pending confirmation |
|---|---|---|
| D1 | Q5/Q14 vs Q29: phone/address hidden until acceptance vs mandatory before acceptance | Conservative default: show region and anonymous IDs, mask phone/full address until unlock; alternative only after explicit approval. |
| D2 | Q3 vs Q14: who closes a counter? | Q14 explicitly permits buyer acceptance of grower counter. |
| D3 | Does 12h reset on each counter/edit or stay fixed? | Show original offer expiry for demo; no invented extension. Flag for signoff. |
| D4 | When an accepted deal is confirmed, and how the single account allowance applies across roles | The prototype deducts stock at acceptance and checks the one free contact allowance when the contact is unlocked. A membership is required only for a later eligible unlock; no stock is deducted by payment failure. |
| D5 | Final monthly/annual prices, renewal, pause, cancellation and expired-membership visibility | Keep both plan durations with “price to be confirmed”; direct simulated checkout and inline retry only. No wallet, recharge, annual selector pricing or automatic billing. |
| D10 | Decline eligibility, reason capture and notification behavior for either role | Prototype permits the receiving party to decline an active offer after confirmation; preserve quote history and stock. Final policy and alerts remain for sign-off. |
| D6 | Exact verification and manual onboarding, data purpose, consent, retention, whether documents/bank required before browsing | Preview with fictional data only; collect mandatory fields before enabled trading per Q2, verification status and staging pending client/security review. Never collect real PAN/Aadhaar/bank data in prototype. |
| D7 | What happens to competing bids if remaining inventory is too low? | Preserve valid bids; show quantity-changed state, block impossible acceptance; exact invalidation/notification policy pending. |
| D8 | When after acceptance is contact unlock available, how free allowance counts for unsuccessful real-world trade, exact buyer/seller access when subscription expires | Show accepted -> unlock pending -> unlocked variants. No extra agreement step. Keep old contacts. Do not promise instant unlock. |
| D9 | Meaning of 'split qty is not an option' Q12 vs partial lot Q8 | One accepted deal from one grower only; quantity may be less than listed stock; remaining balance stays available. Confirm no combining multiple growers in one bid. |

## Information architecture
One shared shell, role switch from Account: Home / Market (Buyer) or Inventory (Grower) / Deals / Account. Header notification entry. Home = task-driven role summary; Deals = open, action required, history. Account = profile, documents, subscription, contact history, language and help. Shared deal record across roles; role filters preserve history.

## Screen matrix (mobile frames; variants are separate where needed)
| Group | IDs and screens | Key interaction |
|---|---|---|
| First use | O01 Welcome; O02 Language; O03 Goal (buy/sell/both, initial preference only); O04 Mobile; O05 OTP; O06 Business details and trading area (business address required, area optional); O07 Identity verification (PAN plus Aadhaar upload); O08 Bank; O09 Review & submit; O10 onboarding pending; O11 ready/initial role; O12 resume; O13 verification correction; O14 invalid OTP recovery; O15 mobile verification unavailable; O16 verification rejected and support handoff | Approved TAVI imagery appears in each role choice; eight-stage progress; labeled fields, input validation, keyboard-safe scrolling, fictional data only. Trading area and device location are optional. The prototype stores the area in its local draft; it does not use a backend or reverse geocoding. |
| Buyer | B01 Home; B02 Market; B03 Search & filters; B04 lot detail; B05 competitor bid sheet; B06 make bid; B07 review bid; B08 sent; B09 open deals; B10 negotiation detail; B11 edit/withdraw eligible; B12 counter received; B13 accept counter confirmation; B14 outbid; B15 expired; B16 stock changed | Price, quantity, total, expiry, anonymous competitors, clearly actionable counter; return to context |
| Grower | G01 Home; G02 Inventory; G03 create lot; G04 photo/quality fields; G05 preview/publish; G06 lot detail; G07 incoming bids; G08 bid detail; G09 counter compose/review; G10 accept confirmation; G11 stock updated; G12 edit/replenish; G13 empty inventory | Accept, counter or decline an eligible offer after confirmation; cannot accept more than stock; closed and sold-out lots retain bid history |
| Shared deal | D01 accepted; D02 contact unlock pending; D03 contacts unlocked; D04 deal history; D05 archived detail; D06 notification center; D07 notification deep link | Permanent contacts, off-platform completion note, no payment for produce |
| Subscription | S01 free connection explanation; S02 paid gate; S03 choose monthly or annual plan; S04 direct simulated checkout; S05 success; S06 inline failure and retry; S07 subscription status; S08 expired/old contacts | No real payment or confirmed price; preserve intended contact unlock on retry; existing contacts remain accessible |
| Account | A01 Account; A02 edit business profile; A03 documents/bank masked; A04 language; A05 blocked accounts; A06 help/operator contact; A07 sign-out confirmation | Accessible data handling, shared account |
| System states | X01 offline; X02 error/retry; X03 loading skeleton; X04 empty search; X05 OTP error/resend; X06 upload error; X07 action conflict; X08 suspended; X09 mobile verification temporarily unavailable; X10 verification rejected/contact support | No dead ends; preserve drafts; retry or contact help |
| Optional separate operator desktop | M01 users/manual onboarding; M02 listing moderation; M03 bid moderation; M04 investigation/suspension; M05 subscription support | Client rights; no silent destructive actions; not part of first mobile flow |

## Prototype paths and sample dataset
A. New account: O01→O02→O03→O04→O05→O06→O07→O08→O09→O10→O11→O12→O13→B01. O14/O15 demonstrate resume and correction. Preview can skip; required account steps cannot. Returning users go O05→O06→role home.
B. Buyer: B01→B02→B04→B05→B06→B07→B08→B09→B10. B11 eligible only before counter. B14/B15/B16 show outbid/expiry/stock conflict.
C. Grower: switch mode to G01→G02→G03→G04→G05→G06→G07→G08→G09→B12 via prototype role switch. Buyer counter acceptance B13→D01→D02→D03. Alternate G10→D01. G11 shows 400 kg remaining. D04/D05 show permanent history. D06→relevant deal.
D. Paid connection: accept a deal, complete confirmation, then attempt a later contact unlock → S02→choose monthly or annual→direct simulated checkout→success and resume the intended unlock. Failure stays inline and can be retried; old contacts remain reachable.

Sample: Alphonso mangoes, Ratnagiri, 500 kg at ₹55/kg. Buyer 01 bids ₹48/kg for 100 kg (₹4,800). Buyer 02 offers ₹49/kg, Buyer 03 ₹47/kg; grower counters Buyer 01 at ₹50/kg (₹5,000). Buyer 01 accepts; 400 kg remains. All names, IDs, photos and contact details fictional/demo. No claim about actual produce price or real people. Use second listing Nashik tomatoes ₹22/kg, 800 kg for comparison. Use static demo timer 08h 42m left and absolute expiry; annotate no live backend. Test two competing offers against 100kg remaining; no overselling in proposed implementation.

## State machine (prototype assumptions labeled)
Draft → sent/pending → countered ↔ countered → accepted, declined, withdrawn or expired. Pending can edit/withdraw before counter; receiving party can decline after confirmation. Quote history is retained. On accepted transition, latest valid bid quantity is deducted; prototype simulates this and rejects overselling. Contact access is checked only at unlock; the first account unlock is free and later unlocks require an active monthly or annual membership. No real payment or produce fulfillment state is implemented.

## Test and release checklist
Walk every linked path on 390x844 and compact 360x800; verify back/cancel, nav, form errors, keyboard and scroll. Test English, Tamil and Hindi layout with real translations reviewed by speakers; large text; min 48 targets; normal text 4.5:1, large text 3:1 and relevant UI contrast 3:1. Confirm mode switch and history are consistent. Inspect every frame for clipping, accidental overlaps, untranslated strings, hard-coded colors, inconsistent amounts or fake metrics. Real-world usability validation: test with growers and buyers doing onboarding, bidding, responding, switching modes, finding old contacts and understanding free/subscription boundary; record confusion and iterate. Prototype does not prove live functionality.
