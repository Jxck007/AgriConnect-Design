export const changes={
 introduction:{secondary:['Browse produce','marketplace']},
 mobile:{copy:'We’ll text a six-digit code to verify your mobile number.',primary:['Send code','otp'],secondary:null,fields:[['mobile','Mobile number','90000 00105','tel',11]]},
 otp:{title:'Enter verification code',copy:'Enter the six-digit code sent to your mobile number.',primary:['Verify code','business'],secondary:['Resend code','@resend'],fields:[['otp','Verification code','','numeric',6]]},
 business:{secondary:null,fields:[['name','Trading name','Konkan Orchard Trading','text',40],['address','Business address','12 Market Lane, Ratnagiri','text',55],['pin','PIN code','415612','numeric',6]]},
 pan:{copy:'We use your PAN to verify your trading account.',secondary:null,fields:[['pan','PAN','ABCDE0000A','text',10]]},
 aadhaar:{title:'Upload Aadhaar document',copy:'Choose a clear image or PDF. Make sure all details are readable.',secondary:['Choose document','@upload']},
 bank:{copy:'Add the bank account registered to your business.',secondary:null,fields:[['holder','Account holder','Konkan Orchard Trading','text',40],['account','Account number','000000000105','numeric',12],['ifsc','IFSC','AGRI0000105','text',11]]},
 review:{primary:['Submit for verification','pending']},
 pending:{copy:'We’re checking your business details and documents. You can check the status here.',primary:['Check status','@status'],secondary:null},
 correction:{title:'Replace your Aadhaar document',copy:'The image was too faint to verify. Choose a clear copy with all details visible.',primary:['Replace document','aadhaar']},
 approved:{copy:'Your account has been verified. You can now start trading.',primary:['Open marketplace','marketplace'],secondary:null}
};
export const service={deliveryMs:850,notificationMs:7000,resendMs:30000,otpLifetimeMs:120000,uploadMs:1700,reviewMs:3800};
export const marketControls={
  tomato:'1675660942:516',role:'1675660942:486',
  search:'1675660942:493',filter:'1675660942:497',
  categories:{all:'1675660942:501',fruits:'1675660942:503',vegetables:'1675660942:505'},
  tabs:{Home:'1675660942:524',Market:'1675660942:528',Deals:'1675660942:532',Account:'1675660942:536'}
};
