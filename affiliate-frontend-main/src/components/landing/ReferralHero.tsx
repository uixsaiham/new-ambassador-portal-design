import RevealWords from "./RevealWords";
import HeroConnection from "./HeroConnection";
import Link from "next/link";
import AppIcon from "@/components/AppIcon";
import s from "./referral-refresh.module.css";

export default function ReferralHero() {
  return <div className={s.heroLayout} data-hero-intro>
    <div className={s.heroWords}>
      <h1 data-reveal-text><RevealWords text="Bangladeshi connections." /><br /><em><RevealWords text="Brighter futures." offset={2} /></em></h1>
      <p data-motion-description>For Bangladeshi students and university communities. Help a friend explore their next university opportunity, and earn rewards for every verified lead and successful enrolment.</p>
      <div className={s.heroAmounts} data-motion-hero-details aria-label="Earn two rewards for the same friend">
        <div className={s.heroRewardCard}>
          <b>৳300<span>BDT</span></b><p>For every verified friend</p>
        </div>
        <span className={s.heroRewardPlus} aria-hidden="true"><svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></span>
        <div className={`${s.heroRewardCard} ${s.heroEnrolmentCard}`}>
          <b>৳15,000<span>BDT</span></b><p>When your friend enrols</p>
        </div>
      </div>
      <div className={s.heroActions} data-motion-hero-details><Link href="/signup" className={s.primary} data-button-motion="cta">Become an ambassador <AppIcon name="arrow-right" /></Link><a href="#how-it-works" className={s.textLink} data-button-motion="cta">See how it works <AppIcon name="arrow-down-wide-short" /></a></div>
      <div className={s.trustRow} data-motion-hero-details>{["Free to join", "Get paid with bKash or Bank"].map(x => <span key={x}><AppIcon name="circle-check" />{x}</span>)}</div>
    </div>
    <HeroConnection />
  </div>;
}
