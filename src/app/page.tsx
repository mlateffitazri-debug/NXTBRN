import Link from "next/link";
import { ArrowRight, ArrowUpRight, Watch, Smartphone, Globe, Sparkles } from "lucide-react";
import { Button, Container } from "@/components/ui";
import { DeviceShowcase } from "@/components/DeviceShowcase";
import { PRODUCTS } from "@/lib/products";
import { ClientWorkGrid } from "@/components/ClientWork";

const ROWS = [
  {
    icon: Watch,
    title: "Wearable & Sports Apps",
    text: "Garmin Connect IQ apps that work where the signal does not: offline topo navigation, relay race timing, live beacons and race screens.",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    text: "Android, iOS and Progressive Web Apps built around one clear job, fast on every phone and ready for the stores.",
  },
  {
    icon: Globe,
    title: "Web Apps & SaaS",
    text: "Control panels, dashboards and live leaderboards, with accounts, payments and tokens ready to sell from day one.",
  },
  {
    icon: Sparkles,
    title: "AI & Smart Systems",
    text: "Assistants, automation and intelligent search woven into the product: systems that fit how people work today.",
  },
];

const PROCESS = [
  { step: "01", title: "Find the gap", text: "We look for what current apps do not do, and start there." },
  { step: "02", title: "Design the product", text: "Flows, screens and the smallest version worth shipping." },
  { step: "03", title: "Build & field-test", text: "Real devices, real users, real conditions, from the trail to the office." },
  { step: "04", title: "Launch & grow", text: "Store listings, payments, marketing and steady updates." },
];

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-paper/80">
      {children}
    </span>
  );
}

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden pt-28 md:pt-36">
        <Container className="text-center">
          <div className="hero-fade">
            <Pill>Software & Apps Studio · Kuala Lumpur</Pill>
          </div>
          <h1 className="mx-auto mt-6 max-w-5xl font-heading text-[3.4rem] font-light leading-[1.02] tracking-[-0.03em] sm:text-7xl lg:text-[6.5rem]">
            <span className="hero-fade inline-block glow-white" style={{ animationDelay: "0.05s" }}>
              Building the
            </span>
            <br />
            <span className="hero-fade inline-block pb-2 glow-text" style={{ animationDelay: "0.2s" }}>
              next apps.
            </span>
          </h1>
          <p
            className="hero-fade mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted"
            style={{ animationDelay: "0.4s" }}
          >
            NXTBRN Digital does not do ordinary builds. We make apps that stand apart from the rest,
            and systems that fit what people need today, starting with sport.
          </p>
          <div className="hero-fade mt-8 flex flex-wrap justify-center gap-3" style={{ animationDelay: "0.55s" }}>
            <Button href="/products" className="!rounded-xl">
              Explore our apps <ArrowRight className="h-4 w-4" />
            </Button>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-paper hover:text-accent"
            >
              Start a project <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <p className="hero-fade mt-6 text-sm text-muted" style={{ animationDelay: "0.7s" }}>
            Live on Garmin: <span className="text-paper">PathRanger</span> ·{" "}
            <span className="text-paper">PaceWars</span> ·{" "}
            <span className="text-paper">NavalRanger</span>
          </p>
        </Container>

        <div className="hero-fade mt-8 md:mt-10" style={{ animationDelay: "0.8s" }}>
          <DeviceShowcase />
        </div>
      </section>

      {/* WHY / FEATURE ROWS */}
      <section className="pb-12 pt-8 md:pb-16 md:pt-12 lg:pb-20">
        <Container>
          <div data-reveal className="mb-8 text-center md:mb-10">
            <Pill>Why NXTBRN</Pill>
            <h2 className="mt-6 font-heading text-4xl font-light leading-tight tracking-[-0.02em] md:text-5xl">
              <span className="glow-white">Different apps.</span>
              <br />
              <span className="glow-text">Built for today.</span>
            </h2>
          </div>

          <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {ROWS.map(({ icon: Icon, title, text }) => (
              <div key={title} data-reveal className="bg-ink p-6 md:p-8">
                <Icon className="h-6 w-6 text-accent" strokeWidth={1.4} />
                <h3 className="mt-4 font-heading text-lg font-semibold tracking-tight md:text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* STORY */}
      <section className="py-12 md:py-16 lg:py-20">
        <Container>
          <div
            data-reveal
            className="glass-card grid items-center gap-6 overflow-hidden rounded-[2rem] p-6 md:grid-cols-[auto_1fr] md:gap-12 md:p-10 lg:p-12"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/nxtbrn-logo-white.svg"
              alt="NXTBRN Digital logo: a brain of four puzzle pieces"
              className="mx-auto h-28 w-auto md:h-44 lg:h-52"
            />
            <div>
              <Pill>Our Story</Pill>
              <h2 className="mt-4 font-heading text-3xl font-light leading-tight tracking-[-0.02em] md:text-4xl">
                A Malaysian tech studio with a <span className="glow-text">different brain</span>.
              </h2>
              <div className="mt-4 space-y-3 leading-relaxed text-muted">
                <p>
                  NXTBRN Digital started in Kuala Lumpur with one idea from our founder,{" "}
                  <span className="text-paper">Lateffi Tazri</span>: the next great apps will not be copies
                  of what already exists. They will be the pieces nobody has put together yet.
                </p>
                <p className="hidden sm:block">
                  That is our logo: a brain of four puzzle pieces. Builders, marketers and corporate
                  communication working as one, so every product is engineered, launched and explained
                  properly.
                </p>
              </div>
              <Link
                href="/about"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-paper hover:text-accent"
              >
                Read the full story <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* PRODUCTS */}
      <section className="border-t border-line py-12 md:py-16 lg:py-20">
        <Container>
          <div data-reveal className="mb-8 text-center md:mb-10">
            <Pill>In-house Apps</Pill>
            <h2 className="mt-6 font-heading text-4xl font-light tracking-[-0.02em] md:text-5xl">
              Built in-house. Live on real wrists.
            </h2>
          </div>

          <div data-reveal-stagger className="grid gap-4 md:grid-cols-2 md:gap-6">
            {PRODUCTS.map((p) => {
              const Card = p.url ? "a" : "div";
              return (
              <Card
                key={p.slug}
                {...(p.url ? { href: p.url, target: "_blank", rel: "noopener noreferrer" } : {})}
                className="glass-card group relative grid grid-cols-[1fr_auto] items-center gap-4 overflow-hidden rounded-3xl p-5 transition-colors hover:border-paper/25 sm:p-6 md:last:odd:col-span-2 lg:p-8"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.logo} alt="" className="h-10 w-10 rounded-xl object-contain lg:h-12 lg:w-12" />
                    <h3 className="font-heading text-xl font-semibold lg:text-2xl">{p.name}</h3>
                  </div>
                  <p className="mt-3 font-mono text-[0.62rem] uppercase tracking-[0.15em] text-muted">{p.category}</p>
                  <p className={`mt-2 font-medium lg:text-lg ${p.accent}`}>{p.tagline}</p>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{p.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-paper group-hover:text-accent">
                    {p.urlLabel} {p.url && <ArrowUpRight className="h-4 w-4" />}
                  </span>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.image}
                  alt={`${p.name} on a Garmin watch`}
                  loading="lazy"
                  className="w-[110px] drop-shadow-[0_24px_30px_rgba(0,0,0,0.85)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-3deg] sm:w-[140px] lg:w-[170px]"
                />
              </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* CLIENT WORK (kept apart from the in-house apps) */}
      <section className="border-t border-line py-12 md:py-16 lg:py-20">
        <Container>
          <div data-reveal className="mb-8 text-center md:mb-10">
            <Pill>Client Work</Pill>
            <h2 className="mt-6 font-heading text-4xl font-light tracking-[-0.02em] md:text-5xl">
              Built for clients. <span className="glow-text">Made to convert.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted md:mt-5 md:text-lg">
              Beyond our own apps, we build web products for clients: lead funnels, brand sites and
              corporate websites.
            </p>
          </div>
          <ClientWorkGrid />
          <div className="mt-8 text-center">
            <Link href="/work" className="inline-flex items-center gap-2 text-sm font-semibold text-paper hover:text-accent">
              See all client work <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      {/* PROCESS */}
      <section className="border-t border-line py-12 md:py-16 lg:py-20">
        <Container>
          <div data-reveal className="mb-8 text-center md:mb-10">
            <Pill>How We Work</Pill>
            <h2 className="mt-6 font-heading text-4xl font-light tracking-[-0.02em] md:text-5xl">
              Four pieces. One product.
            </h2>
          </div>
          <ol data-reveal-stagger className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line grid-cols-2 md:grid-cols-4">
            {PROCESS.map((p) => (
              <li key={p.step} className="bg-ink p-5 md:p-8">
                <span className="font-mono text-sm text-accent">{p.step}</span>
                <h3 className="mt-3 font-heading text-base font-semibold md:mt-4 md:text-xl">{p.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted md:mt-2 md:text-sm">{p.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16 lg:py-20">
        <Container className="text-center">
          <div data-reveal>
            <h2 className="mx-auto max-w-3xl font-heading text-4xl font-light leading-tight tracking-[-0.02em] md:text-5xl">
              <span className="glow-white">Have the next app</span>
              <br />
              <span className="glow-text">in mind?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted md:text-lg">
              Tell us the idea. We will help you find the piece that makes it different, then build it.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button href="/contact" className="!rounded-xl">
                Talk to NXTBRN <ArrowRight className="h-4 w-4" />
              </Button>
              <a
                href="mailto:hello@nxtbrn.com"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold hover:text-accent"
              >
                hello@nxtbrn.com <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
