"use client";

import { useEffect } from "react";
import "./landing-motion.css";

const clamp = (value: number) => Math.max(0, Math.min(1, value));

export default function LandingMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-landing-page]");
    if (!root) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dispose = () => {};
    const setup = () => {
      dispose();
      if (preference.matches) return;
      // All reveal targets are existing nodes: no layout wrappers or text mutation.
      const targets = new Set<HTMLElement>();
      const mark = (selector: string, effect: string, stagger = false) => {
        root.querySelectorAll<HTMLElement>(selector).forEach((node, index) => {
          if (targets.has(node) || node.closest("[data-hero-intro], [data-journey-entrance]")) return;
          targets.add(node);
          node.dataset.revealEffect = effect;
          node.style.setProperty("--reveal-delay", `${stagger ? (index % 4) * 70 : 0}ms`);
        });
      };
      mark("[data-reveal-text]", "words");
      mark("[data-reveal-line]", "line", true);
      mark('[data-name="Heading"] h2, #faq h2', "blur");
      mark('[data-name="Heading"] > p, [data-motion-description]', "up");
      mark('[data-hover-card]', "up", true);
      mark('[data-motion-faq]', "fade", true);
      mark('[data-node-id="296:588"]:not([data-payout-copy])', "up");
      mark('[data-node-id="296:716"]', "scale");
      mark('[data-motion-hero-details] > *', "up", true);
      mark('[data-motion-hero-visual]', "scale");
      // Keep the referral story moving together, as requested.
      mark('[data-motion-journey]', "fade");
      mark('footer [data-name="Brand"], footer [data-name="Link columns"], footer [data-name="Help card"]', "fade", true);
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const node = entry.target as HTMLElement;
          node.dataset.revealState = "visible";
          observer.unobserve(node);
        });
      }, { threshold: 0.06, rootMargin: "0px 0px -4% 0px" });
      targets.forEach(node => {
        // Do not replay content already above the viewport on restored scroll.
        node.dataset.revealState = node.getBoundingClientRect().bottom < 0 ? "visible" : "pending";
        if (node.dataset.revealState === "pending") observer.observe(node);
      });
      const sections = Array.from(root.querySelectorAll<HTMLElement>("[data-scroll-fade]"));
      const values = new Map<HTMLElement, number>();
      let frame = 0;
      let lastTime = 0;
      let dirty = true;
      let bounds: { node: HTMLElement; target: number }[] = [];
      const animate = (time: number) => {
        frame = 0;
        if (dirty) {
          const height = window.innerHeight;
          bounds = sections.map(node => {
            const rect = node.getBoundingClientRect();
            const progress = Math.min(clamp((height - rect.top) / (height * .28)), clamp(rect.bottom / (height * .22)));
            // Fade at the edges, keeping fully visible content easy to read.
            const focused = node.contains(document.activeElement);
            return { node, target: focused ? 1 : .45 + .55 * progress };
          });
          dirty = false;
        }
        const dt = lastTime ? Math.min(64, time - lastTime) : 16.67;
        lastTime = time;
        let unsettled = false;
        bounds.forEach(({ node, target }) => {
          const current = values.get(node) ?? target;
          let next = current + (target - current) * (1 - Math.exp(-dt / 100));
          if (Math.abs(target - next) < .001) next = target;
          else unsettled = true;
          values.set(node, next);
          node.style.setProperty("--scroll-opacity", String(next));
        });
        if (unsettled) frame = requestAnimationFrame(animate);
        else lastTime = 0;
      };
      const schedule = () => { dirty = true; if (!frame) frame = requestAnimationFrame(animate); };
      const focus = (event: FocusEvent) => {
        const node = event.target as HTMLElement;
        targets.forEach(target => {
          if (!target.contains(node)) return;
          target.dataset.revealState = "visible";
          target.dataset.revealInstant = "true";
          observer.unobserve(target);
        });
        schedule();
      };
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      root.addEventListener("focusin", focus);
      schedule();
      dispose = () => {
        observer.disconnect();
        cancelAnimationFrame(frame);
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        root.removeEventListener("focusin", focus);
        sections.forEach(node => node.style.removeProperty("--scroll-opacity"));
        targets.forEach(node => {
          delete node.dataset.revealState;
          delete node.dataset.revealEffect;
          delete node.dataset.revealInstant;
          node.style.removeProperty("--reveal-delay");
        });
      };
    };
    setup();
    preference.addEventListener("change", setup);
    return () => { dispose(); preference.removeEventListener("change", setup); };
  }, []);
  return null;
}
