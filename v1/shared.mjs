export const trade={
 'acceptance':{title:'Confirm acceptance',copy:'Acceptance closes the deal and reduces available inventory.',dynamic:'acceptance',primary:['Accept terms','@accept']},
 'deal-accepted':{title:'Deal accepted',copy:'Your agreed terms are saved in Trade history.',dynamic:'accepted',primary:['View contact status','contact-pending'],secondary:['Trade history','history']},
 'contact-pending':{title:'Contact unlock pending',copy:'The deal confirmation is ready. Contacts become available after confirmation.',dynamic:'contactStatus',primary:['Check contact status','@unlock']},
 'contacts':{title:'Contacts unlocked',copy:'Arrange collection, quality checks and payment directly.',dynamic:'contacts',primary:['View trade history','history']},
 history:{title:'Trade history',copy:'Find agreed terms, completed deals and previously unlocked contacts.',dynamic:'history',nav:true},
 'deal-history':{title:'Deal record',copy:'Agreed terms and connection details.',dynamic:'dealHistory'}
};
export const monetization={
 subscription:{title:'Manage subscription',copy:'View membership access for your shared Buyer and Grower account.',dynamic:'subscription'},
 plans:{title:'Choose a membership',copy:'Select one plan for your shared Buyer and Grower account.',dynamic:'plans',primary:['Continue','@confirmPlan']},
 'confirm-plan':{title:'Confirm subscription',copy:'Review the selected membership before continuing.',dynamic:'confirmPlan',primary:['Continue to Payment','payment-redirect'],secondary:['Change Plan','plans']},
 'payment-redirect':{title:'Continue to payment',copy:'You will continue to the payment provider. Payment is simulated in this prototype.',dynamic:'paymentRedirect'},
 'payment-processing':{title:'Payment processing',copy:'Please wait while the provider confirms your payment.',dynamic:'paymentProcessing'},
 'payment-success':{title:'Membership activated',copy:'Payment was confirmed and your membership is active.',dynamic:'paymentSuccess',primary:['Continue','@afterSubscription']},
 'payment-failure':{title:'Payment unsuccessful',copy:'The provider did not confirm this payment.',dynamic:'paymentFailure',primary:['Retry Payment','@retryPayment'],secondary:['Change Plan','plans']},
 'payment-pending':{title:'Payment pending',copy:'Payment confirmation is still outstanding.',dynamic:'paymentPending',primary:['Check Payment Status','@checkPayment'],secondary:['Return to Account','@account']}
};
export const account={
 account:{title:'Your account',copy:'Manage your trading preferences and account details.',items:[['Profile','Business and verification details','profile'],['Language','English, Tamil and Hindi','language-settings'],['Subscription','Membership and contact access','subscription'],['Help and support','Find answers about trading','help']],primary:['Sign out','@logout'],nav:true},
 profile:{title:'Business profile',copy:'Your registered business and verification details.',dynamic:'profile',items:[['Verification status','Review your account verification','@verification']]},
 notifications:{title:'Notifications',copy:'Stay up to date on bids, deals and your account.',dynamic:'notifications'},
 'language-settings':{title:'Language',copy:'Choose your preferred app language.',fields:[['language','Language','choice',['English','தமிழ்','हिन्दी']]],primary:['Save language','@saveLanguage']},
 help:{title:'Help and support',copy:'Find answers to common questions.',items:[['Bids and counter quotes','Understand offer eligibility and expiry','@helpBids'],['Contact access','Find out when contacts become available','@helpContacts'],['Membership','Understand subscription access','@helpMembership']]}
};
