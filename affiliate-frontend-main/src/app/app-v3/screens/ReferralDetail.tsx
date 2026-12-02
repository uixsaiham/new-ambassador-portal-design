"use client";
import BackButton from "../BackButton";
import AppIcon from "../../../components/AppIcon";
import { useFlowData } from "../flow-runtime";
import { allReferrals } from "../demo-model";
const stages=["Enquired","Potential","Applied","Offer","Enrolled"];
export default function ReferralDetail(){
 const {data}=useFlowData();
 const record=allReferrals(data).find(record=>record.id===data.selectedReferral)||allReferrals(data)[0];
 const selected=data.selectedReferral===record.id;
 const name=record.name, firstName=name.split(/\s+/)[0];
 const stage=selected?(data.selectedStage||record.stage):record.stage;
 const needs=selected?(data.selectedNeeds??record.needs):record.needs;
 const step=Math.max(0,stages.indexOf(stage));
 let credited=false;try{credited=JSON.parse(data.creditedReferrals||"[]").includes(record.id);}catch{}
 const created=new Date(record.createdAt);
 const createdLabel=Number.isNaN(created.getTime())?"Date unavailable":new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"Asia/Dhaka"}).format(created);
 return <div className="referral-detail-page" data-node-id="182:860" data-name="Referral detail">
  <header className="referral-detail-header" data-name="Header"><BackButton type="button" data-node-id="182:880" data-name="Back" aria-label="Back to referrals"/><h1>Referral details</h1><button type="button" data-node-id="182:885" data-name="Call advisor" aria-label="Message the advisor"><AppIcon name="comment-dots"/></button></header>
  <div className="referral-detail-body">
   <section className="referral-identity" aria-label="Referred student"><div className="referral-identity-main"><span className="referral-detail-avatar">{name.split(/\s+/).map(part=>part[0]).slice(0,2).join("")}</span><div><h2>{name}</h2><p>{record.course}</p></div></div><div className="referral-identity-meta"><span className="referral-detail-status">{stage}</span><span><AppIcon name="calendar"/> Referred {createdLabel}</span></div></section>
   <section className="referral-detail-section" aria-labelledby="referral-progress-title"><h2 id="referral-progress-title">Application progress</h2><ol className="referral-stage-tracker">{stages.map((label,index)=><li key={label} className={index<step?"complete":index===step?"current":"upcoming"} aria-current={index===step?"step":undefined}><span className="referral-stage-dot">{index<step?<AppIcon name="check"/>:index===step?<span/>:null}</span><span>{label}</span></li>)}</ol></section>
   <section className={`referral-next-step ${needs?"needs-action":""}`} aria-label="Next step"><div className="referral-next-step-heading"><AppIcon name={needs?"circle-info":"circle-check"}/><span>{needs?"NEXT STEP":"UP TO DATE"}</span></div><h2>{needs||"No outstanding requests"}</h2><p>{needs==="Advisor verification"?"Your advisor will review the referral details and guide the next step.":needs?`Help ${firstName} complete the requested information so the advisor can continue the review.`:"Your advisor will update the referral when there is progress."}</p><div className="referral-detail-actions"><button type="button" data-ui-button="secondary" data-flow-action="go:ReferralDocuments"><AppIcon name="file-lines"/><span>Add supporting documents</span></button><button type="button" disabled={!needs} data-ui-button="primary" data-node-id="182:942" data-name="Button · Remind on WhatsApp"><AppIcon name="whatsapp"/><span>Remind on WhatsApp</span></button></div></section>
   <section className="referral-detail-section" aria-labelledby="referral-timeline-title"><h2 id="referral-timeline-title">Activity</h2><ol className="referral-activity"><li><span/><div><h3>{stage}</h3><p>{needs||"No outstanding requests"}</p><small>Current status</small></div></li><li><span/><div><h3>Referral created</h3><p>{createdLabel}</p></div></li></ol></section>
   <section className="referral-reward-card" aria-labelledby="referral-rewards-title"><div className="referral-rewards-heading"><h2 id="referral-rewards-title">Your rewards</h2><span>Ambassador only</span></div><div className="referral-reward-line"><div><h3>Verified referral</h3><p>{credited?"Credited to your wallet":"Pending verification"}</p></div><strong>৳300</strong></div><div className="referral-reward-line"><div><h3>Successful enrolment</h3><p>{stage==="Enrolled"?"Pending reward approval":"Available after enrolment approval"}</p></div><strong>৳25,000</strong></div><div className="referral-reward-earned"><span>Earned from this referral</span><strong>৳{credited?"300":"0"}</strong></div></section>
   <p className="referral-detail-privacy"><AppIcon name="lock"/><span>{firstName}’s contact details stay private to them and their advisor.</span></p>
  </div>
 </div>;
}
