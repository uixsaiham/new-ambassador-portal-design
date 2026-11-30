"use client";

import { useEffect, type RefObject } from "react";

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const angles = [-5, 5, -8, 8, -3];

export function useFeatureScroll(ref: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const media = window.matchMedia("(min-width: 1000px) and (min-height: 800px) and (prefers-reduced-motion: no-preference)");
    const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-feature-card]"));
    let frame = 0, current = 0, startedAt = 0;
    let opened = false;
    let origins: { x: number; y: number; scale: number }[] = [];
    const measureLayout = () => {
      // Measure the settled layout; scroll transforms never feed back into it.
      cards.forEach(card => card.style.removeProperty("transform"));
      const bounds = cards.map(card => card.getBoundingClientRect());
      const centerX = (Math.min(...bounds.map(box => box.left)) + Math.max(...bounds.map(box => box.right))) / 2;
      const centerY = (Math.min(...bounds.map(box => box.top)) + Math.max(...bounds.map(box => box.bottom))) / 2;
      origins = bounds.map((box, index) => ({
        x: centerX - (box.left + box.width / 2) + (index - 2) * 11,
        y: centerY - (box.top + box.height / 2) + (index - 2) * 8,
        scale: Math.min(1, 420 / box.width, 335 / box.height),
      }));
    };
    const paint = () => cards.forEach((card, index) => {
      const progress = clamp((current - .1 - index * .025) / .65);
      const eased = progress * progress * (3 - 2 * progress);
      const remaining = 1 - eased;
      const { x, y, scale } = origins[index];
      const angle = angles[index];
      card.style.transform = `translate3d(${x * remaining}px,${y * remaining}px,0) rotate(${angle * remaining}deg) scale(${scale + (1 - scale) * eased})`;
      card.style.opacity = "1";
      card.style.zIndex = String(10 - index);
    });
    const animate = (time: number) => {
      frame = 0;
      if (!startedAt) startedAt = time;
      current = clamp((time - startedAt) / 1500);
      paint();
      if (current < 1) frame = requestAnimationFrame(animate);
    };
    const open = () => {
      if (!media.matches || opened) return;
      opened = true;
      startedAt = 0;
      frame = requestAnimationFrame(animate);
    };
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) open();
    }, { threshold: .45 });
    const setup = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      startedAt = 0;
      root.dataset.scrollStory = String(media.matches);
      if (media.matches) {
        measureLayout(); current = opened ? 1 : 0; paint();
        observer.disconnect(); observer.observe(root);
      }
      else { observer.disconnect(); cards.forEach(card => { card.style.removeProperty("transform"); card.style.removeProperty("opacity"); card.style.removeProperty("z-index"); }); }
    };
    const focus = () => {
      if (!media.matches) return;
      cancelAnimationFrame(frame);
      frame = 0;
      opened = true;
      current = 1;
      paint();
    };
    setup();
    window.addEventListener("resize", setup);
    media.addEventListener("change", setup);
    root.addEventListener("focusin", focus);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", setup);
      media.removeEventListener("change", setup);
      root.removeEventListener("focusin", focus);
      delete root.dataset.scrollStory;
      cards.forEach(card => { card.style.removeProperty("transform"); card.style.removeProperty("opacity"); card.style.removeProperty("z-index"); });
    };
  }, [ref]);
}
