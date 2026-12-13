"use client";

import { useEffect, useRef, useState } from "react";

// Advances an index every `interval` ms while the element is on screen;
// stays on the first slide under prefers-reduced-motion.
export function useAutoSlide<T extends HTMLElement>(count: number, interval: number) {
  const ref = useRef<T>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting) {
        timer = setInterval(() => setIndex((i) => (i + 1) % count), interval);
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, [count, interval]);

  return { ref, index };
}
