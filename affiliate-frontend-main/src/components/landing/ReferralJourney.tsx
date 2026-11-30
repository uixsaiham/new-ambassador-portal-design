"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import AppIcon from "@/components/AppIcon";
import s from "./referral-refresh.module.css";
import motion from "./journey-story.module.css";
const steps = [
  {title:"Make the introduction",icon:"share-nodes",text:"Share your personal referral link or QR code with a friend who is thinking about studying abroad.",label:"Your personal link",value:"ambassadorbd.bheuni.io/r/YOUR-CODE",benefit:"A simple share. A new possibility."},
  {title:"We take it from here",icon:"user-group",text:"Our counsellors contact your friend, understand their plans and verify their interest. Follow every step in your portal.",label:"When your lead is verified",value:"+ ৳300",benefit:"Your friend gets guidance. You get rewarded."},
  {title:"Celebrate their next chapter",icon:"graduation-cap",text:"When your friend successfully enrols at a BHE Uni partner university, your enrolment reward unlocks.",label:"Successful enrolment reward",value:"+ ৳25,000",benefit:"A big moment for them. A thank-you for you."},
];
export default function ReferralJourney() {
 const [active,setActive]=useState(0);
 const rootRef=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const root=rootRef.current;if(!root)return;
  const media=window.matchMedia("(min-width:901px) and (min-height:800px) and (prefers-reduced-motion:no-preference)");
  let frame=0,listening=false;
  const paint=()=>{
   frame=0;if(!media.matches)return;
   const progress=Math.max(0,Math.min(1,-root.getBoundingClientRect().top/Math.max(1,root.offsetHeight-window.innerHeight)));
   root.style.setProperty("--journey-progress",String(progress));
   setActive(progress<.32?0:progress<.67?1:2);
  };
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(paint);};
  const setup=()=>{root.dataset.journeyStory=String(media.matches);if(media.matches)schedule();};
  const observer=new IntersectionObserver(entries=>{
   root.dataset.journeyVisible=String(entries.some(entry=>entry.isIntersecting));
   if(entries.some(entry=>entry.isIntersecting)){
    if(!listening){window.addEventListener("scroll",schedule,{passive:true});listening=true;}schedule();
   }else{window.removeEventListener("scroll",schedule);listening=false;}
  },{rootMargin:"30% 0px"});
  setup();observer.observe(root);window.addEventListener("resize",setup);media.addEventListener("change",setup);
  return()=>{cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener("scroll",schedule);window.removeEventListener("resize",setup);media.removeEventListener("change",setup);};
 },[]);
 useEffect(()=>{
  const root=rootRef.current;
  const content=root?.querySelector<HTMLElement>("[data-journey-content]");
  if(!root||!content)return;
  const preference=window.matchMedia("(prefers-reduced-motion:reduce)");
  let entered=false;
  const reveal=()=>{
   if(entered)return;
   entered=true;
   root.dataset.journeyEntrance="visible";
   observer.disconnect();
  };
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting))reveal();
  },{threshold:0,rootMargin:"0px 0px 120px 0px"});
  const setup=()=>{
   if(preference.matches||root.getBoundingClientRect().top<0||entered){
    root.dataset.journeyEntrance="complete";entered=true;observer.disconnect();
   }else{root.dataset.journeyEntrance="pending";observer.observe(root);}
  };
  setup();preference.addEventListener("change",setup);
  root.addEventListener("focusin",reveal);
  return()=>{observer.disconnect();preference.removeEventListener("change",setup);root.removeEventListener("focusin",reveal);delete root.dataset.journeyEntrance;};
 },[]);
 function select(index:number){
  const root=rootRef.current;
  if(root?.dataset.journeyStory==="true")window.scrollTo({top:window.scrollY+root.getBoundingClientRect().top+[.08,.48,.86][index]*(root.offsetHeight-window.innerHeight),behavior:"smooth"});
  setActive(index);
 }
 return <div ref={rootRef} className={motion.story} data-journey-entrance data-stage={active}>
 <div className={`${s.journey} ${motion.content}`} data-journey-content>
   <div className={s.heading}><h2 className={s.journeyTitle}>Good for your friend. <em>Rewarding for you.</em></h2><p>They get support for their university journey. You get a thank-you for opening the door.</p></div>
   <div className={s.journeyGrid}><div className={`${s.stepList} ${motion.steps}`} role="group" aria-label="How referrals work">{steps.map((step,index)=><button key={step.title} type="button" id={`journey-tab-${index}`} aria-pressed={index===active} aria-controls="journey-panel" className={`${s.step} ${index===active?s.activeStep:""}`} onClick={()=>select(index)}><span className={s.stepNumber}>0{index+1}</span><span><strong>{step.title}</strong><span>{step.text}</span></span><AppIcon name="arrow-right" /></button>)}</div>
     <div className={`${s.journeyVisual} ${motion.visual}`} role="region" id="journey-panel" aria-labelledby={`journey-tab-${active}`}><span className={s.demoLabel}>HOW YOUR REFERRAL JOURNEY WORKS</span><div key={`connection-${active}`} className={`${s.connection} ${motion.connection}`}><span>YOU</span><i /><span className={s.connectionIcon}><AppIcon name={steps[active].icon}/></span><i /><span>FRIEND</span></div><div className={`${s.journeyResult} ${motion.result}`} key={active}><small>{steps[active].label}</small><strong>{steps[active].value}</strong><p>{steps[active].benefit}</p></div><div className={s.journeyProgress} aria-hidden="true">{steps.map((_,i)=><span key={i} className={i<=active?s.filled:""}/>)}</div><Link className={s.textLink} data-button-motion="cta" href="/signup">Get your own referral link <AppIcon name="arrow-right"/></Link></div>
   </div>
 </div>
 </div>;
}
