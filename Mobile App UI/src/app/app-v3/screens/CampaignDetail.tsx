"use client";
import { selectedEvent, isNewsItem } from "../event-data";
import BackButton from "../BackButton";
import AppIcon from "../../../components/AppIcon";
import { useFlowData, defaultShareMessage, FlowCopyContent } from "../flow-runtime";

export default function CampaignDetail(){
 const {data}=useFlowData();
 const eventInfo=selectedEvent(data);
 const news=isNewsItem(eventInfo), event=!news;
 const title=eventInfo.title;

 const verified=24, target=30, stretch=40, rate=100;
 return <div className="opportunity-detail" data-name="Event and news details" data-node-id="179:653">
  <div className="opportunity-hero" data-name="Hero">
   <img src={eventInfo.image} alt="Students exploring study opportunities"/>
   <div className="opportunity-nav"><BackButton type="button" data-node-id="179:675" data-name="Back" aria-label="Back to events and news"/><button type="button" data-node-id="179:679" data-name="Share" aria-label="Share details"><AppIcon name="share-nodes"/></button></div>
   <span className="opportunity-badge">{event?"Past event":"News"}</span>
  </div>
  <div className="opportunity-body">

   <header><p className="opportunity-eyebrow">{event?"BHE UNI EVENTS":"BHE UNI NEWS"}</p><h1>{title}</h1><p>{eventInfo.summary}</p></header>
   <dl className="opportunity-facts">{(event?[["Date",eventInfo.date],["Time",eventInfo.time],["Venue",eventInfo.venue]]:[["Published",eventInfo.date],["Topic","BHE UNI news"],["By","BHE Uni"]]).map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
   <section className="opportunity-section"><h2>{event?"What students can expect":"What’s new"}</h2><ul>{eventInfo.benefits.map(text=><li key={text}><AppIcon name="circle-check"/>{text}</li>)}</ul></section>
   {event&&<section className="opportunity-section event-sessions"><h2>Event schedule</h2>{eventInfo.sessions.map(session=><div key={session.label}><h3>{session.label}</h3><p><AppIcon name="calendar"/> {session.date} · {session.time}</p><p><AppIcon name="location-dot"/> {session.venue}</p></div>)}{eventInfo.note&&<p>{eventInfo.note}</p>}{eventInfo.destinations.length>0&&<h2>Study destinations</h2>}<div className="event-destinations">{eventInfo.destinations.map(country=><span key={country}>{country}</span>)}</div><p className="event-contact">Questions? +88 0140 7093812 · ask@bheuni.io</p><a href={eventInfo.url} target="_blank" rel="noreferrer">Read the official event page <AppIcon name="arrow-up-right-from-square"/></a></section>}
   {event&&<section className="ambassador-reward" aria-label="Private ambassador rewards"><div className="opportunity-eyebrow">AMBASSADOR ONLY <span>Private</span></div><h2>Your event attendance rewards</h2><p>Proposed scheme: ৳100 per verified attendee after reaching 30 students. A 40-student target would earn ৳4,000, subject to approval.</p>
    <><div className="reward-total"><strong>৳{(verified*rate).toLocaleString("en-US")}</strong><span>Potential reward · target not reached</span></div><div className="reward-progress-label"><strong>{verified} / {target} verified attendees</strong><span>{target-verified} to target</span></div><progress value={verified} max={stretch} aria-label="Verified event attendees"/><div className="reward-milestones"><span>30 students<br/><b>৳3,000</b></span><span>40 students<br/><b>৳4,000</b></span></div><div className="reward-stats"><span><b>32</b>Registered</span><span><b>{verified}</b>Verified</span><span><b>8</b>Awaiting check-in</span></div></>
   </section>}
   {news&&<a className="opportunity-copy" href={eventInfo.url} target="_blank" rel="noreferrer">Read the official news page <AppIcon name="arrow-up-right-from-square"/></a>}
   <section className="opportunity-section"><div className="opportunity-eyebrow">STUDENT SHARE PREVIEW</div><h2>{event?"Share the event recap":"Share this news"}</h2><blockquote>{defaultShareMessage(data,"en")}</blockquote><button type="button" className="opportunity-copy copy-action" data-ui-button="secondary" data-node-id="179:765" data-flow-action="copy:message"><FlowCopyContent kind="message" label="Copy message"/></button></section>
  </div>
  <footer className="opportunity-cta" data-name="Sticky CTA"><span>{event?"Past event · Share information":"Help friends stay informed"}</span><button type="button" data-node-id="179:770" data-name="Button · Share details" data-ui-button="primary" data-flow-action="go:ShareSheet"><AppIcon name="share-nodes"/><span>Share {event?"event":"news"}</span></button></footer>
 </div>;
}
