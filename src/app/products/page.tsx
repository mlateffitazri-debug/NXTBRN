import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container, PageHero } from "@/components/ui";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "PathRanger and PaceWars: Garmin apps built in Malaysia by NXTBRN Digital, for navigation and team race timing.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Apps"
        title={
          <>
            Sport apps that work where <span className="text-accent">others stop</span>.
          </>
        }
        description="Our first chapter is sport. Two Garmin apps, designed, built and launched by NXTBRN Digital in Kuala Lumpur."
      />

      <section className="py-14 md:py-24">
        <Container className="space-y-8">
          {PRODUCTS.map((p, i) => (
            <article
              key={p.slug}
              data-reveal
              className="glass-card grid items-center gap-10 overflow-hidden rounded-[2rem] p-8 md:p-12 lg:grid-cols-[1.2fr_1fr]"
            >
              <div className={i % 2 ? "lg:order-2" : ""}>
                <div className="flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.logo} alt={`${p.name} logo`} className="h-14 w-14 rounded-xl object-contain" />
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">{p.category}</p>
                </div>
                <h2 className="mt-6 text-4xl font-semibold tracking-tight md:text-5xl">{p.name}</h2>
                <p className={`mt-3 text-xl font-semibold ${p.accent}`}>{p.tagline}</p>
                <p className="mt-4 leading-relaxed text-muted">{p.summary}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href={`/products/${p.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-ink hover:bg-white"
                  >
                    Discover {p.name} <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 text-sm font-semibold hover:border-accent hover:text-accent"
                  >
                    {p.urlLabel} <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
                {p.stats.map((s) => (
                  <div key={s.label} className="bg-ink/90 p-6">
                    <dt className="font-heading text-3xl font-normal">{s.value}</dt>
                    <dd className="mt-1 text-xs text-muted">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </Container>
      </section>
    </>
  );
}
