import type { Metadata } from "next";
import {
  Layers,
  Globe,
  Smartphone,
  Sparkles,
  Workflow,
  Palette,
  Watch,
  Compass,
  RefreshCw,
} from "lucide-react";
import { ArrowUpRight, Check } from "lucide-react";
import { Container, Eyebrow, PageHero } from "@/components/ui";
import { LaptopMockup } from "@/components/LaptopMockup";
import { IPadMockup } from "@/components/IPadMockup";

export const metadata: Metadata = {
  title: "Services",
  description:
    "From early-stage ideas to fully deployed digital platforms, NXTBRN Digital provides end-to-end product development services.",
};

// A real project shown under a service, played in a laptop mockup.
type Showcase = {
  name: string;
  tagline: string;
  summary: string;
  points: string[];
  slides: string[];
  packshot?: string; // product box image, shown in front of the laptop
};

const CREDORA: Showcase = {
  name: "Credora V4",
  tagline: "Secure Offline Financial Intelligence Workstation",
  summary:
    "An underwriting and financing-simulation platform for credit officers that runs fully offline and portable from a USB drive. It goes beyond a DSR calculator: survivability-first analysis checks whether an applicant can still cope after the financing is approved, with explainable decisions.",
  points: [
    "Survivability-first underwriting",
    "Modular decision engines",
    "Eligibility matrix & scenario stress tests",
    "Institution policy profiles & audit trail",
  ],
  slides: [1, 2, 3, 4].map((n) => `/work/credora-${n}.webp`),
  packshot: "/work/credora-box.webp",
};

// Our own Garmin apps, each on a different watch.
type WatchShot = { app: string; model: string; src: string; href?: string };

const WATCHES: WatchShot[] = [
  { app: "PathRanger", model: "Instinct 3", src: "/products/pathranger/watch-nav.webp", href: "https://pathranger.nxtbrn.com" },
  { app: "AraQibla", model: "fēnix 8", src: "/products/araqibla/fenix8-qibla.webp" },
  { app: "AraQibla", model: "Venu 4", src: "/products/araqibla/venu4-qibla.webp" },
  { app: "PaceWars", model: "Forerunner", src: "/products/pacewars/4-running.webp", href: "https://pacewars.app" },
  { app: "NavalRanger", model: "fēnix 8", src: "/products/navalranger/watch-sextant.webp", href: "/products" },
];

// LatiHunt (latihunt.app): our learning-game app, shown on an iPad. Screens are
// captured from the live app's free demo at iPad Air size (1180×820).
const LATIHUNT = {
  name: "LatiHunt",
  url: "https://latihunt.app",
  urlLabel: "latihunt.app",
  tagline: "Learning gamification",
  summary:
    "A learning game by Teacher Liana for kindergarten, Year 1 and PPKI pupils. Children learn through play and collect XP as they go. Built as a Progressive Web App that installs on iPad, Android tablets and phones.",
  points: [
    "Letter tracing & object matching",
    "BM, English, Maths & Science",
    "Colouring and free drawing",
    "PPKI special-education practice",
  ],
  slides: ["home", "subjects", "tracing", "matching", "colouring", "ppki"].map((n) => `/work/latihunt-${n}.webp`),
};

const SERVICES: {
  id: string;
  icon: typeof Layers;
  letter: string;
  title: string;
  description: string;
  examples: string[];
  deliverables?: string[];
  showcase?: Showcase;
  watches?: WatchShot[];
  tablets?: typeof LATIHUNT;
}[] = [
  {
    id: "saas",
    showcase: CREDORA,
    icon: Layers,
    letter: "A",
    title: "SaaS Development",
    description:
      "We build Software-as-a-Service platforms that customers can access through monthly or annual subscriptions.",
    examples: [
      "Learning platform",
      "CRM",
      "Project management system",
      "Booking system",
      "Membership platform",
      "Subscription platform",
      "Reporting dashboard",
      "Business management system",
    ],
    deliverables: [
      "Product planning",
      "User account system",
      "Subscription management",
      "Payment integration",
      "Admin dashboard",
      "Analytics",
      "Cloud deployment",
      "Maintenance",
    ],
  },
  {
    id: "web",
    icon: Globe,
    letter: "B",
    title: "Web Application Development",
    description:
      "We build modern, responsive web applications that work across desktop, tablet and mobile.",
    examples: [
      "Customer portal",
      "Employee portal",
      "Marketplace",
      "E-commerce system",
      "Digital dashboard",
      "Financial system",
      "Operations platform",
      "Internal management tools",
    ],
  },
  {
    id: "mobile",
    tablets: LATIHUNT,
    icon: Smartphone,
    letter: "C",
    title: "Mobile App Development",
    description:
      "We design and build mobile app experiences for Android, iOS and Progressive Web Apps.",
    examples: [
      "Consumer apps",
      "Education apps",
      "Productivity apps",
      "Booking apps",
      "Community apps",
      "Business apps",
    ],
  },
  {
    id: "wearable",
    watches: WATCHES,
    icon: Watch,
    letter: "D",
    title: "Wearable & Sports Apps",
    description:
      "We build watch apps for Garmin Connect IQ, the same way we built PathRanger and PaceWars: offline-first, battery-aware and tested in the field.",
    examples: [
      "Offline navigation",
      "Race and event timing",
      "Live tracking and beacons",
      "Training and pace tools",
      "Team and club apps",
      "Companion web panels",
    ],
  },
  {
    id: "ai",
    icon: Sparkles,
    letter: "E",
    title: "AI-Powered Solutions",
    description:
      "We help businesses use artificial intelligence to improve efficiency, user experience and decision-making.",
    examples: [
      "AI assistant",
      "AI customer support",
      "Document analysis",
      "Recommendation engine",
      "AI content generation",
      "AI tutor",
      "Data summarisation",
      "Intelligent search",
      "AI workflow automation",
    ],
  },
  {
    id: "automation",
    icon: Workflow,
    letter: "F",
    title: "Business Automation",
    description:
      "We automate manual and repetitive processes so teams can save time and reduce errors.",
    examples: [
      "Automated email",
      "Lead management",
      "Customer onboarding",
      "Report generation",
      "Invoice workflow",
      "Approval workflow",
      "Data synchronisation",
      "Notification system",
    ],
  },
  {
    id: "design",
    icon: Palette,
    letter: "G",
    title: "UI/UX Design",
    description:
      "We build digital experiences that are easy to use, consistent and aligned with user needs.",
    examples: [
      "User research",
      "Information architecture",
      "User flow",
      "Wireframe",
      "UI design",
      "Design system",
      "Interactive prototype",
      "Usability testing",
    ],
  },
  {
    id: "strategy",
    icon: Compass,
    letter: "H",
    title: "Product Strategy",
    description:
      "We help clients determine what product should be built before development begins.",
    examples: [
      "Idea validation",
      "Market research",
      "Competitor analysis",
      "Product positioning",
      "Feature prioritisation",
      "MVP planning",
      "Monetisation strategy",
      "Product roadmap",
    ],
  },
  {
    id: "transformation",
    icon: RefreshCw,
    letter: "I",
    title: "Digital Transformation",
    description:
      "We help organisations replace manual processes, spreadsheets or legacy systems with modern digital platforms.",
    examples: [
      "Paperless workflow",
      "Centralised dashboard",
      "Digital reporting",
      "User management",
      "Staff management",
      "Inventory management",
      "Customer management",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Build"
        title="End-to-end services for every stage of your product."
        description="From early-stage ideas to fully deployed digital platforms, NXTBRN Digital provides end-to-end product development services."
      />

      <section className="py-12 md:py-16">
        <Container className="space-y-10 lg:space-y-20">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                id={service.id}
                className="grid scroll-mt-28 gap-6 border-b border-line pb-10 last:border-none last:pb-0 md:grid-cols-[1fr_1.4fr] md:gap-10 lg:pb-20"
              >
                <div data-reveal>
                  <span className="font-heading text-sm font-semibold text-accent">
                    {service.letter}
                  </span>
                  <Icon className="mt-3 h-7 w-7 text-accent md:h-8 md:w-8" strokeWidth={1.5} />
                  <h2 className="mt-3 text-2xl font-semibold tracking-tight md:mt-4 md:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted md:mt-4 md:text-base">
                    {service.description}
                  </p>
                </div>

                <div data-reveal-stagger className="grid gap-5 sm:grid-cols-2 md:gap-8">
                  <div>
                    <Eyebrow>Examples</Eyebrow>
                    <ul className="flex flex-wrap gap-1.5 lg:block lg:space-y-2.5">
                      {service.examples.map((example) => (
                        <li key={example} className="flex items-start gap-2 rounded-full border border-line px-2.5 py-1 text-xs text-paper/90 lg:rounded-none lg:border-0 lg:p-0 lg:text-sm">
                          <span className="mt-2 hidden h-1 w-1 shrink-0 rounded-full bg-accent lg:block" />
                          {example}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {service.deliverables && (
                    <div>
                      <Eyebrow>Deliverables</Eyebrow>
                      <ul className="flex flex-wrap gap-1.5 lg:block lg:space-y-2.5">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2 rounded-full border border-line px-2.5 py-1 text-xs text-paper/90 lg:rounded-none lg:border-0 lg:p-0 lg:text-sm">
                            <span className="mt-2 hidden h-1 w-1 shrink-0 rounded-full bg-accent lg:block" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {service.tablets && (
                  <div
                    data-reveal
                    style={{ gridColumn: "1 / -1" }}
                    className="glass-card grid items-center gap-8 rounded-[2rem] p-6 md:p-12 lg:min-h-[34rem] lg:grid-cols-[0.9fr_1.1fr] lg:gap-14"
                  >
                    <div>
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted">
                        Mobile app · {service.tablets.tagline}
                      </p>
                      <h3 className="mt-3 font-heading text-2xl font-semibold tracking-tight md:mt-4 md:text-4xl">
                        {service.tablets.name}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted md:mt-4 md:text-base">{service.tablets.summary}</p>
                      <ul className="mt-6 hidden gap-3 sm:grid sm:grid-cols-2 md:mt-8">
                        {service.tablets.points.map((pt) => (
                          <li key={pt} className="flex gap-2.5 text-sm text-paper/90">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {pt}
                          </li>
                        ))}
                      </ul>
                      <a
                        href={service.tablets.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex items-center gap-2 rounded-xl border border-line px-5 py-3 text-sm font-semibold hover:border-paper/40 md:mt-9"
                      >
                        Visit {service.tablets.urlLabel} <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                    <div className="flex justify-center">
                      <IPadMockup slides={service.tablets.slides} alt={`${service.tablets.name} on an iPad`} />
                    </div>
                  </div>
                )}

                {service.watches && (
                  <div data-reveal style={{ gridColumn: "1 / -1" }} className="glass-card flex flex-col justify-center rounded-[2rem] p-6 md:p-12 lg:min-h-[34rem]">
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted">
                      Our Garmin apps · live on Connect IQ
                    </p>
                    <h3 className="mt-3 font-heading text-2xl font-semibold tracking-tight md:mt-4 md:text-4xl">
                      PathRanger, AraQibla, PaceWars &amp; NavalRanger
                    </h3>
                    <div className="mt-8 grid grid-cols-2 items-end gap-x-4 gap-y-8 md:mt-10 sm:grid-cols-3 md:grid-cols-5 md:gap-x-6">
                      {service.watches.map((w) => {
                        const body = (
                          <>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={w.src}
                              alt={`${w.app} on Garmin ${w.model}`}
                              loading="lazy"
                              className="mx-auto h-36 w-auto object-contain sm:h-44 drop-shadow-[0_24px_30px_rgba(0,0,0,0.85)] transition-transform duration-500 group-hover:-translate-y-1.5 md:h-56"
                            />
                            <p className="mt-5 text-center font-heading text-base font-semibold">{w.app}</p>
                            <p className="mt-1 text-center font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted">
                              Garmin {w.model}
                            </p>
                          </>
                        );
                        return w.href ? (
                          <a key={w.src} href={w.href} target="_blank" rel="noopener noreferrer" className="group block">
                            {body}
                          </a>
                        ) : (
                          <div key={w.src} className="group">
                            {body}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {service.showcase && (
                  <div
                    data-reveal
                    style={{ gridColumn: "1 / -1" }}
                    className="glass-card grid items-center gap-8 rounded-[2rem] p-6 md:p-12 lg:min-h-[34rem] lg:grid-cols-[0.9fr_1.1fr] lg:gap-14"
                  >
                    <div>
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted">
                        SaaS project · {service.showcase.tagline}
                      </p>
                      <h3 className="mt-3 font-heading text-2xl font-semibold tracking-tight md:mt-4 md:text-4xl">
                        {service.showcase.name}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted md:mt-4 md:text-base">{service.showcase.summary}</p>
                      <ul className="mt-6 hidden gap-3 sm:grid sm:grid-cols-2 md:mt-8">
                        {service.showcase.points.map((pt) => (
                          <li key={pt} className="flex gap-2.5 text-sm text-paper/90">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="relative flex justify-center sm:pl-[14%]">
                      <LaptopMockup
                        slides={service.showcase.slides}
                        alt={`${service.showcase.name} workstation screens`}
                      />
                      {service.showcase.packshot && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={service.showcase.packshot}
                          alt={`${service.showcase.name} retail box with USB drive`}
                          width={536}
                          height={785}
                          loading="lazy"
                          className="absolute -bottom-4 left-[2%] hidden w-[28%] drop-shadow-[0_24px_30px_rgba(0,0,0,0.85)] sm:block"
                        />
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </Container>
      </section>
    </>
  );
}
