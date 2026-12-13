"use client";

import { useAutoSlide } from "./useAutoSlide";

// A CSS iPad frame (landscape, aluminium edge, even black bezel, front camera
// on the long edge) that plays a fast slideshow of 1180x820 screenshots,
// sliding one to the next like IPhoneMockup.
export function IPadMockup({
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
    <div ref={ref} className={`relative w-full max-w-[600px] ${className}`}>
      {/* top buttons (power, volume) */}
      <span className="absolute -top-[3px] right-[9%] h-[3px] w-10 rounded-t bg-[#3a3a3c]" />
      <span className="absolute -right-[3px] top-[12%] h-10 w-[3px] rounded-r bg-[#3a3a3c]" />

      <div className="rounded-[1.6rem] bg-gradient-to-b from-[#4a4a4d] via-[#2c2c2e] to-[#1c1c1e] p-[3px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.95)]">
        <div className="relative rounded-[1.5rem] bg-black p-[3.2%]">
          {/* front camera */}
          <span className="absolute left-1/2 top-[1.6%] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#1d2a33] ring-1 ring-[#2c2c2e]" />
          <div className="relative aspect-[1180/820] overflow-hidden rounded-[0.7rem] bg-white">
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
                  width={1180}
                  height={820}
                  className="block h-full w-full shrink-0 object-cover object-top"
                  loading={i < 2 ? "eager" : "lazy"}
                />
              ))}
            </div>
            {/* page dots */}
            <div className="absolute inset-x-0 bottom-2 flex justify-center gap-1">
              {slides.map((src, i) => (
                <span
                  key={src}
                  className={`h-1.5 rounded-full bg-black/35 transition-all duration-300 ${
                    i === index ? "w-4 bg-black/65" : "w-1.5"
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
