import type { Metadata } from "next";
import ReferralLanding, { type ReferrerInfo } from "@/components/referral-page-ui/ReferralLanding";
const API_URL=process.env.NEXT_PUBLIC_API_URL||"http://127.0.0.1:8000";
const SITE_URL=process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000";
type Invitation={referrer:ReferrerInfo|null;status:"ready"|"invalid"|"unavailable"};
async function getInvitation(code:string):Promise<Invitation>{
 try{const response=await fetch(`${API_URL}/public/referral/${encodeURIComponent(code)}`,{cache:"no-store",signal:AbortSignal.timeout(6000)});
  if(response.status===404)return {referrer:null,status:"invalid"};
  if(!response.ok)return {referrer:null,status:"unavailable"};
  const referrer:ReferrerInfo=await response.json();return {referrer,status:referrer.valid?"ready":"invalid"};
 }catch{return {referrer:null,status:"unavailable"};}
}
export async function generateMetadata({params}:{params:Promise<{code:string}>}):Promise<Metadata>{
 const {code}=await params;const {referrer}=await getInvitation(code);
 const title=referrer?.referrer_name?`${referrer.referrer_name} invited you to explore studying abroad · BHE Uni`:"Your next chapter · BHE Uni";
 const description="Explore your overseas university options with a BHE Uni admissions advisor. A personal introduction, a helpful conversation, your next step.";
 const image=`${SITE_URL}/referral-og-banner.png`;
 return {title,description,openGraph:{title,description,url:`${SITE_URL}/r/${encodeURIComponent(code)}`,siteName:"BHE Uni",type:"website",images:[{url:image,width:1200,height:630,alt:"BHE Uni · Your next chapter"}]},twitter:{card:"summary_large_image",title,description,images:[image]}};
}
export default async function ReferralPage({params}:{params:Promise<{code:string}>}){
 const {code}=await params;const invitation=await getInvitation(code);
 return <ReferralLanding code={code} {...invitation} portalUrl={process.env.NEXT_PUBLIC_PORTAL_URL||""}/>;
}
