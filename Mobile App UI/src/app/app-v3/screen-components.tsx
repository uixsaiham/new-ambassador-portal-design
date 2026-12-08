"use client";
import dynamic from "next/dynamic";
import MobileHome from "@/components/landing/mobile-preview/Home";
import MobileReferrals from "@/components/landing/mobile-preview/Referrals";
import { NewReferralRows } from "./live-data";
import { translate } from "./demo-i18n";
import { allReferrals, balances } from "./demo-model";
import MobileWallet from "@/components/landing/mobile-preview/Wallet";
import { useFlowData } from "./flow-runtime";
import { formatPhoneText } from "./phone-format";
import type { ComponentType } from "react";
function HomeScreen(){const{data}=useFlowData();const records=allReferrals(data).map(record=>record.id===data.selectedReferral?{...record,stage:data.selectedStage||record.stage,needs:data.selectedNeeds??record.needs}:record);return <MobileHome name={data.profileName} {...balances(data)} records={records} t={text=>translate(text,data.language)}/>;}
function WalletScreen(){const{data}=useFlowData();return <MobileWallet {...balances(data)} t={text=>translate(formatPhoneText(text.replace("01712-•••678",data.bkashNumber||"01712-•••678")),data.language)}/>;}
function ReferralsScreen(){const{data}=useFlowData();return <MobileReferrals pending={balances(data).pending} records={allReferrals(data)} t={text=>translate(text,data.language)} additionalReferrals={<NewReferralRows/>}/>;}
export const screenComponents:Record<string,ComponentType>={
  Splash:dynamic(()=>import("./screens/Splash")),
  OnboardingLink:dynamic(()=>import("./screens/OnboardingLink")),
  OnboardingRewards:dynamic(()=>import("./screens/OnboardingRewards")),
  JoinMobile:dynamic(()=>import("./screens/JoinMobile")),
  JoinCode:dynamic(()=>import("./screens/JoinCode")),
  JoinProfile:dynamic(()=>import("./screens/JoinProfile")),
  FaceUnlock:dynamic(()=>import("./screens/FaceUnlock")),
  SignIn:dynamic(()=>import("./screens/SignIn")),
  Home:HomeScreen,
  Campaigns:dynamic(()=>import("./screens/Campaigns")),
  CampaignDetail:dynamic(()=>import("./screens/CampaignDetail")),
  ShareSheet:dynamic(()=>import("./screens/ShareSheet")),
  Referrals:ReferralsScreen,
  AddReferral:dynamic(()=>import("./screens/AddReferral")),
  ReferralDetail:dynamic(()=>import("./screens/ReferralDetail")),
  ReferralDocuments:dynamic(()=>import("./screens/ReferralDocuments")),
  ReferralTestType:dynamic(()=>import("./screens/ReferralTestType")),
  ReferralNoTest:dynamic(()=>import("./screens/ReferralNoTest")),
  Wallet:WalletScreen,
  RequestPayout:dynamic(()=>import("./screens/RequestPayout")),
  PayoutAccount:dynamic(()=>import("./screens/PayoutAccount")),
  ReviewPayout:dynamic(()=>import("./screens/ReviewPayout")),
  PayoutReview:dynamic(()=>import("./screens/PayoutReview")),
  PayoutPaid:dynamic(()=>import("./screens/PayoutPaid")),
  PayoutDeclined:dynamic(()=>import("./screens/PayoutDeclined")),
  Notifications:dynamic(()=>import("./screens/Notifications")),
  Profile:dynamic(()=>import("./screens/Profile")),
  VerificationChecklist:dynamic(()=>import("./screens/VerificationChecklist")),
  VerificationReview:dynamic(()=>import("./screens/VerificationReview")),
  VerificationApproved:dynamic(()=>import("./screens/VerificationApproved")),
  VerificationRejected:dynamic(()=>import("./screens/VerificationRejected")),
};
