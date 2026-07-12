import type { Metadata } from "next";
import { Rocket, Target as TargetIcon, Zap } from "lucide-react";
import { Container, Eyebrow, PageHero, Card } from "@/components/ui";
import { LogoMark } from "@/components/Logo";

export const metadata: Metadata = {
  title: "About",
  description:
    "NXTBRN Digital is a technology company focused on digital product development, combining strategy, design, software engineering and AI.",
};

const MISSION = [
  {
    title: "Build Meaningful Products",
    description:
      "Build digital products that solve real problems and deliver value to users.",
  },
  {
    title: "Make Technology Accessible",
    description:
      "Help more entrepreneurs and businesses use technology more easily and effectively.",
  },
  {
    title: "Innovate With AI",
    description:
      "Integrate AI and automation to build systems that are smarter, faster and more efficient.",
  },
  {
    title: "Design For People",
    description:
      "Create digital experiences that are easy to understand, user-friendly and inclusive.",
  },
  {
    title: "Grow Sustainable Products",
    description:
      "Build products that are scalable, sustainable and have long-term growth potential.",
  },
];

const VALUES = [
  {
    title: "Think Beyond",
    description:
      "We don't just look at the current state. We think about what can be built for the future.",
  },
  {
    title: "Solve Real Problems",
    description:
      "Technology must solve problems, not just add features.",
  },
  {
    title: "User First",
    description:
      "Every product decision must consider the needs and experience of the user.",
  },
  {
    title: "Build With Purpose",
    description:
      "Every product must have a clear purpose, value and impact.",
  },
  {
    title: "Move Fast, Build Right",
    description:
      "We move fast without compromising on quality, security and scalability.",
  },
  {
    title: "Continuous Improvement",
    description:
      "A good product is never truly finished. It is constantly tested, refined and expanded.",
  },
];

const LOGO_PIECES = ["Idea", "Technology", "Creativity", "Strategy", "Collaboration", "Problem Solving"];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About NXTBRN Digital"
        title="We Are Building The Next Generation of Digital Products"
        description="NXTBRN Digital is a technology company focused on digital product development and modern business solutions. We believe good technology isn't just about looking attractive — it must solve problems, simplify processes and deliver measurable value to users."
      />

      <section className="border-b border-line py-24">
        <Container
          data-reveal-stagger
          className="max-w-3xl space-y-6 text-lg leading-relaxed text-muted"
        >
          <p>
            We work with entrepreneurs, startups, SMEs and organisations to
            plan, design and develop digital products from idea through to
            launch.
          </p>
          <p>
            Our approach combines business strategy, user experience,
            software development, data and AI technology. Every product is
            built with attention to usability, performance, security,
            scalability and long-term growth.
          </p>
          <p>
            Beyond building solutions for clients, NXTBRN Digital also builds
            and manages its own technology products in education,
            productivity, business and digital knowledge.
          </p>
        </Container>
      </section>

      {/* Meaning of NXTBRN */}
      <section className="border-b border-line py-24">
        <Container className="grid gap-14 md:grid-cols-2 md:items-center">
          <div data-reveal>
            <Eyebrow>The Meaning Behind NXTBRN</Eyebrow>
            <h2 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl">
              Next Brain
            </h2>
            <p className="mt-6 leading-relaxed text-muted">
              NXTBRN comes from the words <span className="text-paper">Next Brain</span>.
              &ldquo;Next&rdquo; represents the future, progress and the next
              generation of technology. &ldquo;Brain&rdquo; represents ideas,
              creativity, intelligence and problem-solving. Together, they
              describe our vision of using thinking, design and technology
              to create smarter digital solutions.
            </p>

            <h3 className="mt-10 text-xl font-semibold">The Meaning of Our Logo</h3>
            <p className="mt-3 leading-relaxed text-muted">
              Our logo is a puzzle shaped like a brain. Each puzzle piece
              represents:
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-3 text-sm text-paper/90">
              {LOGO_PIECES.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 leading-relaxed text-muted">
              Combined, they form one complete system. Neon yellow represents
              energy, innovation, courage and new thinking. Black and white
              represent professionalism, clarity, confidence and a modern
              identity.
            </p>
          </div>
          <div
            data-reveal
            className="flex items-center justify-center rounded-3xl border border-line bg-surface p-10 sm:p-16"
          >
            <LogoMark className="h-32 w-32 sm:h-48 sm:w-48" />
          </div>
        </Container>
      </section>

      {/* Vision & Mission */}
      <section className="border-b border-line py-24">
        <Container className="grid gap-14 md:grid-cols-2">
          <div data-reveal>
            <Eyebrow>Our Vision</Eyebrow>
            <TargetIcon className="mt-4 h-8 w-8 text-accent" strokeWidth={1.5} />
            <p className="mt-6 text-2xl font-semibold leading-snug tracking-tight">
              To become a leading digital product company that creates
              intelligent technology with meaningful impact.
            </p>
          </div>
          <div data-reveal>
            <Eyebrow>Our Mission</Eyebrow>
            <Rocket className="mt-4 h-8 w-8 text-accent" strokeWidth={1.5} />
            <ul className="mt-6 space-y-5">
              {MISSION.map((item, i) => (
                <li key={item.title}>
                  <p className="font-semibold">
                    {i + 1}. {item.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Core values */}
      <section className="py-24">
        <Container>
          <div data-reveal>
            <Eyebrow>Core Values</Eyebrow>
            <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight md:text-4xl">
              What guides how we build.
            </h2>
          </div>
          <div data-reveal-stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((value) => (
              <Card key={value.title}>
                <Zap className="h-6 w-6 text-accent" strokeWidth={1.5} />
                <h3 className="mt-5 text-lg font-semibold">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {value.description}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
