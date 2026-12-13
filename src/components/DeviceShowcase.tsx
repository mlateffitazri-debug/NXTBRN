"use client";

import { useEffect, useRef } from "react";

// The devices under the hero, laid out on a half circle: the one in the middle
// stands highest and the rest drop and tilt along the arc. It turns slowly by
// itself, and can be dragged or swiped (with a little glide after letting go).

type Device = { kind: "watch" | "phone"; src: string; alt: string };

const DEVICES: Device[] = [
  { kind: "watch", src: "/products/pacewars/3-your_turn.webp", alt: "PaceWars YOUR TURN screen on a Garmin Forerunner" },
  { kind: "watch", src: "/products/araqibla/venu4-qibla.webp", alt: "AraQibla on a Garmin Venu 4" },
  { kind: "watch", src: "/products/pathranger/watch-topo.webp", alt: "PathRanger topo map on a Garmin Instinct 3" },
  { kind: "watch", src: "/products/pacewars/4-running.webp", alt: "PaceWars running screen" },
  { kind: "phone", src: "/work/rhb-1.webp", alt: "RHB Personal Financing-i lead funnel on a phone" },
  { kind: "watch", src: "/products/araqibla/fenix8-prayer.webp", alt: "AraQibla prayer times on a Garmin fēnix 8" },
  { kind: "watch", src: "/products/pathranger/watch-nav.webp", alt: "PathRanger navigation on a Garmin Instinct 3" },
  { kind: "watch", src: "/products/pacewars/5-team_rank.webp", alt: "PaceWars team rank on a Garmin Forerunner" },
  { kind: "watch", src: "/products/araqibla/venu4-prayer.webp", alt: "AraQibla prayer times on a Garmin Venu 4" },
  { kind: "watch", src: "/products/araqibla/fenix8-qibla.webp", alt: "AraQibla qibla finder on a Garmin fēnix 8" },
  { kind: "phone", src: "/work/bsn-1.webp", alt: "BSN Personal Loan lead funnel on a phone" },
  { kind: "phone", src: "/products/pathranger/phone-beacon.webp", alt: "PathRanger Beacon live map on a phone" },
];

const N = DEVICES.length;
const SPEED = 0.0025; // items per frame when idle (slow)

// Sizes for a given stage width: about 7 devices across on desktop,
// 5 on tablet and 3 on a phone, on a gentle arc.
function geometry(w: number) {
  const across = w < 640 ? 3.3 : w < 1024 ? 5 : 6.6;
  const size = Math.min((w / across) * 0.9, 200); // device width
  const spacing = size + 8; // neighbours sit close with a small gap, never overlapping
  const radius = w * (w < 640 ? 1.2 : 1.05);
  const step = Math.asin(Math.min(spacing / radius, 0.9)); // radians between neighbours
  const fadeFrom = Math.asin(Math.min((w * 0.42) / radius, 1));
  const hideAt = Math.asin(Math.min((w * 0.56) / radius, 1));
  const itemW = size;
  return { spacing, radius, step, fadeFrom, hideAt, itemW };
}

export function DeviceShowcase() {
  const stage = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let t = 0; // which device sits at the top (fractional)
    let vel = 0; // glide after a drag, in items per frame
    let dragging = false;
    let lastX = 0;
    let visible = true;
    let raf = 0;

    const layout = () => {
      const { radius, step, fadeFrom, hideAt, itemW } = geometry(el.clientWidth);
      items.current.forEach((node, i) => {
        if (!node) return;
        let d = (i - t) % N;
        if (d > N / 2) d -= N;
        if (d < -N / 2) d += N;
        const rad = d * step;
        const deg = (rad * 180) / Math.PI;
        const x = Math.sin(rad) * radius;
        const y = (1 - Math.cos(rad)) * radius;
        const a = Math.abs(rad);
        const opacity = a <= fadeFrom ? 1 : Math.max(0, 1 - (a - fadeFrom) / (hideAt - fadeFrom));
        node.style.width = `${itemW}px`;
        node.style.transform = `translate(-50%, 0) translate(${x}px, ${y}px) rotate(${deg * 0.8}deg) scale(${1 - Math.min(Math.abs(deg), 60) / 300})`;
        node.style.opacity = String(opacity);
        node.style.zIndex = String(100 - Math.round(Math.abs(deg)));
        node.style.visibility = opacity === 0 ? "hidden" : "visible";
      });
    };

    const tick = () => {
      if (!dragging) {
        if (Math.abs(vel) > 0.0005) {
          t += vel;
          vel *= 0.94; // glide, then ease back to the slow turn
        } else if (!reduced && visible) {
          t += SPEED;
        }
      }
      t = ((t % N) + N) % N;
      layout();
      raf = requestAnimationFrame(tick);
    };

    const pxPerItem = () => geometry(el.clientWidth).spacing;
    const down = (e: PointerEvent) => {
      dragging = true;
      vel = 0;
      lastX = e.clientX;
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      const step = -dx / pxPerItem();
      t += step;
      vel = step;
    };
    const up = (e: PointerEvent) => {
      dragging = false;
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    };

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    layout();
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div
      ref={stage}
      aria-label="Our apps on Garmin watches and phone. Drag to turn."
      className="relative h-[200px] cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing sm:h-[260px] lg:h-[300px]"
      // feathered edges: devices fade out smoothly and are fully gone at both sides
      style={{
        maskImage: "linear-gradient(to right, transparent 0%, transparent 14%, #000 38%, #000 62%, transparent 86%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to right, transparent 0%, transparent 14%, #000 38%, #000 62%, transparent 86%, transparent 100%)",
      }}
    >
      {DEVICES.map((d, i) => (
        <div
          key={d.src}
          ref={(n) => {
            items.current[i] = n;
          }}
          className="absolute left-1/2 top-4 will-change-transform"
          style={{ width: 150 }}
        >
          {d.kind === "phone" ? (
            <div className="mx-auto w-[78%] rounded-[1.8rem] border-[5px] border-[#2a2a2a] bg-black p-1 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={d.src} alt={d.alt} draggable={false} className="w-full rounded-[1.4rem]" />
            </div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={d.src}
              alt={d.alt}
              draggable={false}
              className="mx-auto w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.85)]"
            />
          )}
        </div>
      ))}
    </div>
  );
}
