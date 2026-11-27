export const trade={
 'acceptance':{title:'Confirm acceptance',copy:'Acceptance closes the deal and reduces available inventory.',dynamic:'acceptance',primary:['Accept terms','@accept'],secondary:['Decline offer','@decline']},
 'deal-accepted':{title:'Deal accepted',copy:'Your agreed terms are saved in Trade history.',dynamic:'accepted',primary:['View contact status','contact-pending'],secondary:['Trade history','history']},
 'contact-pending':{title:'Contact unlock pending',copy:'The deal confirmation is ready. Contacts become available after confirmation.',dynamic:'contactStatus',primary:['Check contact status','@unlock']},
 'contacts':{title:'Contacts unlocked',copy:'Arrange collection, quality checks and payment directly.',dynamic:'contacts',primary:['View trade history','history']},
 history:{title:'Trading history',copy:'',dynamic:'history'},
 'deal-history':{title:'Deal record',copy:'Agreed terms and connection details.',dynamic:'dealHistory'}
};
export const monetization={
 subscription:{title:'Membership',copy:'',dynamic:'subscription',nav:false},
 'payment-confirmation':{title:'Confirm membership',copy:'Review your membership before continuing.',dynamic:'paymentConfirmation',primary:['Continue to simulated payment','@startSubscriptionPayment'],secondary:['Change plan','@back'],nav:false},
 'payment-processing':{title:'Payment processing',copy:'Your simulated payment is being checked.',dynamic:'paymentProcessing',nav:false},
 'payment-pending':{title:'Payment pending',copy:'Check the status before trying again.',dynamic:'paymentPending',primary:['Check payment status','@checkSubscriptionPayment'],secondary:['View membership','subscription'],nav:false},
 'payment-failure':{title:'Payment not completed',copy:'Your membership has not changed.',dynamic:'paymentFailure',primary:['Retry payment','@retrySubscriptionPayment'],secondary:['Return to membership','subscription'],nav:false},
 'payment-success':{title:'Payment complete',copy:'Your AgriConnect membership is active.',dynamic:'paymentSuccess',primary:['View membership','@paymentContinue'],nav:false}
};
export const account={
 account:{title:'Settings',copy:'',dynamic:'account',nav:true},
 preferences:{title:'Preferences',copy:'',dynamic:'preferences'},
 'trading-preferences':{title:'Preferences',copy:'',dynamic:'preferences'},
 'role-switch':{title:'Switch role',copy:'Your Buyer and Grower activity stays with this account.',dynamic:'roleSwitch',primary:['Switch role','@confirmRole'],secondary:['Cancel','@back']},
 profile:{title:'Profile',copy:'',dynamic:'profile',fields:[['fullName','Full name','text'],['mobile','Mobile number','tel'],['name','Business name','text'],['address','Address','text'],['pin','PIN code','text']],primary:['Save changes','@saveProfile'],secondary:['Cancel','@cancelProfile']},
 'verification-details':{title:'Profile',copy:'',dynamic:'verification'},
 notifications:{title:'Notifications',copy:'Stay up to date on bids, deals and your account.',dynamic:'notifications'},
 'app-preferences':{title:'Preferences',copy:'',dynamic:'preferences'},
 'notification-preferences':{title:'Preferences',copy:'',dynamic:'preferences'},
 'language-settings':{title:'Language',copy:'',dynamic:'language'},
 'privacy-security':{title:'Privacy & security',copy:'',dynamic:'privacySecurity'},
 'legal-information':{title:'Legal information',copy:'',dynamic:'legalInformation'},
 'contact-support':{title:'Contact support',copy:'',dynamic:'contactSupport'},
 about:{title:'About',copy:'',dynamic:'about'},
 help:{title:'Help & support',copy:'',dynamic:'help'}
};
