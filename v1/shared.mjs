export const trade={
 'acceptance':{title:'Confirm acceptance',copy:'Acceptance closes the deal and reduces available inventory.',dynamic:'acceptance',primary:['Accept terms','@accept'],secondary:['Decline offer','@decline']},
 'deal-accepted':{title:'Deal accepted',copy:'Your agreed terms are saved in Trade history.',dynamic:'accepted',primary:['View contact status','contact-pending'],secondary:['Trade history','history']},
 'contact-pending':{title:'Contact unlock pending',copy:'The deal confirmation is ready. Contacts become available after confirmation.',dynamic:'contactStatus',primary:['Check contact status','@unlock']},
 'contacts':{title:'Contacts unlocked',copy:'Arrange collection, quality checks and payment directly.',dynamic:'contacts',primary:['View trade history','history']},
 history:{title:'Trade history',copy:'Find agreed terms, completed deals and previously unlocked contacts.',dynamic:'history',nav:true},
 'deal-history':{title:'Deal record',copy:'Agreed terms and connection details.',dynamic:'dealHistory'}
};
export const monetization={
 subscription:{title:'Subscription',copy:'Monthly and annual membership is shared across Buyer and Grower modes.',dynamic:'subscription',nav:false}
};
export const account={
 account:{title:'Your account',copy:'Manage your business profile and shared access.',items:[['Profile','Business and verification details','profile'],['Switch trading role','Choose Buyer or Grower mode','role-switch'],['Language','English, Tamil and Hindi','language-settings'],['Subscription','Membership and contact access','subscription'],['Help and support','Find answers about trading','help']],dynamic:'account',primary:['Sign out','@logout'],nav:true},
 'role-switch':{title:'Switch trading role',copy:'Your identity, subscription, contacts and trade history stay with this account.',dynamic:'roleSwitch'},
 profile:{title:'Business profile',copy:'Your registered business and verification details.',dynamic:'profile',items:[['Verification status','Review your account verification','@verification']]},
 notifications:{title:'Notifications',copy:'Stay up to date on bids, deals and your account.',dynamic:'notifications'},
 'language-settings':{title:'Language',copy:'Choose your preferred app language.',fields:[['language','Language','choice',['English','தமிழ்','हिन्दी']]],primary:['Save language','@saveLanguage']},
 help:{title:'Help and support',copy:'Find answers to common questions.',items:[['Bids and counter quotes','Understand offer eligibility and expiry','@helpBids'],['Contact access','Find out when contacts become available','@helpContacts'],['Membership','Manage monthly or annual subscription access','@helpSubscription']]}
};
