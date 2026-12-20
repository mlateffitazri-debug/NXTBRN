// The NXTBRN Digital product line. Facts are taken from each product's own
// live site (pathranger.nxtbrn.com, pacewars.app) or, for NavalRanger, its
// Connect IQ store listing (1.1.0 beta). AeroRadar: its store listing (1.0.0).

export type Product = {
  slug: "pathranger" | "pacewars" | "navalranger" | "aeroradar";
  name: string;
  tagline: string;
  category: string;
  summary: string;
  url?: string; // no public site yet → card shows urlLabel without a link
  urlLabel: string;
  logo: string;
  image: string; // watch mockup for cards
  accent: string; // tailwind text colour class for product accents
  stats: { value: string; label: string }[];
};

export const PRODUCTS: Product[] = [
  {
    slug: "pathranger",
    name: "PathRanger",
    tagline: "Own the terrain. No signal needed.",
    category: "Offline topo navigation · Garmin Connect IQ",
    summary:
      "PathRanger turns a Garmin watch into a military-grade topographic navigator: real contour maps, GPX routes, TrackBack, Malaysian grid references, a live beacon, SOS and a race screen for the whole field. Built for jungle ops, ridge lines and ultra trails.",
    url: "https://pathranger.nxtbrn.com",
    urlLabel: "pathranger.nxtbrn.com",
    logo: "/products/pathranger/logo.webp",
    image: "/products/pathranger/watch-nav.webp",
    accent: "text-amber-400",
    stats: [
      { value: "92", label: "map areas · Peninsular Malaysia" },
      { value: "20 m", label: "contours · 100 m index" },
      { value: "1:5k–500k", label: "true map scales" },
      { value: "50", label: "runners on one race screen" },
    ],
  },
  {
    slug: "pacewars",
    name: "PaceWars",
    tagline: "Run as one. Win as a team.",
    category: "Relay & ekiden race timing · Garmin",
    summary:
      "PaceWars turns runners' Garmin watches into a complete race system. Baton handoffs time themselves, the leaderboard updates live, and every team sees its final place on the wrist. Now anyone can host a real race, right in their own backyard.",
    url: "https://pacewars.app",
    urlLabel: "pacewars.app",
    logo: "/products/pacewars/logo-round.png",
    image: "/products/pacewars/3-your_turn.webp",
    accent: "text-red-500",
    stats: [
      { value: "0", label: "timing mats needed" },
      { value: "2", label: "race types: ekiden & relay" },
      { value: "20", label: "tokens per race" },
      { value: "RM20", label: "per race, tokens never expire" },
    ],
  },
  {
    slug: "navalranger",
    name: "NavalRanger",
    tagline: "Navigate by the stars. No signal needed.",
    category: "Celestial navigation · Garmin Connect IQ",
    summary:
      "NavalRanger turns a Garmin watch into an offline celestial navigator: a zenith sky map in a rotating compass bezel, a digital sextant that measures star altitudes with the watch's own sensors, sight reduction and a least-squares position fix. When GPS is lost or jammed, it keeps navigating by the stars.",
    urlLabel: "Free beta · Connect IQ",
    logo: "/products/navalranger/logo.webp",
    image: "/products/navalranger/watch-sky.webp",
    accent: "text-orange-400",
    stats: [
      { value: "57", label: "navigational stars + Polaris & Sun" },
      { value: "<0.01′", label: "almanac accuracy, computed on watch" },
      { value: "100%", label: "offline · GPS only a helper" },
      { value: "36", label: "Garmin watch models" },
    ],
  },
  {
    slug: "aeroradar",
    name: "AeroRadar",
    tagline: "See every plane overhead. Live on your wrist.",
    category: "Live aircraft radar · Garmin Connect IQ",
    summary:
      "AeroRadar turns a Garmin watch into a nearby-aircraft radar. A green sweep tags every plane and helicopter with callsign and flight level. Pick one to see its route, altitude, speed, where to look up in the sky and when it passes closest. Powered by open ADS-B data through your phone.",
    urlLabel: "Coming soon · Connect IQ",
    logo: "/products/aeroradar/logo.webp",
    image: "/products/aeroradar/watch-radar.webp",
    accent: "text-green-400",
    stats: [
      { value: "1–50 km", label: "auto-zoom radar range" },
      { value: "5 s", label: "live ADS-B refresh" },
      { value: "4", label: "screens: radar, route, cockpit, compass" },
      { value: "3 days", label: "free trial, then RM49 / month" },
    ],
  },
];
