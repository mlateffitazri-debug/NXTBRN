import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  Smartphone,
  Watch,
  Layers,
  Sparkles,
  Workflow,
} from "lucide-react";
import { Button, Container, Eyebrow } from "@/components/ui";
import { Hero3D } from "@/components/three/Scene3D";
import { PRODUCTS } from "@/lib/products";

const STACK = [
  "Web Apps",
  "Mobile Apps",
  "Garmin Connect IQ",
  "SaaS Platforms",
  "AI Systems",
  "Sports Tech",
  "Cloud & Realtime",
  "UI / UX",
];

const CAPABILITIES = [
  {
    icon: Watch,
    title: "Wearable & Sports Apps",
    text: "Watch apps for Garmin Connect IQ: navigation, race timing, live tracking and training tools that work where the signal does not.",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    text: "Android, iOS and Progressive Web Apps built around one clear job, fast on every phone.",
  },
  {
    icon: Globe,
    title: "Web Applications",
    text: "Control panels, dashboards, portals and live leaderboards that update in real time.",
  },
  {
    icon: Layers,
    title: "SaaS Platforms",
    text: "Accounts, payments, tokens and subscriptions, ready to sell from day one.",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Systems",
    text: "Assistants, automation and intelligent search woven into the product, not bolted on.",
  },
  {
    icon: Workflow,
    title: "Systems for Today",
    text: "Software shaped around how people work now, replacing spreadsheets and manual steps.",
  },
];

const PROCESS = [
  { step: "01", title: "Find the gap", text: "We look for what current apps do not do, and start there." },
  { step: "02", title: "Design the product", text: "Flows, screens and the smallest version worth shipping." },
  { step: "03", title: "Build & field-test", text: "Real devices, real users, real conditions, from the trail to the office." },
  { step: "04", title: "Launch & grow", text: "Store listings, payments, marketing and steady updates." },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden pt-28 md:pt-32">
        <div className="tech-grid pointer-events-none absolute inset-0 -z-10" />
        <Container className="grid items-center gap-6 lg:grid-cols-[1.05fr_1fr]">
          <div className="relative z-10 py-10 lg:py-24">
            <p className="hero-fade mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              Software & Apps Studio · Kuala Lumpur
            </p>
            <h1 className="text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              <span className="hero-line">
                <span className="hero-word" style={{ animationDelay: "0.05s" }}>Building</span>{" "}
                <span className="hero-word" style={{ animationDelay: "0.15s" }}>the</span>
              </span>
              <br />
              <span className="hero-line">
                <span className="hero-word text-accent" style={{ animationDelay: "0.25s" }}>next</span>{" "}
                <span className="hero-word" style={{ animationDelay: "0.35s" }}>apps.</span>
              </span>
            </h1>
            <p className="hero-fade mt-7 max-w-lg text-lg leading-relaxed text-muted" style={{ animationDelay: "0.5s" }}>
              NXTBRN Digital does not build ordinary software. We build apps that are different
              from the rest, and systems that answer what people need today, starting with sport.
            </p>
            <div className="hero-fade mt-10 flex flex-wrap gap-4" style={{ animationDelay: "0.65s" }}>
              <Button href="/products">
                Explore our apps <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/contact" variant="secondary">
                Start your project
              </Button>
            </div>
            <p className="hero-fade mt-10 font-mono text-xs text-muted/80" style={{ animationDelay: "0.8s" }}>
              <span className="text-accent">$</span> nxtbrn build --next{" "}
              <span className="caret">▍</span>
            </p>
          </div>

          <Hero3D className="-mx-6 h-[420px] sm:h-[520px] lg:mx-0 lg:h-[640px]" />
        </Container>

        {/* STACK MARQUEE */}
        <div className="relative mt-6 border-y border-line bg-surface/40 py-5 backdrop-blur">
          <div className="marquee flex w-max gap-12 whitespace-nowrap font-mono text-sm uppercase tracking-[0.2em] text-muted">
            {[...STACK, ...STACK].map((item, i) => (
              <span key={i} className="flex items-center gap-12">
                {item}
                <span className="text-accent">✦</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* STORY TEASER */}
      <section className="py-24 md:py-32">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <div data-reveal>
            <Eyebrow>Our Story</Eyebrow>
            <h2 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              A Malaysian tech studio with a <span className="text-accent">different</span> brain.
            </h2>
          </div>
          <div data-reveal-stagger className="space-y-6 text-lg leading-relaxed text-muted">
            <p>
              NXTBRN Digital started in Kuala Lumpur with one idea from our founder,{" "}
              <span className="text-paper">Lateffi Tazri</span>: the next great apps will not be
              copies of what already exists. They will be the pieces nobody has put together yet.
            </p>
            <p>
              That is what our logo is: a brain made of four puzzle pieces. Builders, marketers and
              corporate communication working as one, so every product is engineered, launched and
              explained properly.
            </p>
            <p>
              Our first chapter is sport. Two Garmin apps, PathRanger and PaceWars, built in
              Malaysia, running on wrists in the jungle, on the trail and at the start line.
            </p>
            <Link href="/about" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-paper">
              Read the full story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      {/* PRODUCTS */}
      <section className="border-t border-line py-24 md:py-32">
        <Container>
          <div data-reveal className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Our Apps</Eyebrow>
              <h2 className="max-w-2xl text-4xl font-bold tracking-tight md:text-5xl">
                Built in-house. Live on real wrists.
              </h2>
            </div>
            <Button href="/products" variant="secondary">
              All products
            </Button>
          </div>

          <div data-reveal-stagger className="grid gap-6 lg:grid-cols-2">
            {PRODUCTS.map((p) => (
              <article key={p.slug} className="glass-card group relative flex flex-col overflow-hidden rounded-3xl p-8 md:p-10">
                <div className="flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.logo} alt={`${p.name} logo`} className="h-16 w-16 rounded-2xl object-contain" />
                  <div>
                    <h3 className="text-2xl font-bold">{p.name}</h3>
                    <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted">{p.category}</p>
                  </div>
                </div>
                <p className={`mt-8 text-xl font-semibold ${p.accent}`}>{p.tagline}</p>
                <p className="mt-3 leading-relaxed text-muted">{p.summary}</p>
                <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
                  {p.stats.map((s) => (
                    <div key={s.label} className="bg-ink/90 p-4">
                      <dt className="font-heading text-2xl font-bold text-paper">{s.value}</dt>
                      <dd className="mt-1 text-xs text-muted">{s.label}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href={`/products/${p.slug}`}>
                    Discover {p.name} <ArrowRight className="h-4 w-4" />
                  </Button>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-semibold hover:border-accent hover:text-accent"
                  >
                    {p.urlLabel} <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* CAPABILITIES */}
      <section className="border-t border-line py-24 md:py-32">
        <Container>
          <div data-reveal className="mb-14 max-w-2xl">
            <Eyebrow>What We Build</Eyebrow>
            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
              From the wrist to the cloud.
            </h2>
            <p className="mt-5 text-lg text-muted">
              The same team that ships our own apps builds software for clients: one stack,
              end to end.
            </p>
          </div>
          <div data-reveal-stagger className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="group bg-ink p-8 transition-colors hover:bg-surface">
                <Icon className="h-7 w-7 text-accent transition-transform group-hover:-translate-y-1" strokeWidth={1.5} />
                <h3 className="mt-6 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* PROCESS */}
      <section className="border-t border-line py-24 md:py-32">
        <Container>
          <div data-reveal className="mb-14">
            <Eyebrow>How We Work</Eyebrow>
            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Four pieces. One product.</h2>
          </div>
          <ol data-reveal-stagger className="grid gap-6 md:grid-cols-4">
            {PROCESS.map((p) => (
              <li key={p.step} className="relative border-t-2 border-line pt-6 transition-colors hover:border-accent">
                <span className="font-mono text-sm text-accent">{p.step}</span>
                <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32">
        <Container>
          <div data-reveal className="cta-panel relative overflow-hidden rounded-[2rem] border border-line px-8 py-16 text-center md:px-16 md:py-24">
            <h2 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
              Have the next app in mind?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
              Tell us the idea. We will help you find the piece that makes it different, then build it.
            </p>
            <div className="mt-10 flex justify-center">
              <Button href="/contact">
                Talk to NXTBRN <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
