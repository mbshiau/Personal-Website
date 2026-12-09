import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

/** What the sticky top bar shows once the page header has scrolled away. */
export interface BarState {
  title?: string;
  /** Color the bar fills with (darkened), usually the page's artwork color. */
  tint?: string;
  /** Where the bar's mini play button goes. */
  playTo?: string;
}

const BarContext = createContext<{ bar: BarState; setBar: (b: BarState) => void }>({
  bar: {},
  setBar: () => {},
});

export function BarProvider({ children }: { children: ReactNode }) {
  const [bar, setBar] = useState<BarState>({});
  return <BarContext.Provider value={{ bar, setBar }}>{children}</BarContext.Provider>;
}

export const useBarState = () => useContext(BarContext).bar;

/** Pages call this to set the top bar's title, tint, and play target. */
export function useBar({ title, tint, playTo }: BarState) {
  const { setBar } = useContext(BarContext);
  useEffect(() => {
    setBar({ title, tint, playTo });
    return () => setBar({});
  }, [setBar, title, tint, playTo]);
}

/**
 * Scroll progress through the page header (the element with id="page-hero"):
 * 0 at the top, 1 once it has scrolled out of view. Writes --p and --shift CSS
 * variables onto `el` every frame instead of re-rendering React.
 */
export function useHeroScroll(el: HTMLElement | null, onProgress?: (p: number) => void, resetKey?: string) {
  useEffect(() => {
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      const hero = document.getElementById("page-hero");
      const h = hero?.offsetHeight ?? 320;
      const y = Math.min(Math.max(window.scrollY, 0), h);
      const p = y / h;
      el.style.setProperty("--p", p.toFixed(4));
      el.style.setProperty("--shift", reduce ? "0px" : `${(y * 0.45).toFixed(1)}px`);
      onProgress?.(p);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [el, onProgress, resetKey]);
}
