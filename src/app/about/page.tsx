import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Code2, Megaphone, MessagesSquare, MapPin } from "lucide-react";
import { Button, Container } from "@/components/ui";
import { LogoMark } from "@/components/Logo";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story of NXTBRN Digital: a software and apps studio from Kuala Lumpur, founded by Lateffi Tazri, building the next apps, starting with sport.",
};

const STATS = [
  { value: "4", label: "Garmin apps of our own" },
  { value: "4", label: "Client websites live" },
  { value: "1", label: "Offline SaaS platform" },
  { value: "KL", label: "Kuala Lumpur, Malaysia" },
];

const CHAPTERS = [
  {
    no: "01",
    title: "The spark",
    text: "Founder Lateffi Tazri saw too many apps built the same way. The question was never how to build another app, but what app nobody has built yet.",
  },
  {
    no: "02",
    title: "The name",
    text: "NXTBRN reads as Next Brain: thinking one step ahead, for apps that stand apart and systems that fit what people need today.",
  },
  {
    no: "03",
    title: "Sport first",
    text: "PathRanger, PaceWars, AraQibla and NavalRanger went where phones fail: offline topo, relay racing, prayer direction and star navigation at sea, right on the wrist.",
  },
  {
    no: "04",
    title: "What comes next",
    text: "No signal, small screens, live results. That standard now goes into every app and system we build, for us and for clients.",
  },
];

const TEAM = [
  { icon: Code2, title: "Builders", text: "Design, code and field-test across watch, mobile, web and cloud." },
  { icon: Megaphone, title: "Marketers", text: "Take each product to its users, from store listing to race day." },
  { icon: MessagesSquare, title: "Corporate Communication", text: "Clear, honest talk with partners, clients and the community." },
];

const BUILT = [
  { src: "/products/pathranger/watch-topo.webp", label: "PathRanger", href: "https://pathranger.nxtbrn.com" },
  { src: "/products/araqibla/venu4-qibla.webp", label: "AraQibla", href: "/services#wearable" },
  { src: "/products/pacewars/3-your_turn.webp", label: "PaceWars", href: "https://pacewars.app" },
  { src: "/work/credora-box.webp", label: "Credora V4", href: "/services#saas" },
];

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-paper/80">
      {children}
    </span>
  );
}

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="pt-28 md:pt-40">
        <Container className="text-center">
          <div className="hero-fade">
            <Pill>About NXTBRN · Kuala Lumpur</Pill>
          </div>
          <h1 className="mx-auto mt-6 max-w-4xl font-heading text-[2.6rem] font-light leading-[1.05] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
            <span className="hero-fade inline-block glow-white" style={{ animationDelay: "0.05s" }}>
              A different brain
            </span>
            <br />
            <span className="hero-fade inline-block pb-2 glow-text" style={{ animationDelay: "0.2s" }}>
              for the next apps.
            </span>
          </h1>
          <p
            className="hero-fade mx-auto mt-5 max-w-2xl leading-relaxed text-muted md:mt-6 md:text-lg"
            style={{ animationDelay: "0.35s" }}
          >
            NXTBRN Digital is a Malaysian software and apps studio. We do not do ordinary builds: we
            make apps that stand apart, and systems that fit what people need right now.
          </p>
        </Container>
      </section>

      {/* STATS */}
      <section className="pt-10 md:pt-16">
        <Container>
          <dl
            data-reveal-stagger
            className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4"
          >
            {STATS.map((s) => (
              <div key={s.label} className="bg-ink p-5 text-center md:p-8">
                <dt className="font-heading text-3xl font-semibold text-accent md:text-5xl">{s.value}</dt>
                <dd className="mt-1.5 text-xs text-muted md:mt-2 md:text-sm">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* MISSION */}
      <section className="py-12 md:py-16">
        <Container className="text-center">
          <div data-reveal>
            <Pill>Mission</Pill>
            <p className="mx-auto mt-6 max-w-4xl font-heading text-2xl font-light leading-snug tracking-tight md:text-4xl">
              Building the <span className="glow-text">next apps</span>: not ordinary builds, but apps
              that are <span className="font-semibold text-paper">different from the rest</span>, and
              systems that help with what people need <span className="font-semibold text-paper">today</span>.
            </p>
          </div>
        </Container>
      </section>

      {/* STORY */}
      <section className="border-t border-line py-12 md:py-16">
        <Container>
          <div data-reveal className="mb-8 text-center md:mb-10">
            <Pill>Our Story</Pill>
            <h2 className="mt-5 font-heading text-3xl font-light tracking-[-0.02em] md:text-5xl">
              How NXTBRN <span className="glow-text">came to be</span>.
            </h2>
          </div>
          <ol data-reveal-stagger className="grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-4">
            {CHAPTERS.map((c) => (
              <li key={c.no} className="glass-card rounded-2xl p-5 md:p-6">
                <span className="font-mono text-sm text-accent">{c.no}</span>
                <h3 className="mt-3 font-heading text-lg font-semibold md:text-xl">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* LOGO + PEOPLE (bento) */}
      <section className="border-t border-line py-12 md:py-16">
        <Container>
          <div data-reveal className="mb-8 text-center md:mb-10">
            <Pill>The People</Pill>
            <h2 className="mt-5 font-heading text-3xl font-light tracking-[-0.02em] md:text-5xl">
              Four pieces. <span className="glow-text">One brain.</span>
            </h2>
          </div>

          <div className="grid gap-3 md:grid-cols-6 md:gap-4">
            {/* logo */}
            <div data-reveal className="glass-card flex flex-col rounded-3xl p-6 md:col-span-3 md:p-8 lg:col-span-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/nxtbrn-logo-white.svg"
                alt="NXTBRN Digital official logo"
                className="mx-auto h-28 w-auto md:h-36"
              />
              <h3 className="mt-6 font-heading text-lg font-semibold">The logo</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                A brain of four puzzle pieces: idea, design, engineering and launch, locked together.
                The <span className="text-accent">neon</span> pieces are the part that is next.
              </p>
            </div>

            {/* founder */}
            <div data-reveal className="glass-card flex flex-col rounded-3xl p-6 md:col-span-3 md:p-8 lg:col-span-2">
              <LogoMark className="h-9 w-9" />
              <p className="mt-6 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-muted">Founder</p>
              <h3 className="mt-1.5 font-heading text-2xl font-semibold md:text-3xl">Lateffi Tazri</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Founded NXTBRN Digital to build the apps that did not exist yet: different, practical
                and made for the real world.
              </p>
              <p className="mt-auto flex items-center gap-2 pt-6 text-sm text-paper/80">
                <MapPin className="h-4 w-4 text-accent" /> Kuala Lumpur, Malaysia
              </p>
            </div>

            {/* team */}
            <div data-reveal className="glass-card rounded-3xl p-6 md:col-span-6 md:p-8 lg:col-span-2">
              <h3 className="font-heading text-lg font-semibold">A team for every piece</h3>
              <ul className="mt-4 space-y-4">
                {TEAM.map(({ icon: Icon, title, text }) => (
                  <li key={title} className="flex gap-3">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} />
                    <div>
                      <p className="text-sm font-semibold">{title}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-muted">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* WHAT WE'VE BUILT */}
      <section className="border-t border-line py-12 md:py-16">
        <Container>
          <div data-reveal className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-12">
            <div>
              <Pill>So Far</Pill>
              <h2 className="mt-5 font-heading text-3xl font-light tracking-[-0.02em] md:text-5xl">
                What we have <span className="glow-text">built</span>.
              </h2>
            </div>
            <Link href="/work" className="inline-flex items-center gap-2 text-sm font-semibold hover:text-accent">
              Client work <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div data-reveal-stagger className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {BUILT.map((b) => (
              <Link
                key={b.label}
                href={b.href}
                {...(b.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="glass-card group flex flex-col items-center rounded-2xl p-5 transition-colors hover:border-paper/30 md:p-6"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={b.src}
                  alt={b.label}
                  loading="lazy"
                  className="h-28 w-auto object-contain drop-shadow-[0_20px_26px_rgba(0,0,0,0.85)] transition-transform duration-500 group-hover:-translate-y-1 md:h-40"
                />
                <p className="mt-4 font-heading text-sm font-semibold md:text-base">{b.label}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="pb-12 md:pb-20">
        <Container>
          <div
            data-reveal
            className="cta-panel flex flex-col items-center gap-5 rounded-[2rem] border border-line px-6 py-10 text-center md:px-10 md:py-16"
          >
            <h2 className="font-heading text-3xl font-light tracking-[-0.02em] md:text-5xl">
              Have the next app <span className="glow-text">in mind?</span>
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              <Button href="/contact" className="!rounded-xl">
                Talk to NXTBRN <ArrowRight className="h-4 w-4" />
              </Button>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold hover:text-accent"
              >
                Our apps <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
