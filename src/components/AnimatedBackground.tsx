// Ambient background motion: two blurred neon glow orbs drifting slowly plus
// faint puzzle pieces from the logo floating through the hero. Pure CSS
// transforms (GPU-friendly), disabled under prefers-reduced-motion.
const PIECE_D =
  "M348.3,169.7c0-12.5-1.4-24.2,0.2-35.4c11-73.6,97.7-113.6,160.8-74.4c4.2,2.6,8.7,8.5,8.8,13 c0.7,32.1,0.4,64.3,0.3,96.4c0,1.6-0.6,3.1-0.9,4.6c-59.3,1.5-93.3,30.5-91.8,77.9c1.5,46.1,36.9,74.2,92.7,72.3 c0,19.3,0.4,38.6-0.5,57.8c-0.1,2.3-6.8,6-10.5,6.1c-25.1,0.5-50.3,0.2-75.4,0.3c-27.4,0.2-38.8,19.7-26.1,44.2 c7.8,14.9,5,31.5-6.9,41.5c-11.2,9.4-29.9,9.4-41.1-0.1c-11.8-10-14.5-26.5-6.7-41.5c12.7-24.3,1-43.8-26.5-44 c-25.1-0.2-50.3-0.4-75.4,0.2c-9.3,0.2-14-3.4-18.1-11.3c-45.9-87.1,10-193.8,108-205.6C341.7,171.1,344,170.5,348.3,169.7";

function Piece({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="150 20 420 440"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d={PIECE_D} fill="currentColor" />
    </svg>
  );
}

export function AnimatedBackground() {
  return (
    <div className="anim-bg pointer-events-none absolute inset-0 overflow-hidden">
      {/* Glow orbs */}
      <div className="anim-orb anim-orb-a absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full" />
      <div className="anim-orb anim-orb-b absolute -left-56 top-1/3 h-[28rem] w-[28rem] rounded-full" />

      {/* Drifting puzzle pieces */}
      <Piece className="anim-piece anim-piece-a absolute right-[12%] top-[18%] h-24 w-24 text-accent" />
      <Piece className="anim-piece anim-piece-b absolute right-[28%] top-[58%] h-16 w-16 text-paper" />
      <Piece className="anim-piece anim-piece-c absolute left-[6%] top-[68%] h-20 w-20 text-accent" />
    </div>
  );
}
