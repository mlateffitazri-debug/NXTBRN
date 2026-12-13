"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { WatchVariant } from "./WatchScene";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });
const WatchScene = dynamic(() => import("./WatchScene"), { ssr: false });

// Mounts the WebGL scene only once it is near the viewport, honours
// prefers-reduced-motion, and keeps a soft glow underneath while it loads.
function useLazyMount<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [mount, setMount] = useState<{ reduced: boolean } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setMount({ reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches });
        io.disconnect();
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return { ref, visible: mount !== null, reduced: mount?.reduced ?? false };
}

export function Hero3D({ className = "" }: { className?: string }) {
  const { ref, visible, reduced } = useLazyMount<HTMLDivElement>();
  return (
    <div ref={ref} className={`relative ${className}`} aria-hidden="true">
      {visible && <HeroScene reduced={reduced} />}
    </div>
  );
}

export function Watch3D({
  variant,
  className = "",
}: {
  variant: WatchVariant;
  className?: string;
}) {
  const { ref, visible, reduced } = useLazyMount<HTMLDivElement>();
  return (
    <div ref={ref} className={`relative ${className}`} aria-hidden="true">
      {visible && <WatchScene variant={variant} reduced={reduced} />}
    </div>
  );
}
