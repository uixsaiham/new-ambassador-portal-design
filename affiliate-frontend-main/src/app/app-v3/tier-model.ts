import { allReferrals, type DemoData } from "./demo-model";
import { getTierProgress } from "@/lib/tier";

// Portal referral thresholds with the approved mobile tier achievement rewards.
export const mobileTiers = [
 {tier:"standard", name:"Standard", leads_required:0, bonus_amount:0},
 {tier:"bronze", name:"Bronze", leads_required:10, bonus_amount:2500},
 {tier:"silver", name:"Silver", leads_required:25, bonus_amount:5000},
 {tier:"gold", name:"Gold", leads_required:50, bonus_amount:10000},
 {tier:"platinum", name:"Platinum", leads_required:100, bonus_amount:25000},
];
export function mobileTierProgress(data:DemoData) {
 const qualified=allReferrals(data).filter(record=>["Potential","Applied","Offer","Enrolled"].includes(record.stage)).length;
 const index=mobileTiers.reduce((current,tier,index)=>qualified>=tier.leads_required?index:current,0);
 const current=mobileTiers[index];
 const next=mobileTiers[index+1];
 const remaining=next?Math.max(0,next.leads_required-qualified):0;
 const progress=getTierProgress(current.tier,remaining,mobileTiers);
 return {qualified,index,current,next,remaining,percent:progress.percent};
}
