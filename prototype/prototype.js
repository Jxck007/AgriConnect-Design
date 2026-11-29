const manifest = await fetch('./prototype/manifest.json').then((response) => {
  if (!response.ok) throw new Error('Could not load Stitch screens.');
  return response.json();
});
const screens = manifest.screens;
const byId = new Map(screens.map((screen) => [screen.id, screen]));
const byTitle = (pattern) => {
  const found = screens.find((screen) => pattern.test(screen.title));
  if (!found) throw new Error(`Missing Stitch screen for ${pattern}`);
  return found.id;
};
const screen = {
  welcome: byTitle(/^01 - Welcome/), signIn: byTitle(/^02 - Sign In/), language: byTitle(/^03 - Language/),
  switchRole: byTitle(/^04 - Switch Role/), tradingPreference: byTitle(/^04 - Trading Preference/),
  tradingIntro: byTitle(/^05 - Trading Introduction/), verifyMobile: byTitle(/^06 - Verify Mobile/),
  verifyCode: byTitle(/^07 - Verify Code/), business: byTitle(/^10 - Business and Location/),
  panAadhaar: byTitle(/^11 - PAN & Aadhaar/), bank: byTitle(/^12 - Bank Details/),
  reviewSubmit: byTitle(/^13 - Review & Submit/), verificationPending: byTitle(/^14 - Verification Pending/),
  accountReady: byTitle(/^15 - Account Ready/), buyerHome: byTitle(/^Buyer Home/),
  growerHome: byTitle(/^Grower Home/), findProduce: byTitle(/^Find Produce/),
  searchFilters: byTitle(/^Search, Filters/), listingDetail: byTitle(/^Listing Detail/),
  lotDetails: byTitle(/^Lot Details/), placeBid: byTitle(/^Place Bid$/), bidReview: byTitle(/^Bid Review$/),
  activeBids: byTitle(/^Active Bids$/), competingBids: byTitle(/^Competing Bids$/),
  bidDetails: byTitle(/^Bid Details/), editBid: byTitle(/^Edit Bid$/),
  inventory: byTitle(/^Inventory Management/), sellerInventory: byTitle(/^Seller Inventory/),
  addProduce: byTitle(/^Add Produce/), listingMedia: byTitle(/^Listing Media/),
  listingReview: byTitle(/^Listing Review/), updateListing: byTitle(/^Update Listing/),
  incomingBids: byTitle(/^Incoming Bids/), reviewBid: byTitle(/^Review Bid/),
  counter: byTitle(/^Send Counter Quote/), counterReview: byTitle(/^Counter Quote Review/),
  offerAcceptance: byTitle(/^Offer Acceptance/), dealAccepted: byTitle(/^Deal Accepted -/),
  dealAcceptedContacts: byTitle(/^Deal Accepted & Contacts/), dealConfirmed: byTitle(/^Deal Confirmed/),
  unlockedContacts: byTitle(/^Unlocked Contacts/), activeDeals: byTitle(/^Active Deals/),
  dealsHistory: byTitle(/^Deals & Trade History/), tradeHistory: byTitle(/^Trade History/),
  dealHistoryDetail: byTitle(/^Deal History Detail/), confirmWithdraw: byTitle(/^Confirm Decline/),
  dealCancelled: byTitle(/^Deal Cancelled/), membershipPlans: byTitle(/^01 - Membership Plans/),
  confirmMembership: byTitle(/^02 - Confirm Membership/), paymentProcessing: byTitle(/^03 - Payment Processing/),
  paymentFailed: byTitle(/^04 - Payment Failed/), paymentPending: byTitle(/^05 - Payment Pending/),
  paymentSuccess: byTitle(/^06 - Payment Successful/), membershipManagement: byTitle(/^07 - Membership Management/),
  membershipExpired: byTitle(/^08 - Membership Expired/), profile: byTitle(/^05 - Profile/),
  sellerAccount: byTitle(/^Seller Account & Profile/), preferences: byTitle(/^02 - Preferences/),
  appPreferences: byTitle(/^08 - App Preferences/), notifications: byTitle(/^Notifications$/),
  notificationPreferences: byTitle(/^09 - Notification Preferences/), privacy: byTitle(/^11 - Privacy & Security/),
  legal: byTitle(/^12 - Legal Information/), about: byTitle(/^14 - About/),
  help: byTitle(/^15 - Help & Support/), contactSupport: byTitle(/^13 - Contact Support/),
  signOut: byTitle(/^16 - Sign Out Confirmation/), verifyDetails: byTitle(/^06 - Verification Details/),
  verifyUnavailable: byTitle(/^08 - Verification Unavailable/), verifyRejected: byTitle(/^17 - Verification Rejected/),
  identityCorrection: byTitle(/^16 - Identity Correction/), invalidCode: byTitle(/^09 - Invalid Code Recovery/),
  languageSettings: byTitle(/^10 - Language/), sellerDeals: byTitle(/^Seller Deals & Payments/),
  sellerInformation: byTitle(/^Seller Information/), sellerNotifications: byTitle(/^Seller Notifications/),
  notificationsOnboarding: byTitle(/^07 - Notifications/), withdrawBid: byTitle(/^Withdraw Bid/)
};

const flows = [
  { id: 'onboarding', name: 'Onboarding', steps: [screen.welcome, screen.signIn, screen.language, screen.switchRole, screen.tradingPreference, screen.tradingIntro, screen.verifyMobile, screen.verifyCode, screen.business, screen.panAadhaar, screen.bank, screen.reviewSubmit, screen.verificationPending, screen.accountReady, screen.buyerHome] },
  { id: 'buyer', name: 'Buyer · Find & bid', steps: [screen.buyerHome, screen.findProduce, screen.searchFilters, screen.listingDetail, screen.lotDetails, screen.placeBid, screen.bidReview, screen.activeBids, screen.competingBids, screen.bidDetails, screen.editBid, screen.confirmWithdraw, screen.activeDeals, screen.dealsHistory] },
  { id: 'grower', name: 'Grower · List & respond', steps: [screen.growerHome, screen.inventory, screen.sellerInventory, screen.addProduce, screen.listingMedia, screen.listingReview, screen.updateListing, screen.incomingBids, screen.reviewBid, screen.counter, screen.counterReview, screen.offerAcceptance, screen.dealAccepted, screen.sellerDeals] },
  { id: 'deal', name: 'Deal · Agree & connect', steps: [screen.reviewBid, screen.counter, screen.counterReview, screen.offerAcceptance, screen.dealAccepted, screen.dealAcceptedContacts, screen.unlockedContacts, screen.activeDeals, screen.tradeHistory, screen.dealHistoryDetail, screen.dealCancelled] },
  { id: 'membership', name: 'Membership · Payment states', steps: [screen.membershipPlans, screen.confirmMembership, screen.paymentProcessing, screen.paymentSuccess, screen.membershipManagement, screen.paymentFailed, screen.paymentPending, screen.membershipExpired] },
  { id: 'account', name: 'Account & settings', steps: [screen.sellerAccount, screen.profile, screen.preferences, screen.languageSettings, screen.appPreferences, screen.notificationPreferences, screen.privacy, screen.legal, screen.about, screen.help, screen.contactSupport, screen.signOut] },
  { id: 'recovery', name: 'Verification & recovery', steps: [screen.verifyMobile, screen.verifyCode, screen.invalidCode, screen.verifyDetails, screen.verifyUnavailable, screen.verifyRejected, screen.identityCorrection, screen.reviewSubmit, screen.verificationPending] },
  { id: 'notifications', name: 'Notifications', steps: [screen.notifications, screen.notificationsOnboarding, screen.sellerNotifications, screen.activeBids, screen.incomingBids, screen.activeDeals] }
].map((flow) => ({ ...flow, steps: [...new Set(flow.steps)] }));
const allScreensFlow = { id: 'all', name: 'All screens', steps: screens.map((item) => item.id) };
const journeys = [...flows, allScreensFlow];

const el = (id) => document.getElementById(id);
const frame = el('app-screen');
const state = { flowId: 'onboarding', index: 0, currentId: flows[0].steps[0], mode: 'buyer', freeUnlockUsed: false, paymentConfirmed: false };
const getFlow = () => journeys.find((flow) => flow.id === state.flowId) || flows[0];
const currentScreen = () => byId.get(state.currentId) || screens[0];

function renderFlows() {
  const root = el('flow-list');
  root.replaceChildren();
  for (const flow of flows) {
    const details = document.createElement('details');
    details.className = 'flow-group';
    if (flow.id === state.flowId) details.open = true;
    const summary = document.createElement('summary');
    summary.textContent = flow.name;
    const list = document.createElement('div');
    list.className = 'flow-steps';
    for (const id of flow.steps) {
      const item = byId.get(id);
      if (!item) continue;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'flow-step';
      button.textContent = item.title.replace(/ - AgriConnect$/, '');
      button.dataset.screen = id;
      button.addEventListener('click', () => navigate(id, flow.id, true));
      list.append(button);
    }
    details.append(summary, list);
    root.append(details);
  }
  const allScreens = document.createElement('details');
  allScreens.className = 'flow-group';
  const allSummary = document.createElement('summary');
  allSummary.textContent = 'Browse all Stitch screens';
  const allList = document.createElement('div');
  allList.className = 'flow-steps';
  for (const item of screens) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'flow-step';
    button.textContent = item.title.replace(/ - AgriConnect$/, '');
    button.dataset.screen = item.id;
    button.addEventListener('click', () => navigate(item.id, allScreensFlow.id, true));
    allList.append(button);
  }
  allScreens.append(allSummary, allList);
  root.append(allScreens);
  const select = el('flow-select');
  select.replaceChildren(...journeys.map((flow) => {
    const option = document.createElement('option');
    option.value = flow.id;
    option.textContent = flow.name;
    option.selected = flow.id === state.flowId;
    return option;
  }));
}

function render() {
  const flow = getFlow();
  const index = Math.max(0, flow.steps.indexOf(state.currentId));
  state.index = index;
  const item = currentScreen();
  el('journey-label').textContent = flow.name;
  el('screen-title').textContent = item.title.replace(/ - AgriConnect$/, '');
  el('step-count').textContent = `Step ${index + 1} of ${flow.steps.length}`;
  el('progress-bar').style.width = `${((index + 1) / flow.steps.length) * 100}%`;
  el('previous').disabled = index === 0;
  el('continue').textContent = index === flow.steps.length - 1 ? 'Restart journey ↻' : 'Continue →';
  el('control-hint').textContent = flow.id === 'onboarding'
    ? 'Use fictional details only. This prototype does not submit personal information.'
    : 'Demo interactions are local. No trade or payment is sent.';
  for (const button of document.querySelectorAll('.flow-step')) {
    if (button.dataset.screen === state.currentId) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  }
  if (frame.dataset.id !== item.id) {
    frame.dataset.id = item.id;
    frame.title = item.title;
    frame.src = `./prototype/screens/${item.filename}`;
  }
  renderFlows();
}

function navigate(id, flowId = state.flowId, push = true) {
  if (!byId.has(id)) return;
  state.flowId = journeys.some((flow) => flow.id === flowId) ? flowId : state.flowId;
  state.currentId = id;
  if (state.flowId === 'grower') state.mode = 'grower';
  if (state.flowId === 'buyer') state.mode = 'buyer';
  if (id === screen.paymentSuccess) state.paymentConfirmed = true;
  const flow = getFlow();
  if (!flow.steps.includes(id)) {
    state.flowId = id === screen.buyerHome ? 'buyer' : id === screen.growerHome ? 'grower' : 'all';
  }
  if (push) history.pushState({ id: state.currentId, flowId: state.flowId }, '', `#${state.currentId}`);
  render();
}

function continueFlow() {
  const flow = getFlow();
  const index = flow.steps.indexOf(state.currentId);
  if (index < 0 || index >= flow.steps.length - 1) {
    navigate(flow.steps[0], flow.id);
    return;
  }
  const next = flow.steps[index + 1];
  if (state.currentId === screen.accountReady) {
    state.mode = 'buyer';
  }
  navigate(next, flow.id);
}

function routeFromScreenAction(label, path = '') {
  const text = `${path} ${label}`.toLowerCase().replace(/\s+/g, ' ').trim();
  const current = state.currentId;
  const isOnboarding = current === screen.switchRole || current === screen.accountReady;
  if (/get started|sign in|log in|create account/.test(text)) return screen.signIn;
  if (/choose language|select language/.test(text)) return screen.language;
  if (current === screen.membershipPlans && /choose|select|monthly|annual|continue/.test(text)) return screen.confirmMembership;
  if (current === screen.confirmMembership && /confirm|continue|pay/.test(text)) return screen.paymentProcessing;
  if (current === screen.paymentFailed && /retry|try again/.test(text)) return screen.paymentProcessing;
  if (/grower|seller/.test(text) && isOnboarding) { state.mode = 'grower'; return screen.growerHome; }
  if (/buyer/.test(text) && isOnboarding) { state.mode = 'buyer'; return screen.buyerHome; }
  if (/^home$|\bhome\b/.test(text)) return state.mode === 'grower' ? screen.growerHome : screen.buyerHome;
  if (/inventory|stock/.test(text)) return screen.inventory;
  if (/market|find produce|browse lots|search/.test(text)) return screen.findProduce;
  if (/account|profile/.test(text)) return screen.sellerAccount;
  if (/notification/.test(text)) return screen.notifications;
  if (/active deals|\bdeals\b/.test(text)) return screen.activeDeals;
  if (/membership|subscribe|unlock.*contact/.test(text)) {
    if (/unlock.*contact/.test(text) && !state.freeUnlockUsed) { state.freeUnlockUsed = true; return screen.unlockedContacts; }
    return screen.membershipPlans;
  }
  if (/place bid|bid now|make.*bid/.test(text)) return screen.placeBid;
  if (/counter/.test(text)) return screen.counter;
  if (/accept/.test(text)) return current === screen.counterReview ? screen.offerAcceptance : screen.dealAccepted;
  if (/withdraw|decline|cancel/.test(text)) return screen.confirmWithdraw;
  if (/unlock|contact/.test(text)) return state.paymentConfirmed ? screen.unlockedContacts : screen.dealAcceptedContacts;
  if (/payment|pay now/.test(text)) return screen.paymentProcessing;
  if (/continue|next|submit|verify|save|review/.test(text)) return null;
  return null;
}

function attachFrameInteractions() {
  try {
    const doc = frame.contentDocument;
    if (!doc || doc.documentElement.dataset.prototypeReady) return;
    doc.documentElement.dataset.prototypeReady = 'true';
    doc.addEventListener('click', (event) => {
      const control = event.target.closest('button,a,[role="button"],input[type="submit"]');
      if (!control) return;
      const rawText = control.getAttribute('aria-label') || control.title || control.innerText || control.value || '';
      const path = control.closest('[data-path]')?.getAttribute('data-path') || '';
      const target = routeFromScreenAction(rawText, path);
      if (target) {
        event.preventDefault();
        const roleJourney = state.currentId === screen.switchRole ? (state.mode === 'grower' ? 'grower' : 'buyer') : state.flowId;
        navigate(target, roleJourney);
      } else if (/continue|next|submit|verify|save|review/i.test(rawText)) {
        event.preventDefault();
        continueFlow();
      }
    }, true);
    doc.addEventListener('submit', (event) => {
      event.preventDefault();
      continueFlow();
    }, true);
  } catch {
    el('control-hint').textContent = 'Use the prototype navigation below the screen to continue this step.';
  }
}

frame.addEventListener('load', attachFrameInteractions);
el('previous').addEventListener('click', () => {
  const flow = getFlow();
  const index = flow.steps.indexOf(state.currentId);
  if (index > 0) navigate(flow.steps[index - 1], flow.id);
});
el('continue').addEventListener('click', continueFlow);
el('restart').addEventListener('click', () => navigate(getFlow().steps[0], getFlow().id));
el('flow-select').addEventListener('change', (event) => {
  const flow = flows.find((item) => item.id === event.target.value);
  if (flow) navigate(flow.steps[0], flow.id);
});
el('screen-search').addEventListener('input', (event) => {
  const query = event.target.value.trim().toLocaleLowerCase();
  for (const button of document.querySelectorAll('.flow-step')) {
    button.hidden = !button.textContent.toLocaleLowerCase().includes(query);
  }
  for (const group of document.querySelectorAll('.flow-group')) {
    if (query && [...group.querySelectorAll('.flow-step')].some((button) => !button.hidden)) group.open = true;
  }
});
addEventListener('popstate', (event) => {
  const id = event.state?.id || location.hash.slice(1) || flows[0].steps[0];
  navigate(byId.has(id) ? id : flows[0].steps[0], event.state?.flowId || state.flowId, false);
});

const initial = byId.has(location.hash.slice(1)) ? location.hash.slice(1) : flows[0].steps[0];
const initialFlow = journeys.find((flow) => flow.steps.includes(initial))?.id || flows[0].id;
state.currentId = initial;
state.flowId = initialFlow;
render();
