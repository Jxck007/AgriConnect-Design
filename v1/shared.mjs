export const trade={
 'acceptance':{title:'Confirm acceptance',copy:'Acceptance closes the deal and reduces available inventory.',dynamic:'acceptance',primary:['Accept terms','@accept']},
 'deal-accepted':{title:'Deal accepted',copy:'Your agreed terms are saved in Trade history.',dynamic:'accepted',primary:['View contact status','contact-pending'],secondary:['Trade history','history']},
 'contact-pending':{title:'Contact unlock pending',copy:'The deal confirmation is ready. Contacts become available after confirmation.',dynamic:'contactStatus',primary:['Check contact status','@unlock']},
 'contacts':{title:'Contacts unlocked',copy:'Arrange collection, quality checks and payment directly.',dynamic:'contacts',primary:['View trade history','history']},
 history:{title:'Trade history',copy:'Find agreed terms, completed deals and previously unlocked contacts.',dynamic:'history',nav:true},
 'deal-history':{title:'Deal record',copy:'Agreed terms and connection details.',dynamic:'dealHistory'}
};
export const monetization={
 subscription:{title:'Subscription',copy:'Manage access for your shared buyer and grower account.',dynamic:'subscription',items:[['Plans','Review monthly and annual access','plans'],['Wallet','View balance and transactions','wallet']]},
 plans:{title:'Choose a plan',copy:'One plan covers both Buyer and Grower modes.',fields:[['plan','Subscription plan','choice',['Monthly · ₹600','Annual · ₹6,000']]],primary:['Continue','@choosePlan']},
 wallet:{title:'Wallet',copy:'Wallet funds cover subscription access.',dynamic:'wallet',primary:['Add funds','recharge']},
 recharge:{title:'Add funds',copy:'Review the amount before continuing to PayU.',fields:[['amount','Recharge amount (₹)','number']],primary:['Continue to PayU','@preparePayment']},
 payu:{title:'PayU checkout',copy:'Confirm your wallet recharge amount.',dynamic:'payment',fields:[['payment','Payment method','choice',['UPI','Bank transfer']]],primary:['Confirm recharge','@pay']},
 'payment-status':{title:'Recharge status',copy:'Review the result of your wallet recharge.',dynamic:'paymentStatus'}
};
export const account={
 account:{title:'Your account',copy:'Manage your trading preferences and account details.',items:[['Profile','Business and verification details','profile'],['Language','English, Tamil and Hindi','language-settings'],['Subscription','Plan and renewal details','subscription'],['Help and support','Find answers about trading','help']],primary:['Sign out','@logout'],nav:true},
 profile:{title:'Business profile',copy:'Your registered business and verification details.',dynamic:'profile',items:[['Verification status','Review your account verification','@verification']]},
 notifications:{title:'Notifications',copy:'Stay up to date on bids, deals and your account.',dynamic:'notifications'},
 'language-settings':{title:'Language',copy:'Choose your preferred app language.',fields:[['language','Language','choice',['English','தமிழ்','हिन्दी']]],primary:['Save language','@saveLanguage']},
 help:{title:'Help and support',copy:'Find answers to common questions.',items:[['Bids and counter quotes','Understand offer eligibility and expiry','@helpBids'],['Contact access','Find out when contacts become available','@helpContacts'],['Subscriptions and wallet','Understand how access is renewed','@helpWallet']]}
};
