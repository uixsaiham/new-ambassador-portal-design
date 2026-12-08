// Snapshot of all 18 records from https://bheuni.io/news-event (both pages), 2 December 2026.
// Public source metadata is separate from the proposed, private ambassador reward scheme.
import archive from "./event-archive.json";
export const events=archive;
export function selectedEvent(data:Record<string,string>){return events.find(event=>event.id===data.eventId)||events.find(event=>event.id==="expo-2026")||events[0];}
export function publicEventMessage(data:Record<string,string>,language:"en"|"bn"){const event=selectedEvent(data);return language==="bn"?event.shareBn:event.share;}
export function publicEventUrl(data:Record<string,string>){return selectedEvent(data).url;}

export function isNewsItem(item:{id:string}){return ["edtech-gateway-to-global-education","bhe-uni-makes-studying-at-canterbury-christ-church-university-easier-than-ever","celebrating-12-years-of-excellence-in-education","award-2023","grand-opening-of-our"].includes(item.id);}

export type EventFilter="All"|"Upcoming"|"Expo"|"Events";
export function matchesEventFilter(item:typeof events[number],filter:EventFilter,today=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Dhaka",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date())){
 if(filter==="All")return true;
 if(isNewsItem(item))return false;
 if(filter==="Upcoming")return item.sortDate>=today;
 const expo=/expo|fair/i.test(item.title);
 return filter==="Expo"?expo:!expo;
}
