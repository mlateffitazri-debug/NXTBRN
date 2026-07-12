"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Reveals elements marked with [data-reveal] as they scroll into view.
// Containers marked [data-reveal-stagger] mark their direct children and
// stagger them. Runs once per element; re-scans on route change.
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document
        .querySelectorAll<HTMLElement>("[data-reveal]")
        .forEach((el) => el.classList.add("is-visible"));
      return;
    }

    document
      .querySelectorAll<HTMLElement>("[data-reveal-stagger]")
      .forEach((group) => {
        Array.from(group.children).forEach((child, i) => {
          if (!(child instanceof HTMLElement)) return;
          child.setAttribute("data-reveal", "");
          if (!child.classList.contains("is-visible")) {
            child.style.transitionDelay = `${Math.min(i * 90, 540)}ms`;
          }
        });
      });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );

    const targets = document.querySelectorAll<HTMLElement>(
      "[data-reveal]:not(.is-visible)",
    );
    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
