"use client";
import { useState } from "react";
import AppIcon from "../../../components/AppIcon";
import { events, isNewsItem, matchesEventFilter, type EventFilter } from "../event-data";
import { useFlowData } from "../flow-runtime";
export default function EventsAndNews(){
 const {data,setValue}=useFlowData();
 const [filter,setFilter]=useState<EventFilter>("All");
 const visible=events.filter(item=>matchesEventFilter(item,filter));
 return <div className="events-news-page" data-name="Events & News" data-node-id="179:421">
  <header className="events-news-header"><h1>Events &amp; News</h1><button type="button" data-node-id="179:443" data-flow-action="search" aria-label="Search events and news"><AppIcon name="magnifying-glass"/></button></header>
  <nav className="events-news-filters" aria-label="Events and news filters">{(["All","Upcoming","Expo","Events"] as EventFilter[]).map(value=><button key={value} type="button" aria-pressed={filter===value} onClick={()=>setFilter(value)}>{value}</button>)}</nav>
  <div className="opportunity-list"><p>{visible.length} updates · Events, stories and news from BHE UNI</p>{visible.map(item=><article className="opportunity-list-card" data-event-card={item.id} key={item.id}>
   <img className="event-list-image" src={item.image} alt={item.title} loading="lazy" decoding="async"/>
   <span className="opportunity-eyebrow">{isNewsItem(item)?"NEWS":"PAST EVENT"} · BHE UNI</span><h2>{item.title}</h2><p>{item.date}{!isNewsItem(item)&&` · ${item.time}`}</p><p>{item.venue}</p>
   {!isNewsItem(item)&&<div className="opportunity-list-reward"><strong>Ambassador reward proposal · ৳100 / attendee</strong><span>Target 30–40 verified students · Subject to approval</span></div>}
   <button type="button" className="event-details-button" data-ui-button="primary" data-flow-action="go:CampaignDetail" onClick={()=>{setValue("contentKind",isNewsItem(item)?"news":"event");setValue("eventId",item.id);setValue("messageLanguage",data.language==="bn"?"bn":"en");setValue("message_en","");setValue("message_bn","");setValue("campaignLinkCopied","");}}>View {isNewsItem(item)?"news":"event"} details <AppIcon name="arrow-right"/></button>
  </article>)}{visible.length===0&&<section className="events-news-empty" role="status"><AppIcon name="calendar"/><h2>{filter==="Upcoming"?"No upcoming events yet":"No updates in this category"}</h2><p>Check back for new BHE UNI events, or explore our past events and news.</p><button type="button" data-ui-button="secondary" onClick={()=>setFilter("All")}>View all updates</button></section>}</div>
 </div>;
}
