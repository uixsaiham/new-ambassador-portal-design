"use client";
import { useLayoutEffect, type RefObject } from "react";

/** Reserve the imported chrome's space; the shared system bar is rendered outside scrolling. */
export function usePinnedStatusBar(canvas: RefObject<HTMLDivElement | null>, host: RefObject<HTMLDivElement | null>, screen: string, scale: number, enabled: boolean) {
  useLayoutEffect(() => {
    const root = canvas.current;
    if (!root || !host.current || !enabled) return;
    let source: HTMLElement | null = null;
    let previousVisibility = "";
    const pin = () => {
      const status = root.querySelector<HTMLElement>('[data-name="Dynamic Island"]')?.parentElement;
      if (!status) return;
      observer.disconnect();
      source = status;
      previousVisibility = status.style.visibility;
      status.style.visibility = "hidden";
    };
    const observer = new MutationObserver(pin);
    observer.observe(root, { childList: true, subtree: true });
    pin();
    return () => {
      observer.disconnect();
      if (source) source.style.visibility = previousVisibility;
    };
  }, [canvas, host, screen, scale, enabled]);
}
