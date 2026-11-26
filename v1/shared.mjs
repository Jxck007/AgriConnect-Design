export const trade={
 'acceptance':{title:'Confirm acceptance',copy:'Acceptance closes the deal and reduces available inventory.',dynamic:'acceptance',primary:['Accept terms','@accept'],secondary:['Decline offer','@decline']},
 'deal-accepted':{title:'Deal accepted',copy:'Your agreed terms are saved in Trade history.',dynamic:'accepted',primary:['View contact status','contact-pending'],secondary:['Trade history','history']},
 'contact-pending':{title:'Contact unlock pending',copy:'The deal confirmation is ready. Contacts become available after confirmation.',dynamic:'contactStatus',primary:['Check contact status','@unlock']},
 'contacts':{title:'Contacts unlocked',copy:'Arrange collection, quality checks and payment directly.',dynamic:'contacts',primary:['View trade history','history']},
 history:{title:'Trading history',copy:'',dynamic:'history'},
 'deal-history':{title:'Deal record',copy:'Agreed terms and connection details.',dynamic:'dealHistory'}
};
export const monetization={
 subscription:{title:'Subscription',copy:'Monthly and annual membership is shared across Buyer and Grower modes.',dynamic:'subscription',nav:false}
};
export const account={
 account:{title:'Settings',copy:'',dynamic:'account',nav:true},
 'trading-preferences':{title:'Trading preferences',copy:'',dynamic:'tradingPreferences'},
 'role-switch':{title:'Switch role',copy:'Your Buyer and Grower activity stays with this account.',dynamic:'roleSwitch',primary:['Switch role','@confirmRole'],secondary:['Cancel','@back']},
 profile:{title:'Profile',copy:'',dynamic:'profile',fields:[['fullName','Full name','text'],['mobile','Mobile number','tel'],['name','Business name','text'],['address','Address','text'],['pin','PIN code','text']],primary:['Save changes','@saveProfile'],secondary:['Cancel','@cancelProfile']},
 'verification-details':{title:'Verification',copy:'',dynamic:'verification'},
 notifications:{title:'Notifications',copy:'Stay up to date on bids, deals and your account.',dynamic:'notifications'},
 'app-preferences':{title:'App preferences',copy:'',dynamic:'appPreferences'},
 'notification-preferences':{title:'Notification preferences',copy:'',dynamic:'notificationPreferences'},
 'language-settings':{title:'Language',copy:'',dynamic:'language'},
 'privacy-security':{title:'Privacy & security',copy:'',dynamic:'privacySecurity'},
 'legal-information':{title:'Legal information',copy:'',dynamic:'legalInformation'},
 'contact-support':{title:'Contact support',copy:'',dynamic:'contactSupport'},
 about:{title:'About',copy:'',dynamic:'about'},
 help:{title:'Help & support',copy:'',dynamic:'help'}
};
