"use client";

import { useAutoSlide } from "./useAutoSlide";

// A CSS MacBook-style laptop (thin bezel, camera, aluminium base with a
// thumb notch) that plays a fast slideshow of 1440x900 desktop screenshots.
export function LaptopMockup({
  slides,
  alt,
  interval = 1400,
  className = "",
}: {
  slides: string[];
  alt: string;
  interval?: number;
  className?: string;
}) {
  const { ref, index } = useAutoSlide<HTMLDivElement>(slides.length, interval);

  return (
    <div ref={ref} className={`w-full max-w-[640px] ${className}`}>
      {/* lid */}
      <div className="mx-auto w-[88%] rounded-t-[1.1rem] bg-gradient-to-b from-[#3a3a3d] to-[#1f1f21] p-[2px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.95)]">
        <div className="relative rounded-t-[1rem] bg-black px-[2.2%] pb-[2.2%] pt-[3%]">
          <span className="absolute left-1/2 top-[1.1%] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#1d2a33] ring-1 ring-[#2c2c2e]" />
          <div className="relative aspect-[1440/900] overflow-hidden rounded-[3px] bg-white">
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
                  width={1440}
                  height={900}
                  className="block h-full w-full shrink-0 object-cover object-top"
                  loading={i < 2 ? "eager" : "lazy"}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* base */}
      <div className="relative h-3.5 rounded-b-[0.9rem] rounded-t-[2px] bg-gradient-to-b from-[#d0d0d4] via-[#9c9ca1] to-[#5e5e62] shadow-[0_18px_30px_-12px_rgba(0,0,0,0.9)]">
        <span className="absolute left-1/2 top-0 h-1.5 w-[16%] -translate-x-1/2 rounded-b-md bg-[#77777c]" />
      </div>
      {/* page dots */}
      <div className="mt-5 flex justify-center gap-1.5">
        {slides.map((src, i) => (
          <span
            key={src}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? "w-4 bg-paper/70" : "w-1.5 bg-paper/25"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
