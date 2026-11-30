"use client";
import { useEffect, type RefObject } from "react";

export function usePayoutMotion(ref: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, current = 0, target = 0, previous = 0, listening = false;
    let entered = false;
    const reveal = () => {
      if (entered) return;
      entered = true;
      root.dataset.payoutEntrance = "visible";
      entranceObserver.disconnect();
    };
    const entranceObserver = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) reveal();
    }, { threshold: .18 });
    const clamp = (n: number) => Math.max(0, Math.min(1, n));
    const steps = Array.from(root.querySelectorAll<HTMLElement>("[data-payout-step]"));
    const events = Array.from(root.querySelectorAll<HTMLElement>("[data-payout-event]"));
    const paint = () => {
      root.style.setProperty("--payout-progress", String(current));
      root.style.setProperty("--heading-progress", String(clamp(current / .45)));
      root.style.setProperty("--description-progress", String(clamp((current - .1) / .5)));
      root.style.setProperty("--methods-progress", String(clamp((current - .5) / .4)));
      steps.forEach((step, index) => step.style.setProperty("--step-progress", String(clamp((current - .12 - index * .15) / .32))));
      events.forEach((event, index) => event.style.setProperty("--event-progress", String(clamp((current - .24 - index * .15) / .25))));
    };
    const animate = (time: number) => {
      frame = 0;
      const dt = Math.min(64, time - (previous || time - 16.67)); previous = time;
      current += (target - current) * (1 - Math.exp(-dt / 90));
      if (Math.abs(target - current) < .0001) current = target;
      paint();
      if (current !== target) frame = requestAnimationFrame(animate);
      else previous = 0;
    };
    const schedule = () => {
      if (preference.matches) return;
      const rect = root.getBoundingClientRect();
      target = clamp((window.innerHeight * .95 - rect.top) / Math.max(1, window.innerHeight * .75));
      if (!frame) frame = requestAnimationFrame(animate);
    };
    const stop = () => {
      window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule);
      listening = false;
    };
    const observer = new IntersectionObserver(entries => {
      if (preference.matches) return;
      if (entries.some(entry => entry.isIntersecting)) {
        if (!listening) { window.addEventListener("scroll", schedule, { passive: true }); window.addEventListener("resize", schedule); listening = true; }
        schedule();
      } else stop();
    }, { rootMargin: "15% 0px" });
    const setup = () => {
      stop(); observer.disconnect(); cancelAnimationFrame(frame); frame = 0; previous = 0;
      root.dataset.payoutMotion = String(!preference.matches);
      if (preference.matches || root.getBoundingClientRect().top < 0 || entered) {
        root.dataset.payoutEntrance = "complete";
        entered = true;
        entranceObserver.disconnect();
      } else {
        root.dataset.payoutEntrance = "pending";
        entranceObserver.observe(root);
      }
      if (!preference.matches) observer.observe(root);
    };
    setup(); preference.addEventListener("change", setup);
    root.addEventListener("focusin", reveal);
    return () => { stop(); observer.disconnect(); entranceObserver.disconnect(); cancelAnimationFrame(frame); preference.removeEventListener("change", setup); root.removeEventListener("focusin", reveal); delete root.dataset.payoutMotion; delete root.dataset.payoutEntrance; };
  }, [ref]);
}
