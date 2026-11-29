export const buttonRoutes:Record<string,Record<string,string>>={
 Wallet:{Withdraw:"RequestPayout"},
 OnboardingLink:{Next:"OnboardingRewards","I already have an account":"SignIn"},
 OnboardingRewards:{"Get started — it’s free":"JoinMobile","I already have an account":"SignIn"},
 JoinMobile:{"Send code":"JoinCode"},JoinCode:{Verify:"JoinProfile"},JoinProfile:{"Create account":"FaceUnlock"},
 FaceUnlock:{"Use password instead":"SignIn"},SignIn:{"Sign in":"FaceUnlock","Use a one-time code instead":"JoinCode"},
 AddReferral:{Continue:"ReferralDocuments"},ReferralDocuments:{"Submit referral":"VerificationChecklist"},ReferralNoTest:{"Submit referral":"VerificationChecklist"},ReferralTestType:{"Submit referral":"VerificationChecklist"},
 CampaignDetail:{"Share campaign":"ShareSheet"},ReferralDetail:{"Remind on WhatsApp":"ShareSheet"},
 VerificationChecklist:{"Submit for verification":"VerificationReview"},VerificationReview:{"Back to referrals":"Referrals"},VerificationApproved:{"View wallet":"Wallet","Refer another friend":"AddReferral"},VerificationRejected:{"Fix and resubmit":"VerificationChecklist"},
 RequestPayout:{Continue:"ReviewPayout"},PayoutAccount:{"Save account":"RequestPayout"},ReviewPayout:{"Send request":"PayoutReview"},PayoutReview:{"Back to wallet":"Wallet","Cancel request":"Wallet"},PayoutPaid:{Done:"Wallet"},PayoutDeclined:{"Update bank account":"PayoutAccount","Send to bKash instead":"RequestPayout"},
 AdminVerification:{"Verify as potential · ৳300":"VerificationApproved","Not eligible":"VerificationRejected"},AdminPayouts:{"Approve ৳2,000":"AdminPayment",Decline:"PayoutDeclined"},AdminPayment:{"Mark as paid":"AdminPayment",Cancel:"AdminPayouts","Confirm payment sent":"PayoutPaid"},
};
export const groups=[
 {label:"01 · Access",screens:["Splash","OnboardingLink","OnboardingRewards","JoinMobile","JoinCode","JoinProfile","FaceUnlock","SignIn"]},
 {label:"02 · Discover & share",screens:["Home","Campaigns","CampaignDetail","ShareSheet"]},
 {label:"03 · Referrals",screens:["Referrals","AddReferral","ReferralDocuments","ReferralTestType","ReferralNoTest","ReferralDetail"]},
 {label:"03b · Lead verification",screens:["VerificationChecklist","VerificationUpload","VerificationReview","VerificationApproved","VerificationRejected"]},
 {label:"04 · Wallet & payouts",screens:["Wallet","RequestPayout","PayoutAccount","ReviewPayout","PayoutReview","PayoutPaid","PayoutDeclined"]},
 {label:"05 · Profile & notifications",screens:["Notifications","Profile"]},
 {label:"06 · Admin (desktop)",screens:["AdminVerification","AdminPayouts","AdminPayment"]},
];
export const tabs:Record<string,string>={Home:"Home",Referrals:"Referrals",Refer:"AddReferral",Wallet:"Wallet",Profile:"Profile"};
export const defaultBack:Record<string,string>={OnboardingLink:"Splash",OnboardingRewards:"OnboardingLink",JoinMobile:"OnboardingRewards",JoinCode:"JoinMobile",JoinProfile:"JoinCode",SignIn:"OnboardingLink",FaceUnlock:"SignIn",Campaigns:"Home",CampaignDetail:"Campaigns",ShareSheet:"CampaignDetail",Referrals:"Home",AddReferral:"Referrals",ReferralDocuments:"AddReferral",ReferralTestType:"ReferralDocuments",ReferralNoTest:"ReferralDocuments",ReferralDetail:"Referrals",Wallet:"Home",RequestPayout:"Wallet",PayoutAccount:"RequestPayout",ReviewPayout:"RequestPayout",PayoutReview:"Wallet",PayoutPaid:"Wallet",PayoutDeclined:"Wallet",Notifications:"Home",Profile:"Home",VerificationChecklist:"Referrals",VerificationUpload:"VerificationChecklist",VerificationReview:"Referrals",VerificationApproved:"Referrals",VerificationRejected:"Referrals",AdminVerification:"Referrals",AdminPayouts:"Wallet",AdminPayment:"AdminPayouts"};
export const extraEdges:Record<string,string[]>={Splash:["OnboardingLink"],FaceUnlock:["Home"],Home:["Campaigns","RequestPayout","Notifications","ReferralDetail","ShareSheet","Referrals","AddReferral","Wallet","Profile"],Campaigns:["CampaignDetail","ShareSheet"],Referrals:["AddReferral","ReferralDetail","VerificationChecklist"],ReferralDocuments:["ReferralTestType","ReferralNoTest"],ReferralTestType:["ReferralDocuments","ReferralNoTest"],ReferralNoTest:["ReferralDocuments"],Wallet:["RequestPayout","PayoutAccount","PayoutReview","PayoutPaid","PayoutDeclined"],RequestPayout:["PayoutAccount"],Profile:["JoinProfile","PayoutAccount","SignIn"],VerificationChecklist:["VerificationUpload"],VerificationUpload:["VerificationChecklist"],VerificationReview:["AdminVerification","VerificationApproved","VerificationRejected"],PayoutReview:["AdminPayouts","AdminPayment","PayoutPaid","PayoutDeclined"],Notifications:["PayoutPaid","ReferralDetail","CampaignDetail"]};
