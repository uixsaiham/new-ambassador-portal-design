"use client";
import { useEffect, useRef, useState } from "react";
import { FlowCopyContent } from "../../../app/app-v3/flow-runtime";
import { seedReferrals, type ReferralRecord } from "../../../app/app-v3/demo-model";
import s from "./home-refresh.module.css";
// Mobile app design adapted from the supplied Figma file.
const imgWiFi = "/landing/mobile/767cf056-5bb6-488a-99e5-47812c6fb295.svg";
const imgImage = "/landing/mobile/06681839-4658-4ab9-8855-229b171866ff.png";
const imgNotifications = "/landing/mobile/bff4a770-99d7-4ef8-84b6-bcc4ba93e324.svg";
const imgIconArrowRight = "/landing/mobile/6dc62b04-d06c-4382-b828-13b128f95299.svg";
const imgEllipse = "/landing/mobile/712bf506-2860-4e51-ae12-3dc45242f3c6.svg";
const imgEllipse1 = "/landing/mobile/b5523302-d1ea-45b4-b6b2-d5eb3fe1892b.svg";
const imgIconWhatsapp = "/landing/mobile/c9df4287-e5aa-4fc0-9f51-5c706a3f2665.svg";
const imgIconChevronRight = "/landing/mobile/674d815d-de7b-4865-841f-41f4ae8cb2c9.svg";
const imgIconCopy = "/landing/mobile/a2798a2d-dd84-4671-bb77-45c4ccacbf6f.svg";
const imgIconQr = "/landing/mobile/142e965e-b85c-4f84-9d5f-2d22dd0c46fd.svg";
const imgIconShare = "/landing/mobile/6c68a374-a274-4437-96d5-c106b7857a3a.svg";
const imgEllipse2 = "/landing/mobile/02eb3d59-47f6-4acf-8875-32f324d4e210.svg";
const imgIconShare1 = "/landing/mobile/c7eba782-22ed-46cf-8f40-9109869d95c0.svg";
const imgIconHome = "/landing/mobile/889da443-dd77-4f4e-98f8-1080f9026345.svg";
const imgIconReferrals = "/landing/mobile/274771a3-95e9-4a99-a455-4861563017ec.svg";
const imgIconPlus = "/landing/mobile/cb7dc68e-0e6f-4493-87d3-e9392e31bdd0.svg";
const imgIconWallet = "/landing/mobile/3edcd4fe-dfc8-41bb-9cd7-ad9549cc4d8c.svg";
const imgIconProfile = "/landing/mobile/b324d050-5fa5-493f-bef0-8e68ad5389db.svg";
type StatusBarProps = {
    className?: string;
    theme?: "Light";
};
function StatusBar({ className, theme = "Light" }: StatusBarProps) {
    return (<div className={className || "content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative w-[402px]"} data-node-id="109:577">
      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px overflow-clip relative" data-node-id="109:578" data-name="Left">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0a0a0f] text-[17px] tracking-[-0.17px] whitespace-nowrap" data-node-id="109:579" data-ui-type="h3">
          9:41
        </p>
      </div>
      <div className="bg-black h-[37px] relative rounded-[18.5px] shrink-0 w-[125px]" data-node-id="109:580" data-name="Dynamic Island"/>
      <div className="content-stretch flex flex-[1_0_0] gap-[7px] items-center justify-center min-w-px overflow-clip relative" data-node-id="109:581" data-name="Right">
        <div className="content-stretch flex gap-[2px] items-end overflow-clip relative shrink-0" data-node-id="109:582" data-name="Cellular">
          <div className="bg-[#0a0a0f] h-[4px] relative rounded-[1px] shrink-0 w-[3px]" data-node-id="109:583" data-name="Rectangle"/>
          <div className="bg-[#0a0a0f] h-[6.5px] relative rounded-[1px] shrink-0 w-[3px]" data-node-id="109:584" data-name="Rectangle"/>
          <div className="bg-[#0a0a0f] h-[9px] relative rounded-[1px] shrink-0 w-[3px]" data-node-id="109:585" data-name="Rectangle"/>
          <div className="bg-[#0a0a0f] h-[11.5px] relative rounded-[1px] shrink-0 w-[3px]" data-node-id="109:586" data-name="Rectangle"/>
        </div>
        <div className="h-[12px] relative shrink-0 w-[16px]" data-node-id="109:587" data-name="Wi-Fi">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWiFi}/>
        </div>
        <div className="content-stretch flex gap-[1.5px] items-center overflow-clip relative shrink-0" data-node-id="109:591" data-name="Battery">
          <div className="border border-[rgba(10,10,15,0.38)] border-solid content-stretch flex h-[12.5px] items-start overflow-clip p-[2px] relative rounded-[4px] shrink-0 w-[25px]" data-node-id="109:592" data-name="Body">
            <div className="bg-[#0a0a0f] flex-[1_0_0] h-full min-w-px relative rounded-[2.2px]" data-node-id="109:593" data-name="Level"/>
          </div>
          <div className="bg-[rgba(10,10,15,0.4)] h-[4px] relative rounded-[1px] shrink-0 w-[1.5px]" data-node-id="109:594" data-name="Cap"/>
        </div>
      </div>
    </div>);
}
function HomeIcon({name,size=20}:{name:"arrow"|"bell"|"wallet"|"check"|"cap"|"link"|"copy"|"qr"|"share"|"document"|"chat"|"people"|"shield";size?:number}){
 const paths={arrow:<path d="M5 12h14m-6-7 7 7-7 7"/>,bell:<><path d="M5 9a7 7 0 0 1 14 0v5l2 3H3l2-3V9ZM9 21h6"/></>,wallet:<><rect x="3" y="5" width="18" height="15" rx="3"/><path d="M3 8h18m-5 5h5m-5 0v3h5M6 5V3h12"/></>,check:<path d="m5 12 4 4L19 6"/>,cap:<path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v6c4 3 8 3 12 0v-6M22 9v7"/>,link:<><path d="m9 15 6-6m-7 8-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m2 1 1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0"/></>,copy:<><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M5 16H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2"/></>,qr:<><path d="M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h3v3h3v3h-6v-6Zm6-3v3M12 3v3M12 12h3M3 12h3M12 18v3"/></>,share:<><circle cx="18" cy="5" r="3"/><circle cx="5" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8 11 7-4M8 13l7 4"/></>,document:<><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Zm0 0v6h6M8 13h8M8 17h5"/></>,chat:<path d="M21 11a8 8 0 0 1-8 8H7l-4 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4ZM7 8h10M7 12h6"/>,people:<><circle cx="9" cy="7" r="3"/><path d="M2 21v-3a7 7 0 0 1 14 0v3M16 4a3 3 0 0 1 0 6m3 5a5 5 0 0 1 3 5"/></>,shield:<><path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z"/><path d="m8 12 3 3 5-6"/></>};
 return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
export default function Home({ name = "Nusrat", available = 2100, pending = 25600, paid = 1500, records = seedReferrals, referralUrl = "", preview = true, t = (text: string) => text }: {
    name?: string; available?: number; pending?: number; paid?: number; records?: ReferralRecord[]; referralUrl?: string; preview?: boolean; t?: (text: string) => string;
} = {}) {
    const host=useRef<HTMLDivElement>(null);
    const [clock,setClock]=useState<Date|null>(null);
    const [origin,setOrigin]=useState("");
    useEffect(()=>{setClock(new Date());setOrigin(window.location.origin);},[]);
    const fullName=name.trim()||t("Ambassador");
    const total=records.length;
    const stages=["Enquired","Potential","Applied","Offer","Enrolled"];
    const stageCounts=stages.map(stage=>records.filter(record=>record.stage===stage).length);
    const attention=records.filter(record=>record.needs&&record.stage!=="Enrolled"&&!/advisor verification/i.test(record.needs));
    const next=attention[0];
    const recent=records.slice(0,3);
    const url=referralUrl||`${origin}/r/NUSR814`;
    const displayLink=url.replace(/^https?:\/\//,"");
    const hour=clock?Number(new Intl.DateTimeFormat("en-GB",{hour:"numeric",hourCycle:"h23",timeZone:"Asia/Dhaka"}).format(clock)):null;
    const greeting=hour===null?t("Welcome back"):t(hour<12?"Good morning":hour<18?"Good afternoon":"Good evening");
    const date=clock?new Intl.DateTimeFormat("en-GB",{weekday:"short",day:"numeric",month:"long",timeZone:"Asia/Dhaka"}).format(clock):"";
    useEffect(()=>{
      const elements=host.current?.querySelectorAll<HTMLElement>('[data-home-reveal]');if(!elements)return;
      if(!window.IntersectionObserver||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){elements.forEach(node=>node.dataset.inView="true");return;}
      const observer=new window.IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){(entry.target as HTMLElement).dataset.inView="true";observer.unobserve(entry.target);}}),{threshold:.12});
      elements.forEach(node=>observer.observe(node));return()=>observer.disconnect();
    },[]);
    return (<div ref={host} className={s.home} data-node-id="179:223" data-name="Home">
      <StatusBar className="content-stretch flex h-[54px] items-center pt-[2px] px-[16px] relative shrink-0 w-full"/>
      <header className={s.header} data-node-id="179:225" data-home-reveal>
        <div className={s.welcome}><span className={s.profileAvatar}>{fullName.split(/\s+/).map(part=>part[0]).slice(0,2).join("")}</span><div><p className={s.date}>{date||t("Your ambassador space")}</p><h1>{greeting}, <span>{fullName.split(" ")[0]}.</span></h1></div></div>
        <div className={s.headerActions}><button className={s.language} data-node-id="179:230" aria-label="Choose language">বাংলা</button><button className={s.notification} data-node-id="179:232" aria-label={t("Notifications")}><HomeIcon name="bell"/></button></div>
      </header>
      {preview&&<p className={s.preview}>{t("Preview account")}<span>·</span>{t("Your saved demo activity")}</p>}
      <section className={s.wallet} data-name="Balance" data-node-id="179:235" data-home-reveal aria-label={t("Your wallet")}>
        <div className={s.walletArt} aria-hidden="true"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="75"/><circle cx="100" cy="100" r="95"/><g><circle cx="100" cy="25" r="4"/><path d="M100 5a95 95 0 0 1 83 49"/></g></svg><span>৳</span></div>
        <div className={s.walletTop}><span><HomeIcon name="wallet" size={16}/>{t("YOUR REWARDS")}</span><span className={s.currency}>BDT</span></div>
        <p className={s.balanceLabel}>{t("Available to withdraw")}</p>
        <div className={s.balanceRow}><strong className={s.amount}><span data-ui-currency>৳</span>{available.toLocaleString("en-US")}</strong><button data-node-id="179:239" data-name="Withdraw" data-ui-button="primary" className={s.payout}>{t("Request payout")}<HomeIcon name="arrow" size={16}/></button></div>
        <div className={s.walletStats}><div><span className={s.reviewMark}/><span>{t("In review")}<strong><span data-ui-currency>৳</span>{pending.toLocaleString("en-US")}</strong></span></div><div><HomeIcon name="check" size={16}/><span>{t("Paid out")}<strong><span data-ui-currency>৳</span>{paid.toLocaleString("en-US")}</strong></span></div></div>
        <p className={s.walletNote}>{t("Rewards become available after approval.")}</p>
      </section>
      <section className={s.invitation} data-name="Your link" data-node-id="179:270" data-home-reveal>
        <div className={s.inviteHeading}><div><p className={s.eyebrow}>{t("GOOD CONNECTIONS START WITH YOU")}</p><h2>{t("One link. A new possibility.")}</h2></div><span className={s.inviteIllustration} aria-hidden="true"><i/><HomeIcon name="cap" size={24}/><i/></span></div>
        <p className={s.inviteCopy}>{t("Help a friend explore studying abroad. Your advisor takes it from there.")}</p>
        <div className={s.linkBox}><HomeIcon name="link" size={16}/><span title={url}>{displayLink}</span><span className={s.demoTag}>{t("Demo")}</span></div>
        <div className={s.linkActions}><button data-node-id="179:274" data-name="Link · copy" data-ui-button="secondary" data-copy-action="true"><FlowCopyContent kind="referral" label="Copy link"/></button><button data-node-id="179:276" data-name="Link · qr" aria-label={t("Show referral QR code")}><HomeIcon name="qr"/></button><button data-node-id="179:278" data-name="Link · share" aria-label={t("Share your referral link")}><HomeIcon name="share"/></button></div>
      </section>
      <section className={s.attention} data-name="Needs you" data-home-reveal>
        <div className={s.attentionHeader}><span className={s.attentionIcon}><HomeIcon name="document" size={18}/></span><span>{t("A little nudge goes a long way")}</span><b>{attention.length}</b></div>
        {next?<><h2>{next.name.split(" ")[0]} {t("needs a hand.")}</h2><p>{next.needs}. {t("Help your friend complete their next step.")}</p><div className={s.attentionActions}><button data-node-id="179:264" data-flow-action={`reminder:${next.name}`} className={s.remind}><HomeIcon name="chat" size={16}/>{t("Send a reminder")}</button><button data-node-id="179:267" data-flow-action={`referral:${next.id}`} className={s.open}>{t("View referral")}<HomeIcon name="arrow" size={16}/></button></div></>:<><h2>{t("You're all caught up.")}</h2><p>{t("No outstanding documents in your referral list.")}</p></>}
      </section>
      <section className={s.connections} data-name="Pipeline" data-home-reveal>
        <div className={s.sectionHeading}><div><p className={s.eyebrow}>{t("YOUR IMPACT")}</p><h2>{t("Connections that go places.")}</h2></div><button data-node-id="179:290" className={s.seeAll}>{t("See all")}<HomeIcon name="arrow" size={16}/></button></div>
        <div className={s.impactSummary}><strong>{total}</strong><span>{t("friends introduced")}<small>{stageCounts[4]} {t("enrolled")} · {stageCounts[1]+stageCounts[2]+stageCounts[3]} {t("moving forward")}</small></span><span className={s.impactIcon}><HomeIcon name="people" size={27}/></span></div>
        <figure className={s.stageChart} aria-label={t("Referral stages")}><div className={s.chartColumns}>{stages.map((stage,index)=><div key={stage}><strong>{stageCounts[index]}</strong><span className={s.barTrack}><i style={{height:`${stageCounts[index]?12+stageCounts[index]/Math.max(1,...stageCounts)*24:3}px`,background:index===4?"var(--ui-accent,#ea6d28)":`rgba(40,50,112,${.24+index*.18})`}}/></span><small>{t(stage)}</small></div>)}</div></figure>
        <div className={s.recent} data-name="Recent">{recent.map((record,index)=><button key={record.id} data-node-id={["179:325","179:337","179:349"][index]} data-flow-action={`referral:${record.id}`} data-name={`Row / ${record.name}`} className={s.referralRow}><span className={s.rowAvatar}>{record.name.split(/\s+/).map(word=>word[0]).slice(0,2).join("")}</span><span className={s.rowName}><strong>{record.name}</strong><small>{record.course}</small></span><span className={s.rowStage} data-stage={record.stage}>{t(record.stage)}</span><HomeIcon name="arrow" size={14}/></button>)}</div>
        {!total&&<p className={s.empty}>{t("Your first introduction could open a new door. Tap Refer to get started.")}</p>}
      </section>
      <section className={s.campaign} data-home-reveal><div className={s.sectionHeading}><h2>{t("Something worth sharing")}</h2><button data-node-id="179:374" className={s.seeAll}>{t("Events & News")}<HomeIcon name="arrow" size={16}/></button></div><div className={s.campaignCard}><button className={s.campaignOpen} data-node-id="179:375" data-name="Events and news preview"><span className={s.campaignLabel}>{t("BHE UNI EVENTS & NEWS")}<HomeIcon name="cap" size={20}/></span><strong>{t("Discover what’s happening.")}</strong><p>{t("Explore our education events, university updates and community stories.")}</p></button><div className={s.campaignFooter}><span>{t("Stay connected with BHE UNI")}</span><button data-node-id="179:384" aria-label={t("Share event or news")}><HomeIcon name="share" size={18}/></button></div></div></section>
      <p className={s.bottomNote}><HomeIcon name="shield" size={14}/>{t("Every introduction matters. Every reward is reviewed.")}</p>
      <div className="absolute bottom-0 h-[90px] left-0 right-0" data-node-id="200:7579" data-name="Tab Bar">
        <div className="absolute backdrop-blur-[12px] bg-[var(--surface\/glass,rgba(255,255,255,0.82))] border border-[rgba(255,255,255,0.55)] border-solid content-stretch drop-shadow-[0px_10px_15px_rgba(13,15,38,0.14)] flex items-start left-[20px] p-[6px] rounded-[34px] top-[4px]" data-node-id="I200:7579;194:8080" data-name="Glass Pill">
          <div className="bg-[#dbdded] content-stretch flex flex-col gap-[3px] h-[56px] items-center justify-center overflow-clip relative rounded-[28px] shrink-0 w-[69.6px]" data-node-id="I200:7579;194:8081" data-name="Tab/Home">
            <div className="relative shrink-0 size-[24px]" data-node-id="I200:7579;198:593" data-name="Icon/home">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconHome}/>
            </div>
            <p className="[word-break:break-word]  font-bold leading-[12px] relative shrink-0 text-[#283270] text-[11px] tracking-[0.1px] whitespace-nowrap" data-node-id="I200:7579;194:8083" data-ui-type="caption">{t("\n              Home\n            ")}</p>
          </div>
          <a className="content-stretch cursor-pointer flex flex-col gap-[3px] h-[56px] items-center justify-center overflow-clip relative rounded-[28px] shrink-0 w-[69.6px]" data-node-id="I200:7579;194:8084" data-name="Tab/Referrals">
            <div className="relative shrink-0 size-[24px]" data-node-id="I200:7579;198:595" data-name="Icon/referrals">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconReferrals}/>
            </div>
            <p className="[word-break:break-word]  font-medium leading-[12px] relative shrink-0 text-[#4a4d66] text-[11px] text-left whitespace-nowrap" data-node-id="I200:7579;194:8086" data-ui-type="caption">{t("\n              Referrals\n            ")}</p>
          </a>
          <div className="content-stretch flex flex-col gap-[8px] h-[56px] items-center justify-center relative shrink-0 w-[69.6px]" data-node-id="I200:7579;215:10126" data-name="Tab/Refer">
            <div className="-translate-x-1/2 absolute border-4 border-solid border-white content-stretch flex items-center justify-center left-1/2 overflow-clip rounded-[30px] shadow-[0px_8px_18px_0px_rgba(235,110,41,0.4)] size-[60px] top-[-34px]" data-node-id="I200:7579;215:10127" style={{ backgroundImage: "linear-gradient(135deg, rgb(250, 148, 77) 0%, rgb(227, 92, 26) 71.429%)" }} data-name="Refer button">
              <div className="relative shrink-0 size-[28px]" data-node-id="I200:7579;215:10128" data-name="Icon/plus">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPlus}/>
              </div>
            </div>
            <div className="relative shrink-0 size-[24px]" data-node-id="I200:7579;215:10129" data-name="Icon slot"/>
            <p className="[word-break:break-word]  font-bold leading-[12px] relative shrink-0 text-[#ea6d28] text-[11px] whitespace-nowrap" data-node-id="I200:7579;215:10130" data-ui-type="caption">{t("\n              Refer\n            ")}</p>
          </div>
          <a className="content-stretch cursor-pointer flex flex-col gap-[3px] h-[56px] items-center justify-center overflow-clip relative rounded-[28px] shrink-0 w-[69.6px]" data-node-id="I200:7579;194:8087" data-name="Tab/Wallet">
            <div className="relative shrink-0 size-[24px]" data-node-id="I200:7579;198:600" data-name="Icon/wallet">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconWallet}/>
            </div>
            <p className="[word-break:break-word]  font-medium leading-[12px] relative shrink-0 text-[#4a4d66] text-[11px] text-left whitespace-nowrap" data-node-id="I200:7579;194:8089" data-ui-type="caption">{t("\n              Wallet\n            ")}</p>
          </a>
          <a className="content-stretch cursor-pointer flex flex-col gap-[3px] h-[56px] items-center justify-center overflow-clip relative rounded-[28px] shrink-0 w-[69.6px]" data-node-id="I200:7579;194:8090" data-name="Tab/Profile">
            <div className="relative shrink-0 size-[24px]" data-node-id="I200:7579;198:604" data-name="Icon/profile">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconProfile}/>
            </div>
            <p className="[word-break:break-word]  font-medium leading-[12px] relative shrink-0 text-[#4a4d66] text-[11px] text-left whitespace-nowrap" data-node-id="I200:7579;194:8092" data-ui-type="caption">{t("\n              Profile\n            ")}</p>
          </a>
        </div>
      </div>
    </div>);
}
