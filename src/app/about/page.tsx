import type { Metadata } from "next";
import { ArrowRight, Code2, Megaphone, MessagesSquare, MapPin } from "lucide-react";
import { Button, Container, Eyebrow, PageHero } from "@/components/ui";
import { LogoMark } from "@/components/Logo";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story of NXTBRN Digital: a software and apps studio from Kuala Lumpur, founded by Lateffi Tazri, building the next apps, starting with sport.",
};

const CHAPTERS = [
  {
    no: "01",
    title: "The spark",
    text: "NXTBRN Digital began in Kuala Lumpur with founder Lateffi Tazri and a simple frustration: too many apps are built the same way, solving the same problems in the same order. The question was never “how do we build another app?” but “what is the app nobody has built yet?”",
  },
  {
    no: "02",
    title: "The name",
    text: "NXTBRN reads as Next Brain. It is a promise to think one step ahead: to build apps that are different from the rest, and systems that serve what people actually need today rather than what was needed ten years ago.",
  },
  {
    no: "03",
    title: "The first arena: sport",
    text: "Our first products went where phones fail and the stakes are real. PathRanger brings offline topographic navigation to Garmin watches for jungle, ridge and ultra trail. PaceWars turns those same watches into a full relay and ekiden race system, so anyone can host a real race.",
  },
  {
    no: "04",
    title: "What comes next",
    text: "Sport taught us to build for the hardest conditions: no signal, small screens, tired hands, live results. That standard now goes into every app and system we build, for our own brand and for our clients.",
  },
];

const TEAM = [
  {
    icon: Code2,
    title: "Builders",
    text: "Engineers who design, code and field-test across watch, mobile, web and cloud.",
  },
  {
    icon: Megaphone,
    title: "Marketers",
    text: "The people who take each product to its users, from store listing to race day.",
  },
  {
    icon: MessagesSquare,
    title: "Corporate Communication",
    text: "Clear, honest communication with partners, clients and the community.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title={
          <>
            Building the <span className="text-accent">next</span> apps, from Kuala Lumpur.
          </>
        }
        description="NXTBRN Digital is a Malaysian software and apps studio. We do not do ordinary builds: we make apps that stand apart, and systems that fit what people need right now."
      />

      {/* LOGO STORY */}
      <section className="py-24">
        <Container className="grid items-center gap-16 lg:grid-cols-2">
          <div data-reveal className="glass-card relative mx-auto flex aspect-square w-full max-w-md items-center justify-center rounded-[2rem] p-12">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/nxtbrn-logo-white.svg"
              alt="NXTBRN Digital official logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div data-reveal-stagger>
            <Eyebrow>The Logo</Eyebrow>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              A brain made of four pieces.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Our mark is a brain built from four interlocking puzzle pieces, two in white and two in
              our signature neon. Every product we ship is the same: an idea, a design, the
              engineering and the launch, locked together until they work as one.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              The neon is the part that is <span className="text-accent">next</span>: the piece
              that makes an app different from everything else on the store.
            </p>
          </div>
        </Container>
      </section>

      {/* CHAPTERS */}
      <section className="border-t border-line py-24">
        <Container>
          <div data-reveal className="mb-16">
            <Eyebrow>Chapters</Eyebrow>
            <h2 className="text-3xl font-bold tracking-tight md:text-5xl">How NXTBRN came to be</h2>
          </div>
          <ol className="relative space-y-14 border-l border-line pl-8 md:pl-14">
            {CHAPTERS.map((c) => (
              <li key={c.no} data-reveal className="relative">
                <span className="absolute -left-[2.6rem] top-1 flex h-5 w-5 items-center justify-center rounded-full border border-accent bg-ink md:-left-[4.15rem]">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                </span>
                <span className="font-mono text-sm text-accent">{c.no}</span>
                <h3 className="mt-2 text-2xl font-semibold">{c.title}</h3>
                <p className="mt-3 max-w-3xl text-lg leading-relaxed text-muted">{c.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* FOUNDER & TEAM */}
      <section className="border-t border-line py-24">
        <Container className="grid gap-16 lg:grid-cols-[1fr_1.4fr]">
          <div data-reveal>
            <Eyebrow>The People</Eyebrow>
            <div className="glass-card rounded-3xl p-8">
              <LogoMark className="h-10 w-10" />
              <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-muted">Founder</p>
              <h3 className="mt-2 text-3xl font-bold">Lateffi Tazri</h3>
              <p className="mt-4 leading-relaxed text-muted">
                Founded NXTBRN Digital to build the apps that did not exist yet: different, practical
                and made for the real world.
              </p>
              <p className="mt-6 flex items-center gap-2 text-sm text-paper/80">
                <MapPin className="h-4 w-4 text-accent" /> Kuala Lumpur, Malaysia
              </p>
            </div>
          </div>
          <div>
            <h3 data-reveal className="text-2xl font-semibold">Backed by a team that covers every piece</h3>
            <div data-reveal-stagger className="mt-8 grid gap-4 sm:grid-cols-3">
              {TEAM.map(({ icon: Icon, title, text }) => (
                <div key={title} className="rounded-2xl border border-line bg-surface/70 p-6">
                  <Icon className="h-6 w-6 text-accent" strokeWidth={1.5} />
                  <h4 className="mt-4 font-semibold">{title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              ))}
            </div>
            <div data-reveal className="mt-10 rounded-2xl border border-line bg-surface p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Mission</p>
              <p className="mt-3 text-2xl font-semibold leading-snug">
                Building the next apps: not ordinary builds, but apps that are different from the
                rest, and systems that help with what people need today.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-28">
        <Container className="flex flex-wrap items-center justify-between gap-6 border-t border-line pt-16">
          <h2 className="text-2xl font-bold md:text-3xl">See what we have built so far.</h2>
          <Button href="/products">
            Our apps <ArrowRight className="h-4 w-4" />
          </Button>
        </Container>
      </section>
    </>
  );
}
