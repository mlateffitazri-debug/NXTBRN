// Brain-puzzle mark extracted from the official NXTBRNLOGO.svg (Illustrator export).
// The original's #232323 pieces are rendered white here — the guideline's
// primary-on-black colorway — with the neon yellow pieces kept as the accent.
export const PIECES: { d: string; tone: "base" | "accent" }[] = [
  {
    tone: "base",
    d: "M346.9,650c-78.5-10.6-127-61-132.1-137.1c-1.8-26.9,4.9-52.3,18.8-75.6c1.8-3,5.9-6.4,9.1-6.5 c20.5-0.6,41.1-0.3,62.9-0.3c-5,29.7,2.1,54.8,24,74.5c15.1,13.6,33.2,19.6,53.5,18.3c45.6-2.9,72.2-38.2,69-92.1H520v56.9 c0,9.9-0.1,19.8,0,29.7c0.4,25.5,19.6,36.6,42.3,24.5c23.6-12.6,49.7,1.2,50.3,26.5c0.6,26.5-25.3,41.5-49.6,29.9 c-7.5-3.6-17.4-5.5-25.3-3.9c-12.4,2.4-17.6,12.5-17.6,27.6c-0.1,40.4-0.3,80.8,0.2,121.2c0.1,9.1-2.9,14.4-10.7,18.6 c-36.1,19.6-72.7,21-108.3,0.4c-35-20.2-53.7-51.3-54.2-92.3C346.8,663.8,346.9,657.2,346.9,650",
  },
  {
    tone: "base",
    d: "M629.1,388.3h-68c0-10.9,0-21.5,0-32c0-17.7,0.1-35.4,0-53.2c-0.2-27.1-18.9-38.3-43-25.7 c-12.9,6.8-25.5,6.2-37.2-2.3c-11.6-8.5-14.7-20.9-11.6-34.2c3-13.2,12.2-22.2,25.5-23.6c8-0.9,17.2,1.2,24.6,4.8 c22.1,10.7,41.5-0.2,41.6-24.8c0.3-40,0.4-80-0.2-119.9c-0.1-9.7,3.5-14.9,11.5-19.4c73.1-41.3,162.1,10.7,161.7,94.7 c0,5.7,0,11.4,0,18.1c32,3,60.5,14.1,84.8,35.6c48.2,42.7,61.4,116.2,30.9,172.7c-3.7,6.9-7.7,10.3-16.2,10 c-18.9-0.7-37.8-0.2-58.2-0.2c5.2-31.6-3-57.9-27.7-77.6c-15.1-12-32.7-17.1-52-15.5C660,298.8,620.6,331.3,629.1,388.3",
  },
  {
    tone: "accent",
    d: "M562.6,644.2c28.7,4,52.9-2.4,72.1-22.9c13.5-14.4,20.5-31.6,20.5-51.5c0-45.6-31-71.4-92.5-75.5 c0-19.4-0.2-38.9,0.4-58.5c0.1-1.7,6.1-4.4,9.4-4.5c25.1-0.4,50.3-1.5,75.4,0.1c25.9,1.7,41.5-24.8,27.2-45.2 c-9.7-13.8-5.3-31,6.9-41.1c11.7-9.7,29.4-9.6,41,0.3c11.6,9.8,14.2,26.7,6.4,41.7c-12.6,24.1-0.6,43.9,26.7,44 c25.5,0.1,51.1,0.2,76.6-0.1c6.9-0.1,11.2,1.7,14.8,8.1c49.1,84.9-5.2,196.4-102.5,209.4c-8.8,1.2-13,3.3-12.1,13.5 c5.3,62.8-44.5,109.7-99.3,113.8c-23.8,1.8-45.7-4-65.6-17.2c-2.4-1.6-5.4-4.9-5.4-7.5C562.5,716,562.6,680.7,562.6,644.2",
  },
  {
    tone: "accent",
    d: "M348.3,169.7c0-12.5-1.4-24.2,0.2-35.4c11-73.6,97.7-113.6,160.8-74.4c4.2,2.6,8.7,8.5,8.8,13 c0.7,32.1,0.4,64.3,0.3,96.4c0,1.6-0.6,3.1-0.9,4.6c-59.3,1.5-93.3,30.5-91.8,77.9c1.5,46.1,36.9,74.2,92.7,72.3 c0,19.3,0.4,38.6-0.5,57.8c-0.1,2.3-6.8,6-10.5,6.1c-25.1,0.5-50.3,0.2-75.4,0.3c-27.4,0.2-38.8,19.7-26.1,44.2 c7.8,14.9,5,31.5-6.9,41.5c-11.2,9.4-29.9,9.4-41.1-0.1c-11.8-10-14.5-26.5-6.7-41.5c12.7-24.3,1-43.8-26.5-44 c-25.1-0.2-50.3-0.4-75.4,0.2c-9.3,0.2-14-3.4-18.1-11.3c-45.9-87.1,10-193.8,108-205.6C341.7,171.1,344,170.5,348.3,169.7",
  },
];

// Tight bounding box of the four mark pieces within the original 1080x1080 artboard.
export const MARK_VIEWBOX = "214.5 43.5 651.5 733.9";

export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox={MARK_VIEWBOX}
      className={className}
      role="img"
      aria-label="NXTBRN Digital"
    >
      {PIECES.map((piece, i) => (
        <path
          key={i}
          d={piece.d}
          fill={piece.tone === "accent" ? "var(--color-accent)" : "#ffffff"}
        />
      ))}
    </svg>
  );
}

// Horizontal lockup: the official mark beside the official NXTBRN DIGITAL
// wordmark (vector paths cropped from Main Folder/NXTBRNLOGO.ai).
export function Logo({
  className = "",
  markClassName = "h-9 w-9",
  wordmarkClassName = "h-7 w-auto",
}: {
  className?: string;
  markClassName?: string;
  wordmarkClassName?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark className={markClassName} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/nxtbrn-wordmark-white.svg"
        alt="NXTBRN Digital"
        width={1310}
        height={254}
        className={wordmarkClassName}
      />
    </span>
  );
}
