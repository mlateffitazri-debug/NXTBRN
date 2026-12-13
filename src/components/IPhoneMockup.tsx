"use client";

import { useAutoSlide } from "./useAutoSlide";

// A CSS iPhone frame (titanium edge, Dynamic Island, side buttons) that
// plays a fast slideshow of 390x844 screenshots, sliding one to the next.
// It only runs while on screen, and stays on the first slide under
// prefers-reduced-motion.
export function IPhoneMockup({
  slides,
  alt,
  statusBg = "#ffffff",
  interval = 1400,
  className = "",
}: {
  slides: string[];
  alt: string;
  statusBg?: string;
  interval?: number;
  className?: string;
}) {
  const { ref, index } = useAutoSlide<HTMLDivElement>(slides.length, interval);

  return (
    <div ref={ref} className={`relative w-[var(--phone-w)] shrink-0 ${className}`}>
      {/* side buttons */}
      <span className="absolute -left-[3px] top-[18%] h-6 w-[3px] rounded-l bg-[#3a3a3c]" />
      <span className="absolute -left-[3px] top-[27%] h-10 w-[3px] rounded-l bg-[#3a3a3c]" />
      <span className="absolute -left-[3px] top-[37%] h-10 w-[3px] rounded-l bg-[#3a3a3c]" />
      <span className="absolute -right-[3px] top-[30%] h-14 w-[3px] rounded-r bg-[#3a3a3c]" />

      <div className="rounded-[2.4rem] bg-gradient-to-b from-[#4a4a4d] via-[#2c2c2e] to-[#1c1c1e] p-[3px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.95)]">
        <div className="relative overflow-hidden rounded-[2.25rem] bg-black p-[7px]">
          <div className="relative overflow-hidden rounded-[1.85rem]" style={{ background: statusBg }}>
            {/* iOS status bar, so the Dynamic Island never covers the page */}
            <div className="flex h-[34px] items-center justify-between px-5 pt-0.5 text-[10px] font-semibold text-black">
              <span>9:41</span>
              <span className="flex items-center gap-1">
                <svg width="13" height="8" viewBox="0 0 16 10" fill="currentColor" aria-hidden="true">
                  <rect x="0" y="7" width="3" height="3" rx="0.5" />
                  <rect x="4.3" y="5" width="3" height="5" rx="0.5" />
                  <rect x="8.6" y="2.5" width="3" height="7.5" rx="0.5" />
                  <rect x="12.9" y="0" width="3" height="10" rx="0.5" />
                </svg>
                <svg width="18" height="9" viewBox="0 0 22 11" fill="none" aria-hidden="true">
                  <rect x="0.5" y="0.5" width="18" height="10" rx="2.5" stroke="currentColor" opacity="0.4" />
                  <rect x="2" y="2" width="15" height="7" rx="1.5" fill="currentColor" />
                  <rect x="19.5" y="3.5" width="1.5" height="4" rx="0.75" fill="currentColor" opacity="0.4" />
                </svg>
              </span>
            </div>

            {/* sliding screens */}
            <div className="relative aspect-[390/844] overflow-hidden">
              <div
                className="flex h-full transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: `translateX(-${index * 100}%)` }}
              >
                {slides.map((src, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={src}
                    src={src}
                    alt={i === 0 ? alt : ""}
                    aria-hidden={i !== 0}
                    width={390}
                    height={844}
                    className="block h-full w-full shrink-0 object-cover object-top"
                    loading={i < 2 ? "eager" : "lazy"}
                  />
                ))}
              </div>
            </div>

            {/* Dynamic Island */}
            <span className="absolute left-1/2 top-[8px] h-[20px] w-[68px] -translate-x-1/2 rounded-full bg-black" />
            {/* page dots */}
            <div className="absolute inset-x-0 bottom-2.5 flex justify-center gap-1">
              {slides.map((src, i) => (
                <span
                  key={src}
                  className={`h-1.5 rounded-full bg-black/40 transition-all duration-300 ${
                    i === index ? "w-4 bg-black/70" : "w-1.5"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
