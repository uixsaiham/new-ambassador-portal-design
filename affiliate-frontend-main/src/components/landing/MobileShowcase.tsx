"use client";
import { useEffect, useRef, useState } from "react";
import AppIcon from "@/components/AppIcon";
import Image from "next/image";
import s from "./mobile-showcase.module.css";

const views = [
  {name:"Home",icon:"mobile-screen",title:"Your next move, always with you.",text:"See your balance, share your referral link or QR code, and spot friends who need a little nudge.",short:"Your day, at a glance",},
  {name:"Referrals",icon:"user-group",title:"Keep every friend moving forward.",text:"Track applications by stage, see missing documents, and find the referrals that need your attention.",short:"Every referral, in your pocket",},
  {name:"Wallet",icon:"wallet",title:"Every reward. Right at your fingertips.",text:"Follow your earnings, check payout activity, and request your money to bKash or your bank.",short:"Rewards that go with you",},
];

export default function MobileShowcase(){
 const [active,setActive]=useState(0);const screen=views[active];
 const storyRef=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const root=storyRef.current;
  if(!root)return;
  const panel=root.querySelector<HTMLElement>("[data-mobile-panel]")!;
  const phone=root.querySelector<HTMLElement>("[data-mobile-phone]")!;
  const copy=root.querySelector<HTMLElement>("[data-mobile-copy]")!;
  const media=window.matchMedia("(min-width:901px) and (min-height:740px) and (prefers-reduced-motion:no-preference)");
  let frame=0,centerOffset=0,listening=false;
  const clamp=(n:number)=>Math.max(0,Math.min(1,n));
  const paint=()=>{
   frame=0;
   if(!media.matches)return;
   const progress=clamp(-root.getBoundingClientRect().top/Math.max(1,root.offsetHeight-window.innerHeight));
   const reveal=clamp((progress-.08)/.28);
   const eased=reveal*reveal*(3-2*reveal);
   phone.style.transform=`translate3d(${centerOffset*(1-eased)}px,0,0) scale(${Math.min(1,(window.innerHeight-200)/640)*(1+.04*(1-eased))})`;
   copy.style.opacity=String(eased);
   copy.style.transform=`translate3d(${-30*(1-eased)}px,0,0)`;
   copy.inert=reveal<.1;
   copy.style.visibility=reveal===0?"hidden":"visible";
   const index=progress<.52?0:progress<.77?1:2;
   setActive(previous=>{
    if(previous===index)return previous;
    return index;
   });
  };
  const schedule=()=>{if(media.matches&&!frame)frame=requestAnimationFrame(paint);};
  const setup=()=>{
   root.dataset.mobileStory=String(media.matches);
   phone.style.removeProperty("transform");
   if(media.matches){
    const bounds=panel.getBoundingClientRect(),device=phone.getBoundingClientRect();
    centerOffset=bounds.left+bounds.width/2-device.left-device.width/2;
    schedule();
   }else{
    copy.style.removeProperty("opacity");copy.style.removeProperty("transform");copy.style.removeProperty("visibility");copy.inert=false;
   }
  };
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){
    if(!listening){window.addEventListener("scroll",schedule,{passive:true});listening=true;}
    schedule();
   }else{window.removeEventListener("scroll",schedule);listening=false;}
  },{rootMargin:"100% 0px"});
  setup();observer.observe(root);
  window.addEventListener("resize",setup);media.addEventListener("change",setup);
  return()=>{cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener("scroll",schedule);window.removeEventListener("resize",setup);media.removeEventListener("change",setup);};
 },[]);
 function select(index:number){
  const root=storyRef.current;
  if(root?.dataset.mobileStory==="true"){
   const progress=[.4,.64,.89][index];
   window.scrollTo({top:window.scrollY+root.getBoundingClientRect().top+progress*(root.offsetHeight-window.innerHeight),behavior:"smooth"});
  }
  setActive(index);
 }
 return <div ref={storyRef} className={s.story} id="mobile-showcase">
 <div className={s.showcase} data-mobile-panel>
  <div className={s.copy} data-mobile-copy><h3>Your ambassador life.<br /><em>In your pocket.</em></h3><p>Big plans don’t wait until you’re at your desk. Take your connections, progress and rewards with you in the BHE Uni Ambassador app.</p>
   <div className={s.featureList} role="group" aria-label="Explore mobile app features">{views.map((view,index)=><button type="button" key={view.name} className={`${s.feature} ${active===index?s.active:""}`} aria-pressed={active===index} aria-controls="mobile-design-preview" onClick={()=>select(index)}><span className={s.featureIcon}><AppIcon name={view.icon}/></span><span><strong>{view.title}</strong><span>{view.text}</span></span><AppIcon name="arrow-right"/></button>)}</div>
   <div className={s.storeLinks}>
    <a href="https://apps.apple.com/gb/app/bhe-uni-ambassador/id6827007812" target="_blank" rel="noopener noreferrer" aria-label="Download BHE Uni Ambassador on the App Store" data-button-motion="badge"><Image src="/app/app-store-badge.svg" alt="Download on the App Store" width={132} height={44} unoptimized className={s.appleBadge}/></a>
    <a href="https://play.google.com/store/apps/details?id=com.bheuni.ambassadorapp" target="_blank" rel="noopener noreferrer" aria-label="Get BHE Uni Ambassador on Google Play" data-button-motion="badge" className={s.googleStoreLink}><Image src="/app/google-play-badge.png" alt="Get it on Google Play" width={646} height={250} unoptimized className={s.googleBadge}/></a>
   </div>
  </div>
  <div className={s.phoneScene} data-mobile-phone><div className={s.orbit} aria-hidden="true"/><div className={s.phone} id="mobile-design-preview" aria-label={`${views[active].name} mobile app design preview with sample data`}>
    <div className={s.deviceScreen}>
      <iframe inert tabIndex={-1} key={screen.name} src={`/mobile-home-preview?screen=${screen.name}`} title={`Latest BHE Uni ${screen.name} mobile screen with sample data`} className={s.currentMobileFrame} />
    </div>
   </div>
  </div>
 </div>
 </div>;
}
