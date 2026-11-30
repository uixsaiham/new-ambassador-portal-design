import LandingMotion from "@/components/landing/LandingMotion";
import styles from "./home.module.css";
import StickyNav from "@/components/landing/StickyNav";
import ReferralHero from "@/components/landing/ReferralHero";
import refresh from "@/components/landing/referral-refresh.module.css";
import ProductMockup from "@/components/landing/ProductMockup";
import ReferralJourney from "@/components/landing/ReferralJourney";
import Rewards from "@/components/landing/Rewards";
import Milestones from "@/components/landing/Milestones";
import Features from "@/components/landing/Features";
import Payouts from "@/components/landing/Payouts";
import FinalCta from "@/components/landing/FinalCta";
import Footer from "@/components/landing/Footer";
import LandingFaq from "@/components/landing/LandingFaq";

export default function HomePage() {
  return <div className={styles.home} data-landing-page>
    <LandingMotion />
    <a className={styles.skip} href="#main">Skip to content</a>
    <StickyNav />
    <div id="hero" className={styles.hero}>
      <main id="main"><ReferralHero /></main>
    </div>
    <section data-scroll-fade id="how-it-works"><ReferralJourney /></section>
    <section data-scroll-fade id="rewards"><Rewards /></section>
    <div className={refresh.dashboardStage} data-scroll-fade><div className={refresh.heading}><h2><span data-reveal-line>A little look inside</span><br /><em data-reveal-line>your ambassador space.</em></h2><p data-motion-description>Every referral, every milestone, every reward. All in one place.</p></div><ProductMockup /></div>
    <section data-scroll-fade id="milestones"><Milestones /></section>
    <section data-scroll-fade id="features"><Features /></section>
    <section data-scroll-fade id="payouts"><Payouts /></section>
    <section data-scroll-fade id="faq"><LandingFaq /></section>
    <FinalCta />
    <footer><Footer /></footer>
  </div>;
}
