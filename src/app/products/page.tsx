import type { Metadata } from "next";
import Image from "next/image";
import { Container, Eyebrow, PageHero, Card } from "@/components/ui";
import { LogoMark } from "@/components/Logo";
import credoraWebAd from "../../../public/products/credora-webads.png";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Beyond building solutions for clients, NXTBRN Digital also develops its own digital products.",
};

const PRODUCTS: {
  name: string;
  tagline: string;
  description: string;
  focus: string[];
  image?: { src: typeof credoraWebAd; alt: string };
}[] = [
  {
    name: "CREDORA V4",
    tagline: "Secure Offline Financial Intelligence Workstation",
    description:
      "CREDORA is a portable underwriting and financing simulation workstation that runs entirely offline, directly from USB — no installation, no cloud, no data left on the host machine. It goes beyond DSR calculators: its survivability-first engine evaluates not only whether an applicant qualifies for financing, but whether they can remain financially stable after the financing is granted, with every decision explained and audit-ready.",
    focus: [
      "Survivability-first underwriting",
      "100% offline, USB-portable",
      "DSR, NDI & BPA analysis",
      "Policy-driven decisions",
      "Stress & scenario testing",
      "What-If simulation lab",
      "Explainable decisions",
      "Executive assessment reports",
      "Encrypted local storage",
    ],
    image: {
      src: credoraWebAd,
      alt: "CREDORA — Portable Loan Simulation Tool. Secure & private, fast & efficient, no installation, 100% portable — runs directly from USB.",
    },
  },
  {
    name: "LatiHunt",
    tagline: "Interactive Learning Made More Engaging",
    description:
      "LatiHunt is an interactive learning and training platform that helps children learn through visual activities, structured exercises and enjoyable digital experiences.",
    focus: [
      "Kindergarten",
      "Primary school",
      "Special education (PPKI)",
      "Visual learning",
      "Progress monitoring",
      "Parent dashboard",
      "Digital training modules",
    ],
  },
  {
    name: "Arkavium",
    tagline: "Explore History Through Time, Place and Story",
    description:
      "Arkavium is an interactive history platform combining maps, timelines, knowledge graphs and AI storytelling to help people understand historical events in greater depth.",
    focus: [
      "Interactive timeline",
      "Historical map",
      "Geopolitics",
      "Civilisation",
      "Historical figures",
      "Story Mode AI",
      "Knowledge exploration",
    ],
  },
];

const COMING_SOON = [
  "Business productivity",
  "AI automation",
  "SME management",
  "Educational tools",
  "Financial technology",
  "Digital publishing",
];

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Products"
        title="Products Built by NXTBRN"
        description="Beyond building solutions for clients, NXTBRN Digital also develops its own digital products."
      />

      <section className="border-b border-line py-24">
        <Container className="space-y-14">
          {PRODUCTS.map((product) => (
            <div
              key={product.name}
              data-reveal
              className="overflow-hidden rounded-3xl border border-line bg-surface"
            >
              {product.image && (
                <Image
                  src={product.image.src}
                  alt={product.image.alt}
                  className="w-full border-b border-line"
                  placeholder="blur"
                  sizes="(min-width: 1280px) 1152px, 100vw"
                />
              )}
              <div className="grid gap-10 p-7 sm:p-10 md:grid-cols-[1fr_1.4fr] md:p-14">
              <div>
                <LogoMark className="h-14 w-14" />
                <h2 className="mt-6 text-3xl font-bold tracking-tight">
                  {product.name}
                </h2>
                <p className="mt-2 text-sm font-semibold text-accent">
                  {product.tagline}
                </p>
              </div>
              <div>
                <p className="leading-relaxed text-muted">{product.description}</p>
                <Eyebrow>Key Focus</Eyebrow>
                <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2 md:grid-cols-3">
                  {product.focus.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-paper/90">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              </div>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <div data-reveal>
            <Eyebrow>Coming Soon</Eyebrow>
            <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight md:text-4xl">
              More products in the pipeline.
            </h2>
          </div>
          <div data-reveal-stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COMING_SOON.map((category) => (
              <Card key={category} className="flex items-center justify-between">
                <span className="font-medium">{category}</span>
                <span className="rounded-full border border-line px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted">
                  Coming Soon
                </span>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
