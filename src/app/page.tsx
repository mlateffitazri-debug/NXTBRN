import Link from "next/link";
import {
  Boxes,
  Workflow,
  Sparkles,
  Target,
  Layers,
  ShieldCheck,
  Users,
  ArrowUpRight,
} from "lucide-react";
import { Button, Card, Container, Eyebrow } from "@/components/ui";
import { LogoMark } from "@/components/Logo";
import { AnimatedBackground } from "@/components/AnimatedBackground";

const FOCUS_AREAS = [
  {
    icon: Boxes,
    title: "Build Products",
    description:
      "SaaS platforms, web applications and mobile apps designed and engineered end-to-end.",
  },
  {
    icon: Workflow,
    title: "Automate Businesses",
    description:
      "Replace manual, repetitive processes with reliable workflows so teams can move faster.",
  },
  {
    icon: Sparkles,
    title: "Create With AI",
    description:
      "AI assistants, intelligent search and automation built into products where it adds real value.",
  },
];

const WHY_NXTBRN = [
  {
    icon: Target,
    title: "Product-Focused",
    description:
      "We don't just build features. We help build products with a clear objective, users and business model.",
  },
  {
    icon: Sparkles,
    title: "AI-First Approach",
    description:
      "We use AI throughout the development process, and as part of the product itself where it delivers real value.",
  },
  {
    icon: Layers,
    title: "End-to-End Development",
    description:
      "From idea, design and development through to deployment — all handled in one workflow.",
  },
  {
    icon: ShieldCheck,
    title: "Scalable Technology",
    description:
      "Systems built to expand as your users and business requirements grow.",
  },
  {
    icon: Users,
    title: "User-Centred Design",
    description:
      "We make sure products aren't just functional, but understandable and enjoyable to use.",
  },
  {
    icon: Workflow,
    title: "Long-Term Partnership",
    description:
      "After launch, we help monitor, maintain and grow the product with you.",
  },
];

const PRODUCTS = [
  {
    name: "CREDORA V4",
    tagline: "Secure Offline Financial Intelligence Workstation",
    description:
      "A portable, offline underwriting and loan simulation workstation that runs directly from USB — evaluating not just eligibility, but whether borrowers stay financially sustainable after financing.",
  },
  {
    name: "LatiHunt",
    tagline: "Interactive Learning Made More Engaging",
    description:
      "An interactive learning and training platform helping children learn through visual activities, structured exercises and enjoyable digital experiences.",
  },
  {
    name: "Arkavium",
    tagline: "Explore History Through Time, Place and Story",
    description:
      "An interactive history platform combining maps, timelines, knowledge graphs and AI storytelling to help people understand historical events in depth.",
  },
];

const HEADLINE_WORDS =
  "We Build Digital Products That Move Businesses Forward.".split(" ");

const PROCESS_STEPS = [
  "Discovery",
  "Research",
  "Product Planning",
  "User Experience",
  "Visual Design",
  "Development",
  "Testing",
  "Deployment",
  "Growth & Improvement",
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line pt-32 pb-20 md:pt-40 md:pb-32">
        <AnimatedBackground />
        <Container className="relative">
          <div className="hero-fade" style={{ animationDelay: "0.05s" }}>
            <Eyebrow>Technology &amp; Digital Product Company</Eyebrow>
          </div>
          <h1 className="max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-7xl">
            {HEADLINE_WORDS.map((word, i) => (
              <span key={i} className="hero-line">
                <span
                  className={`hero-word ${word === "Forward." ? "text-accent" : ""}`}
                  style={{ animationDelay: `${0.15 + i * 0.08}s` }}
                >
                  {word}
                </span>
                {i < HEADLINE_WORDS.length - 1 && " "}
              </span>
            ))}
          </h1>
          <p
            className="hero-fade mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl"
            style={{ animationDelay: "0.85s" }}
          >
            NXTBRN Digital is a technology and digital product company that
            transforms ideas into scalable SaaS platforms, web applications,
            mobile experiences and AI-powered systems.
          </p>
          <div
            className="hero-fade mt-10 flex flex-wrap gap-4"
            style={{ animationDelay: "1.05s" }}
          >
            <Button href="/contact">Start Your Project</Button>
            <Button href="/products" variant="secondary">
              Explore Our Products
            </Button>
          </div>
        </Container>
      </section>

      {/* Short Introduction */}
      <section className="border-b border-line py-24">
        <Container className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
          <div data-reveal>
            <Eyebrow>Who We Are</Eyebrow>
            <h2 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl">
              From Ideas to Intelligent Digital Products
            </h2>
          </div>
          <p data-reveal className="text-lg leading-relaxed text-muted">
            NXTBRN Digital helps entrepreneurs, startups and businesses turn
            ideas into practical digital solutions. We combine product
            strategy, thoughtful design, modern technology and artificial
            intelligence to build products that are useful, scalable and
            ready for growth.
          </p>
        </Container>
      </section>

      {/* Focus areas */}
      <section className="border-b border-line py-24">
        <Container>
          <div data-reveal>
            <Eyebrow>What We Build</Eyebrow>
            <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight md:text-4xl">
              End-to-end product development, from idea to launch.
            </h2>
          </div>
          <div data-reveal-stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FOCUS_AREAS.map(({ icon: Icon, title, description }) => (
              <Card key={title}>
                <Icon className="h-8 w-8 text-accent" strokeWidth={1.5} />
                <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {description}
                </p>
              </Card>
            ))}
          </div>
          <div data-reveal className="mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
            >
              See all services
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      {/* Featured products */}
      <section className="border-b border-line py-24">
        <Container>
          <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Products Built by NXTBRN</Eyebrow>
              <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                We also build our own products.
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
            >
              View all products
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div data-reveal-stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((product) => (
              <Card key={product.name} className="flex flex-col justify-between">
                <div>
                  <LogoMark className="h-9 w-9 opacity-90" />
                  <h3 className="mt-6 text-2xl font-semibold">{product.name}</h3>
                  <p className="mt-1 text-sm font-medium text-accent">
                    {product.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {product.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Why NXTBRN */}
      <section className="border-b border-line py-24">
        <Container>
          <div data-reveal>
            <Eyebrow>Why Choose NXTBRN Digital</Eyebrow>
            <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight md:text-4xl">
              Built for ambitious ideas that need to become real products.
            </h2>
          </div>
          <div data-reveal-stagger className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {WHY_NXTBRN.map(({ icon: Icon, title, description }) => (
              <div key={title}>
                <Icon className="h-6 w-6 text-accent" strokeWidth={1.5} />
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Process teaser */}
      <section className="border-b border-line py-24">
        <Container>
          <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
            <div data-reveal>
              <Eyebrow>Our Process</Eyebrow>
              <h2 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                A clear path from idea to production.
              </h2>
            </div>
            <div data-reveal-stagger className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3">
              {PROCESS_STEPS.map((step, i) => (
                <div key={step} className="flex items-baseline gap-3">
                  <span className="font-heading text-sm font-semibold text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm text-paper/90">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Final CTA */}
      <section className="py-28">
        <Container
          data-reveal
          className="flex flex-col items-start gap-8 rounded-3xl border border-line bg-surface p-10 md:flex-row md:items-center md:justify-between md:p-16"
        >
          <div>
            <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight md:text-4xl">
              Have an Idea Worth Building?
            </h2>
            <p className="mt-4 max-w-lg text-muted">
              Let&rsquo;s turn your idea into a digital product that people
              can use, trust and grow with.
            </p>
          </div>
          <Button href="/contact" className="shrink-0">
            Start A Conversation
          </Button>
        </Container>
      </section>
    </>
  );
}
