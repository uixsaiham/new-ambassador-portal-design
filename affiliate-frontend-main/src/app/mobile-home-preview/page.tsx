"use client";

import { useEffect, useRef, useState } from "react";
import Referrals from "@/components/landing/mobile-preview/Referrals";
import Wallet from "@/components/landing/mobile-preview/Wallet";
import Home from "@/components/landing/mobile-home-current/Home";
import { formatPhoneText } from "../app-v3/phone-format";
import AppIcon from "@/components/AppIcon";
import MobileStatusBar from "../app-v3/MobileStatusBar";
import workspace from "../app-v3/workspace.module.css";
import s from "./preview.module.css";
import "../app-v3/mobile-design-system.css";

const tabs = [["house", "Home"], ["user-group", "Referrals"], ["plus", "Refer"], ["wallet", "Wallet"], ["user", "Profile"]];

export default function MobileHomePreview() {
  const [screen, setScreen] = useState("Home");
  const content = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("screen");
    if (requested && ["Home", "Referrals", "Wallet"].includes(requested)) setScreen(requested);
  }, []);
  useEffect(() => { content.current?.scrollTo({ top: 0 }); }, [screen]);
  return <main className={`${s.preview} mobile-ui`} lang="en" aria-label={`Mobile app ${screen} preview`}>
    <style>{`nextjs-portal { display: none !important; }`}</style>
    <div className={s.status}><MobileStatusBar scale={1} /></div>
    <div ref={content} className={s.content} data-mobile-canvas data-flow-screen={screen}>{screen === "Wallet" ? <Wallet t={formatPhoneText} /> : screen === "Referrals" ? <Referrals /> : <Home preview={false} referralUrl="https://bheuni.io/r/NUSR814" />}</div>
    <div className={workspace.fixedBottomNav} style={{ bottom: 24 }}>
      <nav className={workspace.mobileTabs} aria-label="Mobile app navigation">
        {tabs.map(([icon, label]) => <button key={label} type="button" onClick={() => { if (["Home", "Referrals", "Wallet"].includes(label)) setScreen(label); else window.top?.location.assign(label === "Refer" ? "/signup" : "/login"); }} aria-current={label === screen ? "page" : undefined} className={label === "Refer" ? workspace.referTab : undefined}><span><AppIcon name={icon} style={{ fontSize: label === "Refer" ? 28 : 24 }} /></span>{label}</button>)}
      </nav>
    </div>
    <span className={s.indicator} />
  </main>;
}
