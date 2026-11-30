"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import AppIcon from "@/components/AppIcon";
import s from "./portal-showcase.module.css";

const PORTAL_WIDTH = 1440;

export default function ProductMockup() {
  const showcaseRef = useRef<HTMLDivElement>(null);
  const devicesRef = useRef<HTMLDivElement>(null);
  const inView = useRef(false);
  const userPaused = useRef(false);
  const container = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [display, setDisplay] = useState({ width: PORTAL_WIDTH, height: 929 });
  const portalHeight = PORTAL_WIDTH / 1.55;

  useLayoutEffect(() => {
    if (!container.current) return;
    const updateDisplay = () => {
      if (!container.current) return;
      const { clientWidth: width, clientHeight: height } = container.current;
      if (width > 0 && height > 0) setDisplay({ width, height });
    };
    updateDisplay();
    const observer = new ResizeObserver(updateDisplay);
    observer.observe(container.current);
    return () => { observer.disconnect(); };
  }, []);


  useEffect(() => {
    const section = showcaseRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      inView.current = entry.isIntersecting && entry.intersectionRatio >= 0.35;
      const playing = inView.current && !userPaused.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      frameRef.current?.contentWindow?.postMessage({ type: "portal-tour", playing }, window.location.origin);
    }, { threshold: 0.35 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = showcaseRef.current;
    const devices = devicesRef.current;
    if (!section || !devices) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let previousTime = 0;
    const measureTarget = () => {
      // Keep progress independent of the animated device bounds.
      const progress = Math.max(0, Math.min(1,
        (window.innerHeight - section.getBoundingClientRect().top) / window.innerHeight
      ));
      return progress * progress * progress * (progress * (progress * 6 - 15) + 10);
    };
    let target = measureTarget();
    let current = target;
    const paint = () => {
      devices.style.transform = `translate3d(0,${28 * (1 - current)}px,0) scale(${0.86 + 0.14 * current})`;
    };
    const animate = (time: number) => {
      frame = 0;
      const elapsed = previousTime ? Math.min(time - previousTime, 64) : 16.67;
      previousTime = time;
      // Time-based damping stays consistent on 60 Hz and 120 Hz screens.
      current += (target - current) * (1 - Math.exp(-elapsed / 140));
      if (Math.abs(target - current) < 0.0001) current = target;
      paint();
      if (current !== target) frame = window.requestAnimationFrame(animate);
      else previousTime = 0;
    };
    const schedule = () => {
      target = measureTarget();
      if (reducedMotion.matches) {
        window.cancelAnimationFrame(frame);
        frame = 0;
        previousTime = 0;
        current = target;
        devices.style.removeProperty("transform");
        return;
      }
      if (!frame) frame = window.requestAnimationFrame(animate);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reducedMotion.addEventListener("change", schedule);
    if (!reducedMotion.matches) paint();
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMotion.removeEventListener("change", schedule);
      devices.style.removeProperty("transform");
    };
  }, []);

  const scale = display.width / PORTAL_WIDTH;

  return <div ref={showcaseRef} className={s.showcase}>
    <div ref={devicesRef} className={`${s.devices} ${s.scrollReveal}`}>
    <div className={s.laptop}>
      <div className={s.lid}>
        <div className={s.cameraBar} aria-hidden="true"><span /></div>
        <div ref={container} className={s.screen}>
          <iframe src="/portal-preview" tabIndex={-1} title="Automated ambassador portal demonstration with sample data" loading="eager" className={s.frame} ref={frameRef} onLoad={() => {
            const playing = inView.current && !userPaused.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            frameRef.current?.contentWindow?.postMessage({ type: "portal-tour", playing }, window.location.origin);
          }} style={{ width: PORTAL_WIDTH, height: portalHeight, left: 0, top: 0, transform: `scale(${scale})` }} />
        </div>
        <div className={s.chin} aria-hidden="true" />
      </div>
      <div className={s.base} aria-hidden="true"><span className={s.fingerNotch} /></div>
      <div className={s.feet} aria-hidden="true"><span /><span /></div>
      <div className={s.shadow} aria-hidden="true" />
    </div>
      <div className={s.phone} aria-label="Mobile ambassador app preview">
        <div className={s.phoneDisplay}>
          <div className={s.phoneStatus} aria-hidden="true"><Image src="/app/screens/home.png" alt="" width={1560} height={6212} unoptimized className={s.appImage} /></div>
          <div className={s.phoneViewport} tabIndex={0} aria-label="Scroll the mobile app home screen">
            <div className={s.phoneArtwork}><Image src="/app/screens/home.png" alt="BHE Uni mobile app showing Nusrat’s balance, referrals, rewards and university opportunities" width={1560} height={6212} unoptimized className={s.appImage} /></div>
          </div>
          <div className={s.phoneTabs} aria-hidden="true">{[["house", "Home"], ["user-group", "Referrals"], ["plus", "Refer"], ["wallet", "Wallet"], ["user", "Profile"]].map(([icon, label], index) => <span key={label} className={index === 0 ? s.currentPhoneTab : index === 2 ? s.phoneRefer : undefined}><AppIcon name={icon} /><small>{label}</small></span>)}</div>
          <span className={s.phoneIndicator} aria-hidden="true" />
        </div>
      </div>
    </div>

  </div>;
}
