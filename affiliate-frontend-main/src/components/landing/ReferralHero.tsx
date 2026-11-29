import HeroConnection from "./HeroConnection";
import Link from "next/link";
import AppIcon from "@/components/AppIcon";
import s from "./referral-refresh.module.css";

export default function ReferralHero() {
  return <div className={s.heroLayout}>
    <div className={s.heroWords}>
      <h1>Bangladeshi connections.<br /><em>Brighter futures.</em></h1>
      <p>For Bangladeshi students and university communities. Help a friend explore their next university opportunity, and earn rewards for every verified lead and successful enrolment.</p>
      <div className={s.heroAmounts}><span><b>৳300</b> per verified lead</span><i>+</i><span><b>৳25,000</b> per enrolment</span></div>
      <div className={s.heroActions}><Link href="/signup" className={s.primary} data-button-motion="cta">Become an ambassador <AppIcon name="arrow-right" /></Link><a href="#how-it-works" className={s.textLink} data-button-motion="cta">See how it works <AppIcon name="arrow-down-wide-short" /></a></div>
      <div className={s.trustRow}>{["Free to join", "No sales targets", "bKash or bank"].map(x => <span key={x}><AppIcon name="circle-check" />{x}</span>)}</div>
    </div>
    <HeroConnection />
  </div>;
}
