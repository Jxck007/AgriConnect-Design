# AgriConnect — product flows and prototype scope
Source: Questions-1.docx, client answers Q1–36. This is a proposed design specification, not a signed-off product requirements document.

## Confirmed scope
- Q1–2: zero commission, one free connection, subscription from second deal; one account switches Buyer/Grower; collect name, address, mobile, PAN, Aadhaar upload, bank account.
- Q3–10: buyer bids on a specific grower's fruit lot; open prices, anonymized competing buyers; edits/withdrawals only until counter-quoted; 12-hour offer expiry, no round limit; grower accepts, counters or stays idle (no reject); in-app and WhatsApp notifications.
- Q12–15: accepted quantity deducted from lot, remaining inventory open; grower alone replenishes; history retained. Acceptance of buyer bid by grower or grower counter by buyer closes the deal, without second confirmation from original sender. Contact sharing; subsequent physical trade off-platform.
- Q17–22: email confirmation then contact sharing; permanent access to unlocked contacts; free allowance is one contact unlock per account, regardless of mode.
- Q24–28: account-level plan, ₹600–700/month estimate, ₹6,000/year estimate, pause, wallet recharge via PayU; expired subscription limits access to prior contacts and buyer visibility.
- Q29–36: manually onboarded users, no verification badge required; block accounts, operator suspension and listing/bid administration; target 100 initial / 1,000 milestone users (not UI stats).

## Monetization implementation direction (2026-11-25)

The current implementation follows the user's redesign brief, which supersedes
older monetization assumptions below. One contact unlock is free per account.
Membership is required only when the account attempts another eligible contact
unlock. Monthly Membership and Annual Membership are the only plans. Payment
goes directly to an external provider and remains simulated in the prototype.
Wallet, recharge, top-up, balance and payment-method selection are removed from
the active product flow. No price, discount, renewal rule, expiry rule or
additional membership benefit is confirmed; the prototype labels prices and
billing terms as unconfigured instead of inferring them.

## Client decisions to resolve (design provisional variants)
| ID | Question | Proposed prototype treatment, pending confirmation |
|---|---|---|
| D1 | Q5/Q14 vs Q29: phone/address hidden until acceptance vs mandatory before acceptance | Conservative default: show region and anonymous IDs, mask phone/full address until unlock; alternative only after explicit approval. |
| D2 | Q3 vs Q14: who closes a counter? | Q14 explicitly permits buyer acceptance of grower counter. |
| D3 | Does 12h reset on each counter/edit or stay fixed? | Show original offer expiry for demo; no invented extension. Flag for signoff. |
| D4 | When does inventory deduct if a subsequent contact unlock needs membership? | Contact membership gate follows accepted deal confirmation and precedes the additional contact unlock. |
| D5 | Final subscription price and billing/expiry/renewal terms | Do not show legacy sample prices or infer a renewal rule. Show “Price not configured” and “Billing terms not configured” until confirmed. |
| D6 | Exact verification and manual onboarding, data purpose, consent, retention, whether documents/bank required before browsing | Preview with fictional data only; collect mandatory fields before enabled trading per Q2, verification status and staging pending client/security review. Never collect real PAN/Aadhaar/bank data in prototype. |
| D7 | What happens to competing bids if remaining inventory is too low? | Preserve valid bids; show quantity-changed state, block impossible acceptance; exact invalidation/notification policy pending. |
| D8 | When after acceptance is contact unlock available, how free allowance counts for unsuccessful real-world trade, exact buyer/seller access when subscription expires | Show accepted -> unlock pending -> unlocked variants. No extra agreement step. Keep old contacts. Do not promise instant unlock. |
| D9 | Meaning of 'split qty is not an option' Q12 vs partial lot Q8 | One accepted deal from one grower only; quantity may be less than listed stock; remaining balance stays available. Confirm no combining multiple growers in one bid. |

## Information architecture
One shared shell, persistent mode switch: Home / Market (Buyer) or Inventory (Grower) / Deals / Account. Header notification entry. Home = task-driven role summary; Deals = open, action required, history. Account = profile, documents, subscription, contact history, language, blocked accounts, help. Wallet and recharge are not active navigation destinations. Shared deal record across roles; role filters preserve history.

## Screen matrix (mobile frames; variants are separate where needed)
| Group | IDs and screens | Key interaction |
|---|---|---|
| First use | O01 Welcome; O02 Language; O03 Goal (buy/sell/both, initial preference only); O04 How trading works / interactive sample; O05 Mobile; O06 OTP; O07 Basic name & address; O08 PAN; O09 Aadhaar upload; O10 Bank; O11 Review & submit; O12 onboarding pending; O13 ready/initial role; O14 resume; O15 verification correction | Friendly original illustrations, 4 phase progress (Discover / Verify / Business / Ready), input validation, optional sample preview, no real data |
| Buyer | B01 Home; B02 Market; B03 Search & filters; B04 lot detail; B05 competitor bid sheet; B06 make bid; B07 review bid; B08 sent; B09 open deals; B10 negotiation detail; B11 edit/withdraw eligible; B12 counter received; B13 accept counter confirmation; B14 outbid; B15 expired; B16 stock changed | Price, quantity, total, expiry, anonymous competitors, clearly actionable counter; return to context |
| Grower | G01 Home; G02 Inventory; G03 create lot; G04 photo/quality fields; G05 preview/publish; G06 lot detail; G07 incoming bids; G08 bid detail; G09 counter compose/review; G10 accept confirmation; G11 stock updated; G12 edit/replenish; G13 empty inventory | Accept or counter only; no seller reject; cannot accept more than stock |
| Shared deal | D01 accepted; D02 contact unlock pending; D03 contacts unlocked; D04 deal history; D05 archived detail; D06 notification center; D07 notification deep link | Permanent contacts, off-platform completion note, no payment for produce |
| Subscription | Contextual contact-unlock sheet; choose Monthly or Annual Membership; confirm plan; simulated provider handoff; processing; success; failure and retry; pending and status check; manage subscription in Account | Exactly two independent plan cards. Prices and terms remain unconfigured. Only confirmed success activates membership. Pending blocks duplicate payment. Resume the intended contact unlock after success. |
| Account | A01 Account; A02 edit business profile; A03 documents/bank masked; A04 language; A05 blocked accounts; A06 help/operator contact; A07 sign-out confirmation | Accessible data handling, shared account |
| System states | X01 offline; X02 error/retry; X03 loading skeleton; X04 empty search; X05 OTP error/resend; X06 upload error; X07 action conflict; X08 suspended | No dead ends; preserve drafts; retry or contact help |
| Optional separate operator desktop | M01 users/manual onboarding; M02 listing moderation; M03 bid moderation; M04 investigation/suspension; M05 subscription support | Client rights; no silent destructive actions; not part of first mobile flow |

## Prototype paths and sample dataset
A. New account: O01→O02→O03→O04→O05→O06→O07→O08→O09→O10→O11→O12→O13→B01. O14/O15 demonstrate resume and correction. Preview can skip; required account steps cannot. Returning users go O05→O06→role home.
B. Buyer: B01→B02→B04→B05→B06→B07→B08→B09→B10. B11 eligible only before counter. B14/B15/B16 show outbid/expiry/stock conflict.
C. Grower: switch mode to G01→G02→G03→G04→G05→G06→G07→G08→G09→B12 via prototype role switch. Buyer counter acceptance B13→D01→D02→D03. Alternate G10→D01. G11 shows 400 kg remaining. D04/D05 show permanent history. D06→relevant deal.
D. Paid connection: B13 or G10→S02→S03→S04→S05→S06→S07→return to review. S08 retry/return; S09→S10/S11; old contacts remain reachable.

Sample: Alphonso mangoes, Ratnagiri, 500 kg at ₹55/kg. Buyer 01 bids ₹48/kg for 100 kg (₹4,800). Buyer 02 offers ₹49/kg, Buyer 03 ₹47/kg; grower counters Buyer 01 at ₹50/kg (₹5,000). Buyer 01 accepts; 400 kg remains. All names, IDs, photos and contact details fictional/demo. No claim about actual produce price or real people. Use second listing Nashik tomatoes ₹22/kg, 800 kg for comparison. Use static demo timer 08h 42m left and absolute expiry; annotate no live backend. Test two competing offers against 100kg remaining; no overselling in proposed implementation.

## State machine (prototype assumptions labeled)
Draft → sent/pending → countered ↔ countered → accepted → contact unlock pending → contacts unlocked/history. Pending can edit/withdraw before counter; pending/counter can expire under final expiry rule. Outbid is an alert, not automatic loss. Seller may remain idle. No rejected state for seller. On accepted transition, latest valid bid quantity is atomically deducted (backend requirement); prototype only simulates. One free contact unlock is available per account; later eligible contact unlocks show the contextual membership sheet. Confirmed provider success activates the selected subscription and resumes the unlock. No final produce payment or fulfillment state.

## Test and release checklist
Walk every linked path on 390x844 and compact 360x800; verify back/cancel, nav, form errors, keyboard and scroll. Test English, Tamil and Hindi layout with real translations reviewed by speakers; large text; min 48 targets; normal text 4.5:1, large text 3:1 and relevant UI contrast 3:1. Confirm mode switch and history are consistent. Inspect every frame for clipping, accidental overlaps, untranslated strings, hard-coded colors, inconsistent amounts or fake metrics. Real-world usability validation: test with growers and buyers doing onboarding, bidding, responding, switching modes, finding old contacts and understanding free/subscription boundary; record confusion and iterate. Prototype does not prove live functionality.
