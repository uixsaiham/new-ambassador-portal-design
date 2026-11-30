"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import s from "./milestones-stack.module.css";

const tiers = [
  { name: "Bronze", leads: 10, accent: "#a86a3c", background: "#fff3e8", benefits: ["Digital certificate & Bronze badge", "Exclusive training access", "One-off bonus: ৳2,500 (BDT)"] },
  { name: "Silver", leads: 25, accent: "#5f6684", background: "#eef0fa", benefits: ["Silver certificate & branded hoodie", "Priority support", "One-off bonus: ৳5,000 (BDT)"] },
  { name: "Gold", leads: 50, accent: "#94761a", background: "#fff6d8", benefits: ["Gold certificate", "Social media feature & VIP event invites", "One-off bonus: ৳10,000 (BDT)"] },
  { name: "Platinum", leads: 100, accent: "#2a8189", background: "#e4f4f5", benefits: ["Platinum Excellence Award", "Hall of Fame induction", "Annual awards ceremony", "One-off bonus: ৳25,000 (BDT)"] },
];
const clamp = (n: number, max = 1) => Math.max(0, Math.min(max, n));

export default function Milestones() {
  const rootRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce), (max-height: 600px)");
    const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-stack-card]"));
    const glows = Array.from(root.querySelectorAll<HTMLElement>("[data-stack-glow]"));
    const dots = Array.from(root.querySelectorAll<HTMLElement>("[data-stack-dot]"));
    let frame = 0, lastTime = 0, target = 0, position = 0, velocity = 0, tiltX = 0, tiltY = 0;
    const measure = () => {
      const rect = root.getBoundingClientRect();
      target = clamp(-rect.top / Math.max(1, root.offsetHeight - window.innerHeight), 1) * 3.35;
    };
    const paint = () => {
      const active = Math.min(3, Math.floor(position + .35));
      cards.forEach((card, index) => {
        const distance = index - Math.min(position, tiers.length - 1);
        const behind = Math.max(0, distance);
        const exit = clamp(-distance);
        const front = clamp(1 - Math.abs(distance));
        card.style.transform = `translate3d(0,${behind * 25 - exit * 260}px,${-behind * 100 + exit * 120}px) rotateX(${exit * -54 + tiltY * front}deg) rotateY(${tiltX * front}deg) rotateZ(${behind * 1.5 - exit * 9}deg) scale(${1 - behind * .055})`;
        card.style.opacity = String(1 - clamp(exit / .48));
        card.style.filter = `blur(${exit * 3 + behind * .65}px)`;
        card.style.zIndex = String(10 - index);
        card.style.setProperty("--text-shift", `${exit * -38 + behind * 7}px`);
        card.style.pointerEvents = index === active ? "auto" : "none";
        glows[index].style.opacity = String(clamp(1 - Math.abs(distance)));
        dots[index].dataset.active = String(index === active);
        dots[index].setAttribute("aria-pressed", String(index === active));
      });
    };
    const animate = (time: number) => {
      frame = 0;
      const dt = Math.min((time - (lastTime || time - 16.67)) / 1000, .032);
      lastTime = time;
      // Damped spring: scroll position supplies the target, never a timed sequence.
      velocity += ((target - position) * 180 - velocity * 27) * dt;
      position = clamp(position + velocity * dt, 3.35);
      tiltX += (pointer.current.x - tiltX) * (1 - Math.exp(-dt * 14));
      tiltY += (pointer.current.y - tiltY) * (1 - Math.exp(-dt * 14));
      paint();
      if (Math.abs(target - position) > .0001 || Math.abs(velocity) > .001 || Math.abs(pointer.current.x - tiltX) > .01 || Math.abs(pointer.current.y - tiltY) > .01) frame = requestAnimationFrame(animate);
      else lastTime = 0;
    };
    const schedule = () => {
      if (preference.matches) return;
      measure();
      if (!frame) frame = requestAnimationFrame(animate);
    };
    const setup = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
      root.dataset.enhanced = String(!preference.matches);
      if (preference.matches) {
        cards.forEach(card => { ["transform", "opacity", "filter", "z-index", "pointer-events", "--text-shift"].forEach(property => card.style.removeProperty(property)); });
        return;
      }
      measure();
      position = target;
      velocity = 0;
      paint();
    };
    setup();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    root.addEventListener("pointermove", schedule);
    root.addEventListener("pointerleave", schedule);
    preference.addEventListener("change", setup);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      root.removeEventListener("pointermove", schedule);
      root.removeEventListener("pointerleave", schedule);
      preference.removeEventListener("change", setup);
      delete root.dataset.enhanced;
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const content = root?.querySelector<HTMLElement>("[data-milestone-content]");
    if (!root || !content) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let entered = false;
    const reveal = () => {
      if (entered) return;
      entered = true;
      root.dataset.milestoneEntrance = "visible";
      observer.disconnect();
    };
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) reveal();
    }, { threshold: .18 });
    const setup = () => {
      if (preference.matches || root.getBoundingClientRect().top < 0 || entered) {
        root.dataset.milestoneEntrance = "complete";
        entered = true;
        observer.disconnect();
      } else {
        root.dataset.milestoneEntrance = "pending";
        observer.observe(content);
      }
    };
    setup();
    preference.addEventListener("change", setup);
    root.addEventListener("focusin", reveal);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", setup);
      root.removeEventListener("focusin", reveal);
      delete root.dataset.milestoneEntrance;
    };
  }, []);

  return <div ref={rootRef} className={s.section} onPointerMove={event => {
    if (event.pointerType !== "mouse") return;
    pointer.current = { x: Math.max(-6, Math.min(6, (event.clientX / window.innerWidth - .5) * 12)), y: Math.max(-6, Math.min(6, -(event.clientY / window.innerHeight - .5) * 12)) };
  }} onPointerLeave={() => { pointer.current = { x: 0, y: 0 }; }}>
    <div className={s.sticky} data-milestone-content>
      <div className={s.heading}><h2>Ambassador milestones</h2><p>Grow your ambassador journey in Bangladesh. Unlock milestone perks and one-off bonuses in Bangladeshi Taka (BDT).</p></div>
      <div className={s.stage}>
        <div className={s.glows} aria-hidden="true">{tiers.map(tier => <div key={tier.name} data-stack-glow style={{ background: `radial-gradient(ellipse, ${tier.accent}55, transparent 68%)` }} />)}</div>
        <div className={s.stack}>{tiers.map((tier, index) => <article key={tier.name} data-stack-card className={s.card} style={{ "--accent": tier.accent, "--card-background": tier.background } as CSSProperties}>
          <div className={s.cardTop}><span className={s.emblem} aria-hidden="true">✦</span><span>Level {index + 1} / 04</span></div>
          <h3>{tier.name}</h3><p className={s.requirement}><strong>{tier.leads}</strong> validated leads in Bangladesh</p>
          <ul>{tier.benefits.map(benefit => <li key={benefit}><span aria-hidden="true">✓</span>{benefit}</li>)}</ul>
          <span className={s.cardNumber} aria-hidden="true">0{index + 1}</span>
        </article>)}</div>
        <div className={s.progress} aria-label="Milestone levels">{tiers.map((tier, index) => <button key={tier.name} type="button" data-stack-dot data-active={index === 0} aria-pressed={index === 0} aria-label={`Show ${tier.name} milestone`} onClick={() => {
          const root = rootRef.current;
          if (!root) return;
          const top = window.scrollY + root.getBoundingClientRect().top;
          const distance = Math.max(1, root.offsetHeight - window.innerHeight);
          window.scrollTo({ top: top + distance * index / 3.35, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
        }} style={{ "--accent": tier.accent } as CSSProperties}><i aria-hidden="true" /><span>{tier.name}</span></button>)}</div>
      </div>
    </div>
  </div>;
}
