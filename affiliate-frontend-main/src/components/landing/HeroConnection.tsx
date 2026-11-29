"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import AppIcon from "@/components/AppIcon";
import s from "./hero-connection.module.css";

const stages = [
  { name: "Share your link", icon: "share-nodes", amount: "Your link", detail: "A friend’s next chapter starts here" },
  { name: "Get verified", icon: "circle-check", amount: "৳300", detail: "per verified lead" },
  { name: "Celebrate success", icon: "graduation-cap", amount: "৳25,000", detail: "per successful enrolment" },
];
const positions = [s.shareNode, s.verifyNode, s.studyNode];

export default function HeroConnection() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!playing || reducedMotion) return;
    const timer = window.setTimeout(() => setActive(current => (current + 1) % stages.length), 3600);
    return () => window.clearTimeout(timer);
  }, [active, playing, reducedMotion]);

  const stage = stages[active];
  const animated = playing && !reducedMotion;

  return <div className={s.canvas} data-motion-hero-visual>
    <div className={s.art}>
      <div className={s.bangladeshGlow} aria-hidden="true" />
      <svg className={s.path} viewBox="0 0 510 355" fill="none" preserveAspectRatio="none" aria-hidden="true">
        <path d="M43 115 C17 200 34 250 84 300 C210 372 452 315 465 61" stroke="#c5d8d0" strokeWidth="1.5" strokeDasharray="5 7" />
        <path className={active >= 1 ? s.routeComplete : s.routeWaiting} d="M43 115 C17 200 34 250 84 300" pathLength="1" />
        <path className={active === 2 ? s.routeComplete : s.routeWaiting} d="M84 300 C210 372 452 315 465 61" pathLength="1" />
        {animated && active < 2 && <circle key={active} r="4" fill="#00875c"><animateMotion dur="3.6s" fill="freeze" path={active === 0 ? "M43 115 C17 200 34 250 84 300" : "M84 300 C210 372 452 315 465 61"} /></circle>}
      </svg>
      <div className={s.students}><Image src="/landing/ambassador-celebration.png" alt="Two students celebrating a university opportunity together" fill preload sizes="(max-width:760px) 85vw, 370px" /></div>
      {stages.map((item, index) => <button key={item.name} type="button" className={`${s.orbitNode} ${positions[index]} ${active === index ? s.selectedNode : ""} ${index < active ? s.completedNode : ""}`} aria-label={`Step ${index + 1}: ${item.name}`} aria-pressed={active === index} onClick={() => { setActive(index); setPlaying(false); }}>
        {active === index && animated && <svg key={`progress-${active}`} className={s.progressRing} viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="28" pathLength="1" /></svg>}
        <AppIcon name={index < active ? "circle-check" : item.icon} />
        <span className={s.stepNumber} aria-hidden="true">{index < active ? "✓" : index + 1}</span>
        <span className={s.nodeLabel}>{item.name}</span>
      </button>)}
      {active === 2 && animated && <div key={`celebration-${active}`} className={s.celebration} aria-hidden="true">{Array.from({ length: 12 }, (_, index) => <span key={index} style={{ left: `${12 + index * 7}%`, animationDelay: `${(index % 4) * 0.09}s` }} />)}</div>}
      <div className={s.result}>
        <span className={s.resultMark} aria-hidden="true"><AppIcon name={stage.icon} /></span>
        <div key={active} className={animated ? s.rewardEnter : undefined}><strong>{stage.amount}</strong><span>{stage.detail}</span></div>
      </div>
    </div>

  </div>;
}
