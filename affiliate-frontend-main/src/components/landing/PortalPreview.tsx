"use client";
import { createPortal } from "react-dom";
import { useState } from "react";
import usePortalTour, { type PreviewView } from "./usePortalTour";
import WalletEarningsOverview from "@/components/WalletEarningsOverview";
import "@/app/dashboard/wallet/wallet.css";
import DashboardOverview from "@/components/DashboardOverview";
import LatestReferrals from "@/components/LatestReferrals";
import AmbassadorMilestones from "@/components/AmbassadorMilestones";
import AppIcon from "@/components/AppIcon";
import "@/app/dashboard/portal.css";

const sampleStudents = [
  ["Heather Fitzpatrick", "enquired", "Nemo libero assumend"],
  ["Raful Islam", "applied", "BBA · University of Dhaka"],
  ["Tasnia Rahman", "offer", "MSc Finance · North South University"],
  ["Mehedi Hasan", "qualified", "BSc Computer Science · BRAC University"],
  ["Sadia Akter", "enrolled", "MBA · Jahangirnagar University"],
  ["Student 6", "enquired", ""], ["Student 7", "enquired", ""],
  ["Student 8", "qualified", ""], ["Student 9", "applied", ""],
  ["Student 10", "offer", ""], ["Student 11", "enrolled", ""],
  ["Student 12", "rejected", ""], ["Student 13", "rejected", ""],
];
const referrals = sampleStudents.map(([lead_name, status, education_interest], index) => ({
  id: `sample-${index}`, lead_name, status, education_interest,
  lead_email: index === 1 ? "raful@example.com" : "",
  lead_reward_paid: index > 0 && index < 5, enrolment_reward_paid: index === 4,
  created_at: new Date(Date.UTC(2026, 10, 25, 8, 0, 13 - index)).toISOString(),
}));
const stats = { total_earned: 3600, wallet_balance: 0, total_leads: 13, total_enrolments: 2, tier: "standard", leads_to_next_tier: 2, tier_configs: [] };
const navigation = [["chart-simple", "Overview"], ["user-group", "Referrals"], ["wallet", "Wallet & payouts"], ["sliders", "Profile & settings"]];

export default function PortalPreview() {
  const [view, setView] = useState<PreviewView>("Overview");
  const [copied, setCopied] = useState(false);
  const { cursor, playing, pause } = usePortalTour(setView, setCopied);
  const navigate = (next: PreviewView) => { document.querySelector(".portal-main")?.scrollTo({ top: 0 }); setView(next); };
  return <div onPointerDown={event => { if (event.isTrusted) pause(); }} className="portal" data-portal-preview aria-label="Ambassador portal with sample data">
    <aside className="portal-sidebar">
      <div className="portal-brand"><img src="/logo-white.png" alt="BHE Uni" width={164} height={68} /><span>Ambassador programme</span></div>
      <p className="sidebar-label">YOUR WORKSPACE</p>
      <nav aria-label="Preview navigation">{navigation.map(([icon, label], index) => <a key={label} href="#" data-preview-nav={label} onClick={event => { event.preventDefault(); navigate(index < 3 ? label as PreviewView : "Overview"); }} className={view === label ? "selected" : undefined}><AppIcon name={icon} />{label}</a>)}</nav>
      <div className="sidebar-bottom"><p>{"Open a door.\nMake a difference."}</p><a href="/signup"><AppIcon name="circle-question" />Help & support</a></div>
      <div className="sidebar-account"><span className="portal-avatar">NJ</span><div><strong>Nusrat Jahan</strong><small>Standard ambassador</small></div><AppIcon name="arrow-right-from-bracket" /></div>
    </aside>
    <div className="portal-workspace">
      <header className="portal-header"><nav className="portal-breadcrumb" aria-label="Breadcrumb"><span className="breadcrumb-home"><AppIcon name="chart-simple" /><span>Workspace</span></span><AppIcon name="chevron-right" className="breadcrumb-separator" /><span className="breadcrumb-current">{view}</span></nav><div className="portal-header-actions"><time className="portal-header-date" dateTime="2026-11-29"><AppIcon name="calendar" /><span>29 Nov 2026</span></time><div className="language-switch"><button aria-pressed="true">EN</button><span>/</span><button aria-pressed="false">বাংলা</button></div><button className="notification-button" aria-label="Notifications"><AppIcon name="bell" /><span className="header-notification-dot" /></button></div></header>
      <main className="portal-main" onWheel={pause} onPointerDown={event => { if (event.isTrusted) pause(); }}><div className="overview-page">{view === "Overview" ? <><DashboardOverview preview stats={stats} referrals={referrals} name="Nusrat Jahan" referralLink="https://localhost:3000/r/NUSR716" copied={copied} onCopy={async () => { setCopied(true); }} onAdd={() => {}} />
        <LatestReferrals referrals={referrals} onAdd={() => {}} />
        <div className="mt-8"><AmbassadorMilestones previewStats={stats} /></div>
      </> : view === "Referrals" ? <><div className="overview-heading reference-heading"><div><h1>Your referrals</h1><p>Every connection. Every next step. All in one place.</p></div></div><LatestReferrals fullPage referrals={referrals} onAdd={() => {}} /></> : <div className="wallet-screen"><div className="wallet-title"><div><h1>Wallet & payouts</h1><p className="wallet-page-subtitle">Your rewards, from first connection to next chapter.</p></div><span className="wallet-currency-tag">BDT · Bangladeshi Taka</span></div><section className="wallet-balance"><div className="wallet-balance-main"><span className="wallet-balance-label"><span />Available to withdraw</span><strong>৳0.00</strong><p>Ready in your wallet</p><small>Sample wallet · No payments are made in this preview</small></div><div className="wallet-balance-side"><dl><div><dt>In review</dt><dd>৳2,600</dd></div><div><dt>Paid out</dt><dd>৳1,000</dd></div></dl></div></section><WalletEarningsOverview enrolmentReward={25000} transactions={[{ type: "credit", category: "lead_reward", amount: 1000, created_at: "2026-07-12T08:00:00Z" }, { type: "credit", category: "lead_reward", amount: 1300, created_at: "2026-09-12T08:00:00Z" }, { type: "credit", category: "lead_reward", amount: 1300, created_at: "2026-11-12T08:00:00Z" }]} referrals={referrals} /></div>}
      </div><footer className="portal-footer"><span>© 2026 BHE Uni</span><div><a href="/privacy-policy">Privacy policy</a><a href="/rewards-terms-and-conditions">Programme terms</a></div></footer></main>
    </div>
    {playing && cursor.visible && createPortal(<div className="preview-cursor" style={{ left: cursor.x, top: cursor.y }} aria-hidden="true"><svg viewBox="0 0 30 36"><path d="M3 2L25 22 15 23 10 33 3 2Z" fill="#fff" stroke="#26316e" strokeWidth="2" strokeLinejoin="round" /></svg><span key={cursor.click} className={cursor.click ? "preview-click" : undefined} /></div>, document.querySelector("dialog[open]") ?? document.body)}
  </div>;
}
