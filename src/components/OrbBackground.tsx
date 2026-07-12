// Site-wide ambient orb layer: three large blurred glows roaming the
// viewport on slow looping paths, fixed behind all page content.
// Pure CSS transforms; static under prefers-reduced-motion.
export function OrbBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />
    </div>
  );
}
