"use client";

import Home from "@/components/landing/mobile-home-current/Home";
import AppIcon from "@/components/AppIcon";
import MobileStatusBar from "../app-v3/MobileStatusBar";
import workspace from "../app-v3/workspace.module.css";
import s from "./preview.module.css";
import "../app-v3/mobile-design-system.css";

const tabs = [["house", "Home"], ["user-group", "Referrals"], ["plus", "Refer"], ["wallet", "Wallet"], ["user", "Profile"]];

export default function MobileHomePreview() {
  return <main className={s.preview} aria-label="Mobile app home preview">
    <div className={s.status}><MobileStatusBar scale={1} /></div>
    <div className={s.content}><Home preview={false} referralUrl="https://bheuni.io/r/NUSR814" /></div>
    <div className={workspace.fixedBottomNav} style={{ bottom: 24 }}>
      <nav className={workspace.mobileTabs} aria-label="Mobile app navigation">
        {tabs.map(([icon, label]) => <button key={label} type="button" aria-current={label === "Home" ? "page" : undefined} className={label === "Refer" ? workspace.referTab : undefined}><span><AppIcon name={icon} style={{ fontSize: label === "Refer" ? 28 : 24 }} /></span>{label}</button>)}
      </nav>
    </div>
    <span className={s.indicator} />
  </main>;
}
