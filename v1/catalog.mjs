import {buyer} from './buyer.mjs';
import {grower} from './grower.mjs';
import {trade,monetization,account} from './shared.mjs';
export const groups={Buyer:buyer,Grower:grower,Trade:trade,Monetization:monetization,Account:account};
export const catalog=Object.assign({},...Object.values(groups));
export const parent={
 market:'buyer-home',search:'market','lot-details':'market',competition:'lot-details','place-bid':'lot-details','bid-review':'place-bid',
 'active-bids':'buyer-home','bid-detail':'active-bids','bid-edit':'bid-detail',inventory:'grower-home','listing-create':'inventory',
 'listing-media':'listing-create','listing-review':'listing-media','listing-detail':'inventory','listing-edit':'listing-detail',
 incoming:'grower-home','grower-bid':'incoming',counter:'@bidBack','counter-review':'counter',
 acceptance:'@bidBack','deal-accepted':'history','contact-pending':'deal-accepted',contacts:'deal-accepted','deal-history':'history',
 subscription:'account','payment-confirmation':'subscription','payment-processing':'payment-confirmation','payment-pending':'subscription','payment-failure':'subscription','payment-success':'subscription',history:'account',
 'role-switch':'preferences',preferences:'account','trading-preferences':'account',profile:'account','verification-details':'profile',notifications:'@home','app-preferences':'account','notification-preferences':'preferences','language-settings':'preferences','privacy-security':'account','legal-information':'about','contact-support':'help',about:'account',help:'account'
};
export const samples={
 market:[['Alphonso mangoes','Ratnagiri · 500 kg available','₹55/kg'],['Nashik tomatoes','Nashik · 800 kg available','₹22/kg']],
 lot:[['Available stock','500 kg',''],['Asking rate','₹55/kg',''],['Quality','Whole fruit, packed in ventilated crates.','']],
 competition:[['Buyer 02','Competing quote','₹49/kg'],['Buyer 01','Your offer','₹48/kg'],['Buyer 03','Competing quote','₹47/kg']],
 bidform:[['Available stock','500 kg',''],['Current asking rate','₹55/kg','']],
 terms:[['Alphonso mangoes','100 kg × ₹48/kg','₹4,800'],['Offer window','12 hours from sending','']],
 buyerBids:[['Alphonso mangoes','100 kg · Counter received','₹50/kg']],
 bidDetail:[['Current quote','100 kg · Counter received','₹50/kg'],['Your original bid','100 kg · ₹4,800','₹48/kg'],['Offer window','Expires 25 Nov · 6:00 pm IST','']],
 inventory:[['Alphonso mangoes','Ratnagiri · 500 kg available','₹55/kg'],['Nashik tomatoes','Nashik · 800 kg available','₹22/kg']],
 listingMedia:[['Produce photo','Mango market photograph','']],
 listingDraft:[['Alphonso mangoes','Ratnagiri · 500 kg','₹55/kg']],
 growerLot:[['Available stock','500 kg',''],['Asking rate','₹55/kg',''],['Quality','Whole fruit, packed in ventilated crates.','']],
 growerBids:[['Buyer 02','100 kg · Open','₹49/kg'],['Buyer 01','100 kg · Open','₹48/kg'],['Buyer 03','100 kg · Open','₹47/kg']],
 growerBid:[['Buyer 01','100 kg · ₹4,800 total','₹48/kg'],['Available stock','500 kg','']],
 counterTerms:[['Latest rate','100 kg requested','₹48/kg']],
 counterReview:[['Counter rate','100 kg × ₹50/kg','₹5,000']],
 acceptance:[['Agreed terms','100 kg × ₹50/kg','₹5,000'],['Remaining stock','After acceptance','400 kg']],
 accepted:[['Alphonso mangoes','100 kg × ₹50/kg','₹5,000'],['Remaining stock','Available after this deal','400 kg']],
 contactStatus:[['Email confirmation','Being prepared',''],['Contact unlock','Pending','']],
 contacts:[['Business','Konkan Orchard Trading',''],['Phone','+91 ••••• •0105',''],['Business address','12 Market Lane, Ratnagiri','']],
 history:[['Alphonso mangoes','Accepted · 100 kg','₹5,000']],
 dealHistory:[['Alphonso mangoes','100 kg × ₹50/kg','₹5,000'],['Contact access','Unlocked','']],
 subscription:[['Contact allowance','One free contact unlock per account',''],['Membership','One monthly plan; price pending confirmation','']],
 profile:[['Business','Konkan Orchard Trading',''],['Verification','Verified',''],['Bank account','Account ending •••• 0105','']],
 notifications:[['Counter quote received','Alphonso mangoes · ₹50/kg',''],['Bid received','Buyer 01 · ₹48/kg','']]
};
