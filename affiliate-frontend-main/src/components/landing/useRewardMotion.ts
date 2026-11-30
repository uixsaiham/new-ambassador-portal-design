"use client";
import { useEffect, type RefObject } from "react";

export function useRewardMotion(ref: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-reward-reveal]"));
    const frames = new Map<HTMLElement, number>();
    const done = new Set<HTMLElement>();
    const resetCounter = (node: HTMLElement) => node.querySelectorAll<HTMLElement>("[data-reward-count]").forEach(counter => { counter.textContent = Number(counter.dataset.rewardCount).toLocaleString("en-GB"); });
    const play = (node: HTMLElement) => {
      if (done.has(node)) return;
      done.add(node);
      node.dataset.rewardEntered = "true";
      let start = 0, last = 0, position = 0, velocity = 0;
      const counters = Array.from(node.querySelectorAll<HTMLElement>("[data-reward-count]"));
      const delay = Number(node.dataset.rewardDelay || 0);
      const animate = (time: number) => {
        if (!start) start = time;
        const elapsed = time - start - delay;
        if (elapsed < 0) { frames.set(node, requestAnimationFrame(animate)); return; }
        const dt = Math.min(.032, (time - (last || time - 16.67)) / 1000); last = time;
        for (let i = 0; i < 4; i++) {
          velocity += ((1 - position) * 155 - velocity * 20) * dt / 4;
          position += velocity * dt / 4;
        }
        node.style.setProperty("--reward-reveal", String(position));
        const countProgress = 1 - Math.pow(1 - Math.min(1, elapsed / 1150), 3);
        counters.forEach(counter => { counter.textContent = Math.round(Number(counter.dataset.rewardCount) * countProgress).toLocaleString("en-GB"); });
        if (elapsed < 1150 || Math.abs(1 - position) + Math.abs(velocity) > .001) frames.set(node, requestAnimationFrame(animate));
        else { node.style.setProperty("--reward-reveal", "1"); resetCounter(node); frames.delete(node); }
      };
      frames.set(node, requestAnimationFrame(animate));
    };
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { play(entry.target as HTMLElement); observer.unobserve(entry.target); }
    }), { threshold: .22 });
    const setup = () => {
      observer.disconnect(); frames.forEach(cancelAnimationFrame); frames.clear();
      root.dataset.rewardMotion = String(!preference.matches);
      targets.forEach(node => {
        if (preference.matches || done.has(node)) { node.style.setProperty("--reward-reveal", "1"); resetCounter(node); }
        else { node.style.setProperty("--reward-reveal", "0"); observer.observe(node); }
      });
    };
    setup(); preference.addEventListener("change", setup);
    return () => { observer.disconnect(); frames.forEach(cancelAnimationFrame); preference.removeEventListener("change", setup); delete root.dataset.rewardMotion; targets.forEach(resetCounter); };
  }, [ref]);
}
