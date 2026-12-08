"use client";
import { useEffect, useRef, useState, type FormEvent, type CSSProperties } from "react";
import Icon from "./ReferralIcon";
import s from "./referral.module.css";
const API=process.env.NEXT_PUBLIC_API_URL||"http://127.0.0.1:8000";
const empty={lead_name:"",lead_email:"",lead_phone:"",course_interested:"",last_qualification:"",preferred_country:""};
function bangladeshPhone(value:string){const digits=value.replace(/[\s()-]/g,"").replace(/^\+/,"").replace(/^00880/,"880");const local=digits.startsWith("880")?digits.slice(3):digits.startsWith("0")?digits.slice(1):digits;return /^1[3-9]\d{8}$/.test(local)?`+880${local}`:"";}
type Props={code:string;status:"ready"|"invalid"|"unavailable";defaultCounsellorId?:string;defaultCounsellorName?:string;portalUrl?:string};
export default function CaptureForm({code,status,defaultCounsellorId="",defaultCounsellorName="",portalUrl=""}:Props){
 const [form,setForm]=useState(empty),[consent,setConsent]=useState(false),[busy,setBusy]=useState(false),[done,setDone]=useState(false),[error,setError]=useState("");
 const submitting=useRef(false),result=useRef<HTMLDivElement>(null);
 useEffect(()=>{if(done||error)result.current?.focus();},[done,error]);
 const set=(key:keyof typeof empty,value:string)=>{setForm(current=>({...current,[key]:value}));if(error)setError("");};
 const valid=!!form.lead_name.trim()&&/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.lead_email)&&!!bangladeshPhone(form.lead_phone)&&consent;
 async function submit(event:FormEvent){
  event.preventDefault();if(submitting.current)return;
  if(!valid){setError("Enter your name, a valid email and Bangladeshi mobile number, and confirm your consent.");return;}
  submitting.current=true;setBusy(true);setError("");
  try{
   const response=await fetch(`${API}/public/referral/${encodeURIComponent(code)}/capture`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...form,student_market:"bangladesh",lead_name:form.lead_name.trim(),lead_email:form.lead_email.trim(),lead_phone:bangladeshPhone(form.lead_phone),counsellor_id:defaultCounsellorId||null,counsellor_name:defaultCounsellorName||null,lead_consent:consent})});
   if(!response.ok){const body=await response.json().catch(()=>null);throw new Error(typeof body?.detail==="string"?body.detail:"We couldn't submit your details. Please try again.");}
   setDone(true);
  }catch(reason){setError(reason instanceof TypeError?"We couldn't connect. Check your connection and try again.":reason instanceof Error?reason.message:"Something went wrong. Please try again.");}
  finally{submitting.current=false;setBusy(false);}
 }
 if(status!=="ready")return <div className={s.stateCard} role="status"><span className={s.stateIcon}><Icon name="link" size={28}/></span><h2>{status==="invalid"?"Let's check that invitation.":"A little connection hiccup."}</h2><p>{status==="invalid"?"We couldn't find this referral link. Ask your friend to share their current BHE Uni invitation.":"We couldn't load this invitation right now. Your details haven't been submitted. Please try again."}</p>{status==="unavailable"&&<button className={s.submit} onClick={()=>window.location.reload()}>Try again</button>}<a className={s.secondary} href={`${portalUrl}/`}>Visit BHE Uni</a></div>;
 if(done)return <div className={`${s.stateCard} ${s.celebration}`} ref={result} tabIndex={-1} role="status"><div className={s.confetti} aria-hidden="true">{Array.from({length:24},(_,index)=><i key={index} style={{"--confetti-x":`${Math.round(Math.cos(index*2.39996)*(90+(index%5)*24))}px`,"--confetti-y":`${-45-(index%7)*17}px`,"--confetti-rest-y":`${28+(index%7)*28}px`,"--confetti-turn":`${(index%2?1:-1)*(180+index*27)}deg`,"--confetti-delay":`${(index%6)*45}ms`,"--confetti-color":["#EA6D28","#283270","#F7B68D","#8C96D0"][index%4]} as CSSProperties}/> )}</div><span className={`${s.stateIcon} ${s.successIcon}`}><Icon name="check" size={30}/></span><span className={s.eyebrow}>CALLBACK REQUEST RECEIVED</span><h2>You're all set,<br/>{form.lead_name.trim().split(/\s+/)[0]}.</h2><p>Thanks for getting in touch. Our admissions advisor will call you to answer your questions and help you explore your study options.</p><div className={s.nextStep}><Icon name="chat"/><span><strong>What happens next?</strong>Keep your phone handy. Your advisor will use the contact details you shared.</span></div><a href={`${portalUrl}/`} className={s.secondary}>Explore BHE Uni</a></div>;
 return <form onSubmit={submit} className={s.form} aria-label="University enquiry" aria-busy={busy}>
  <div className={s.formHeading}><span className={s.formIcon}><Icon name="cap" size={25}/></span><div><h2>Let's talk about your future.</h2><p>Leave your details. We’ll give you a call.</p></div></div>
  <fieldset disabled={busy} className={s.fieldset}>
   <label className={s.field} htmlFor="referral-name">Full name <span>*</span><input id="referral-name" name="name" autoComplete="name" required placeholder="Your full name" value={form.lead_name} onChange={e=>set("lead_name",e.target.value)}/></label>
   <div className={s.grid}><label className={s.field} htmlFor="referral-email">Email address <span>*</span><input id="referral-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" value={form.lead_email} onChange={e=>set("lead_email",e.target.value)}/></label><label className={s.field} htmlFor="referral-phone">Mobile / WhatsApp number <span>*</span><span className={s.phoneControl}><span className={s.phonePrefix}>+880</span><input id="referral-phone" name="tel" type="tel" inputMode="tel" autoComplete="tel-national" required placeholder="1712 345 678" value={form.lead_phone} onChange={e=>{const raw=e.target.value.replace(/[^\d+\s()-]/g,"");const digits=raw.replace(/\D/g,"");const local=digits.startsWith("00880")?digits.slice(5):digits.startsWith("880")?digits.slice(3):digits.startsWith("0")?digits.slice(1):digits;const number=local.slice(0,10);set("lead_phone",[number.slice(0,4),number.slice(4,7),number.slice(7,10)].filter(Boolean).join(" "));}}/></span></label></div>
  </fieldset>

  <fieldset disabled={busy} className={s.fieldset}><div className={s.grid}>
   <label className={s.field} htmlFor="referral-last_qualification">Last education qualification<select id="referral-last_qualification" value={form.last_qualification} onChange={e=>set("last_qualification",e.target.value)}><option value="">Select an option</option>{["SSC / O Level","HSC / A Level","Diploma","Bachelor's degree","Master's degree","Other"].map(option=><option key={option}>{option}</option>)}</select></label>
   <label className={s.field} htmlFor="referral-preferred_country">Interested country<input id="referral-preferred_country" value={form.preferred_country} onChange={e=>set("preferred_country",e.target.value)} maxLength={200} placeholder="e.g. UK, Canada, or not sure"/></label>
  </div></fieldset>
  <fieldset disabled={busy} className={s.fieldset}><legend>What would you like to study? <small className={s.optional}>(optional)</small></legend><label className={s.field} htmlFor="referral-course_interested"><span className={s.visuallyHidden}>Study interest</span><input id="referral-course_interested" value={form.course_interested} placeholder="e.g. Business, Computer Science, or not sure" maxLength={200} onChange={e=>set("course_interested",e.target.value)}/></label></fieldset>
  <label className={s.consent}><input type="checkbox" checked={consent} disabled={busy} required onChange={e=>setConsent(e.target.checked)}/><span>I agree to BHE Uni contacting me with study-abroad guidance and processing my details in line with the <a href={`${portalUrl}/privacy-policy`} target="_blank" rel="noreferrer">Privacy Policy</a>. <span className={s.required}>*</span></span></label>
  {error&&<div className={s.error} role="alert" ref={result} tabIndex={-1}>{error}</div>}
  <button type="submit" className={s.submit} disabled={!valid||busy}>{busy?"Sending your details…":"Submit my details"}{!busy&&<Icon name="arrow"/>}</button>
  <p className={s.secure}><Icon name="shield" size={16}/>Your details are shared securely with BHE Uni.</p>
 </form>;
}
