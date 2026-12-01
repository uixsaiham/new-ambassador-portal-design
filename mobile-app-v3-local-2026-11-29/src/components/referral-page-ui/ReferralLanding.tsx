import CaptureForm from "./CaptureForm";
import Icon from "./ReferralIcon";
import s from "./referral.module.css";
export type ReferrerInfo={referral_code:string;referrer_name:string;counsellor_id?:string|null;counsellor_name?:string|null;valid:boolean};
export default function ReferralLanding({code,referrer,status,portalUrl=""}:{code:string;referrer:ReferrerInfo|null;status:"ready"|"invalid"|"unavailable";portalUrl?:string}){
 const name=referrer?.referrer_name;
 const initials=(name||"Your friend").split(/\s+/).map(word=>word[0]).slice(0,2).join("");
 return <div className={s.page}>
  <a href="#referral-form" className={s.skip}>Skip to enquiry form</a>
  <main className={s.main}>
   <section className={s.intro} aria-labelledby="invitation-title">
    <a href={`${portalUrl}/`} aria-label="BHE Uni home" className={s.logo}><img src="/logo.png" alt="BHE Uni" width="126" height="50"/></a>
    <h1 id="invitation-title">Your future.<br/>A little <em>closer.</em></h1>
    <p className={s.lead}><span>Answer a few quick questions and our admissions advisor will call</span>{" "}<span>you with everything you need to know. Takes under a minute.</span></p>
    <div className={s.invitation}><span className={s.avatar}>{initials}</span><div><small>YOUR PERSONAL INVITATION</small><p>{name?<><strong>{name}</strong> invited you to BHE Uni.</>:<>A friend invited you to explore BHE Uni.</>}</p></div><span className={s.inviteIcon}><Icon name="link" size={18}/></span></div>
    <div className={s.path}><h2>A little guidance goes a long way.</h2>{[{icon:"chat" as const,title:"Tell us a little about you",body:"Your name, contact details and what interests you."},{icon:"cap" as const,title:"Get a call from your advisor",body:"Ask your questions about studying abroad."},{icon:"check" as const,title:"Take your next step with confidence",body:"Understand your options before you decide."}].map(item=><div className={s.pathItem} key={item.title}><span><Icon name={item.icon}/></span><div><h3>{item.title}</h3><p>{item.body}</p></div></div>)}</div>
    <div className={s.note}><span><Icon name="shield" size={22}/></span><p><strong>Your journey. Your choice.</strong>No commitment to apply. Just a helpful conversation about what comes next.</p></div>
   </section>
   <section className={s.formColumn} id="referral-form" aria-label="Share your details"><CaptureForm code={code} status={status} defaultCounsellorId={referrer?.counsellor_id||""} defaultCounsellorName={referrer?.counsellor_name||""} portalUrl={portalUrl}/></section>
  </main>
  <footer className={s.footer}><span>© {new Date().getFullYear()} BHE Uni. Good connections, brighter futures.</span><nav aria-label="Legal links"><a href={`${portalUrl}/privacy-policy`}>Privacy Policy</a><a href={`${portalUrl}/rewards-terms-and-conditions`}>Terms & conditions</a></nav></footer>
 </div>;
}
