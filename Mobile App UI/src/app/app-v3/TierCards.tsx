"use client";
import { useLayoutEffect, useRef } from "react";
import { tierStackOffsets } from "./tier-stack";
import AppIcon from "../../components/AppIcon";
import { useFlowData } from "./flow-runtime";
import { mobileTierProgress, mobileTiers } from "./tier-model";
import s from "./tier-cards.module.css";

export function ProfileTierName(){const {data}=useFlowData();return <>{mobileTierProgress(data).current.name}</>;}
export function ProfileTierProgress(){const {data}=useFlowData();const tier=mobileTierProgress(data);return <>{tier.next?`${tier.qualified} / ${tier.next.leads_required} to ${tier.next.name}`:"Highest tier reached"}</>;}
export default function TierCards(){
 const {data}=useFlowData();const tier=mobileTierProgress(data);
 const listRef=useRef<HTMLDivElement>(null);
 useLayoutEffect(()=>{
  const list=listRef.current;
  const canvas=list?.closest<HTMLElement>('[data-mobile-canvas]');
  const viewport=canvas?.parentElement;
  if(!list||!canvas||!viewport)return;
  const cards=Array.from(list.children) as HTMLElement[];
  const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
  const update=()=>{
   if(motion.matches){cards.forEach(card=>card.style.removeProperty("transform"));return;}
   const scale=canvas.getBoundingClientRect().width/canvas.offsetWidth;
   if(!Number.isFinite(scale)||scale<=0)return;
   const bounds=list.getBoundingClientRect();
   const pinTop=(viewport.getBoundingClientRect().top+118*scale)/scale;
   const offsets=tierStackOffsets(cards.map(card=>card.offsetTop),cards.map(card=>card.offsetHeight),bounds.top/scale,bounds.bottom/scale,pinTop);
   cards.forEach((card,index)=>{card.style.transform=`translateY(${offsets[index]}px)`;});
  };
  const observer=new ResizeObserver(update);
  observer.observe(list);observer.observe(viewport);cards.forEach(card=>observer.observe(card));
  viewport.addEventListener("scroll",update,{passive:true});
  window.addEventListener("resize",update);motion.addEventListener("change",update);update();
  return()=>{observer.disconnect();viewport.removeEventListener("scroll",update);window.removeEventListener("resize",update);motion.removeEventListener("change",update);cards.forEach(card=>card.style.removeProperty("transform"));};
 },[]);
 const tierIcons:Record<string,string>={bronze:"award",silver:"gem",gold:"crown",platinum:"trophy"};
 const money=(value:number)=>`BDT ${value.toLocaleString("en-US")}`;
 return <section className={s.section} aria-labelledby="mobile-tier-heading">
  <header className={s.heading}><div><h2 id="mobile-tier-heading">Tier rewards</h2></div><AppIcon name="medal"/></header>
  <p className={s.intro}>Reach a tier to earn a one-time cash reward.</p>
  <div ref={listRef} className={s.list} aria-label="All ambassador tiers">{mobileTiers.map((item,index)=>item.tier==="standard"?null:<article key={item.tier} className={s.tier} data-current={index===tier.index} data-tier={item.tier} aria-label={`${item.name} tier`}>
   <span className={s.tierIcon}><AppIcon name={tierIcons[item.tier]||"medal"} style={{fontSize:24,width:24,height:24}}/></span>
   <div className={s.content}>
    <div className={s.titleRow}><h3>{item.name}</h3><span className={s.state}>{index===tier.index?"Current":index<tier.index?"Achieved":"Locked"}</span></div>
    <p>{item.leads_required?`${item.leads_required} qualified referrals`:"Start your ambassador journey"}</p>
    <div className={s.reward}><span>Achievement reward</span><strong>{money(item.bonus_amount)}</strong></div>
    {index===tier.index+1&&<div className={s.progress}>
     <div className={s.track} role="progressbar" aria-label={`Progress to ${item.name}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={tier.percent} aria-valuetext={`${tier.qualified} of ${item.leads_required} qualified referrals`}><span style={{width:`${tier.percent}%`}}/></div>
     <span>{tier.qualified} of {item.leads_required} completed · {tier.remaining} more to {item.name}</span>
    </div>}
   </div>
  </article>)}</div>
 </section>;
}
