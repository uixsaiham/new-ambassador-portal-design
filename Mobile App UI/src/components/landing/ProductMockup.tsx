"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import AppIcon from "@/components/AppIcon";
import s from "./portal-showcase.module.css";

const PORTAL_WIDTH = 1440;

export default function ProductMockup() {
  const showcaseRef = useRef<HTMLDivElement>(null);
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
      const { width, height } = container.current.getBoundingClientRect();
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

  const scale = display.width / PORTAL_WIDTH;

  return <div ref={showcaseRef} className={s.showcase}>
    <div className={s.devices}>
    <div className={s.laptop}>
      <div className={s.lid}>
        <div className={s.cameraBar} aria-hidden="true"><span /></div>
        <div ref={container} className={s.screen}>
          <iframe src="/portal-preview" title="Complete ambassador portal overview with sample data" loading="eager" className={s.frame} ref={frameRef} onLoad={() => {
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
