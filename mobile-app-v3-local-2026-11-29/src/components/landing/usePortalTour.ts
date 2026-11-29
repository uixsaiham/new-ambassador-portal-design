"use client";
import { useEffect, useState } from "react";
export type PreviewView = "Overview" | "Referrals" | "Wallet & payouts";
export default function usePortalTour(setView: (view: PreviewView) => void, setCopied: (copied: boolean) => void) {
  const [playing, setPlaying] = useState(false);
  const [cursor, setCursor] = useState({ x: 1150, y: 300, click: 0, visible: false });
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);
  useEffect(() => {
    window.parent.postMessage({ type: "portal-tour-state", playing }, window.location.origin);
  }, [playing]);
  useEffect(() => {
    const message = (event: MessageEvent) => {
      if (event.origin === window.location.origin && event.source === window.parent && event.data?.type === "portal-tour") setPlaying(Boolean(event.data.playing));
    };
    window.addEventListener("message", message);
    return () => window.removeEventListener("message", message);
  }, []);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!playing || preference.matches) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const main = () => document.querySelector<HTMLElement>("[data-portal-preview] .portal-main");
    const target = (selector: string) => document.querySelector<HTMLElement>(selector);
    const move = (selector: string, click = false) => {
      const element = target(selector);
      if (!element) return;
      const rect = element.getBoundingClientRect();
      setCursor(current => ({ x: rect.left + rect.width * .55, y: rect.top + rect.height * .55, visible: true, click: current.click + Number(click) }));
      if (click) element.click();
    };
    const later = (ms: number, action: () => void) => timers.push(setTimeout(action, ms));
    const cycle = () => {
      if (document.hidden) { later(1500, cycle); return; }
      setView("Overview"); setCopied(false); main()?.scrollTo({ top: 0 });
      later(1800, () => move('[data-preview-nav="Referrals"]'));
      later(2900, () => move('[data-preview-nav="Referrals"]', true));
      later(4800, () => move('button[aria-label="View details for Raful Islam"]'));
      later(5900, () => move('button[aria-label="View details for Raful Islam"]', true));
      later(9000, () => move('.referral-detail-dialog button[aria-label*="Close"]'));
      later(10000, () => move('.referral-detail-dialog button[aria-label*="Close"]', true));
      later(11500, () => move('[data-preview-nav="Wallet & payouts"]'));
      later(12600, () => move('[data-preview-nav="Wallet & payouts"]', true));
      later(16200, () => move('[data-preview-nav="Overview"]'));
      later(17300, () => move('[data-preview-nav="Overview"]', true));
      later(19200, () => move('.navy-copy-button'));
      later(20300, () => move('.navy-copy-button', true));
      later(22700, () => { setCursor(current => ({ ...current, visible: false })); main()?.scrollTo({ top: 950, behavior: "smooth" }); });
      later(26500, () => main()?.scrollTo({ top: 1800, behavior: "smooth" }));
      later(30500, cycle);
    };
    cycle();
    const stop = () => { timers.forEach(clearTimeout); };
    const preferenceChange = () => { if (preference.matches) { stop(); setPlaying(false); } };
    preference.addEventListener("change", preferenceChange);
    return () => { stop(); preference.removeEventListener("change", preferenceChange); };
  }, [playing, setView, setCopied]);
  return { cursor, playing, pause: () => setPlaying(false) };
}
