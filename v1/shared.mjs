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
 account:{title:'Account',copy:'Manage your profile, preferences and trading account.',dynamic:'account',nav:true},
 'role-switch':{title:'Switch role',copy:'Your Buyer and Grower activity stays with this account.',dynamic:'roleSwitch',primary:['Switch role','@confirmRole'],secondary:['Cancel','@back']},
 profile:{title:'Personal information',copy:'Update the business details you use to trade.',dynamic:'profile',fields:[['name','Trading name','text'],['address','Business address','text'],['pin','PIN code','text'],['mobile','Mobile number','tel']],primary:['Save changes','@saveProfile'],secondary:['Cancel','@cancelProfile']},
 'verification-details':{title:'Verification & bank details',copy:'Review the status of your submitted information.',dynamic:'verification'},
 notifications:{title:'Notifications',copy:'Stay up to date on bids, deals and your account.',dynamic:'notifications'},
 'notification-preferences':{title:'Notification preferences',copy:'Choose which account updates to see in this prototype.',dynamic:'notificationPreferences'},
 'language-settings':{title:'Language',copy:'Choose your preferred app language.',dynamic:'language'},
 'privacy-security':{title:'Privacy & security',copy:'Review the security options currently available for your account.',dynamic:'privacySecurity'},
 'legal-information':{title:'Privacy and terms',copy:'Approved policy content is not configured in this prototype.',dynamic:'legalInformation'},
 'contact-support':{title:'Contact support',copy:'Support contact details are not configured in this prototype.',dynamic:'contactSupport'},
 about:{title:'About AgriConnect',copy:'AgriConnect helps Buyers and Growers discover produce and manage trade conversations.',dynamic:'about'},
 help:{title:'Help & support',copy:'Find answers to common trading and account questions.',items:[['Bids and counter quotes','Understand offer eligibility and expiry','@helpBids'],['Contact access','Find out when contacts become available','@helpContacts'],['Membership','Manage monthly or annual contact access','@helpSubscription']]}
};
