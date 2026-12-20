import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Container, PageHero } from "@/components/ui";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Apps",
  description:
    "PathRanger, PaceWars, NavalRanger and AeroRadar: Garmin apps built in Malaysia by NXTBRN Digital, for land navigation, team race timing, celestial navigation and live aircraft tracking.",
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
        description="Our first chapter is sport. Garmin apps designed, built and launched by NXTBRN Digital in Kuala Lumpur."
      />

      <section className="pb-12 md:pb-16">
        <Container className="space-y-4 md:space-y-6">
          {PRODUCTS.map((p, i) => (
            <article
              key={p.slug}
              data-reveal
              className={`glass-card grid items-center gap-6 overflow-hidden rounded-[2rem] p-6 md:gap-10 md:p-10 ${i % 2 ? "md:grid-cols-[auto_1.3fr]" : "md:grid-cols-[1.3fr_auto]"}`}
            >
              <div className={i % 2 ? "md:order-2" : ""}>
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.logo} alt={`${p.name} logo`} className="h-12 w-12 rounded-xl object-contain" />
                  <div>
                    <h2 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">{p.name}</h2>
                    <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted">{p.category}</p>
                  </div>
                </div>
                <p className={`mt-4 text-lg font-semibold md:text-xl ${p.accent}`}>{p.tagline}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">{p.summary}</p>
                <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
                  {p.stats.map((s) => (
                    <div key={s.label} className="bg-ink/90 p-3 md:p-4">
                      <dt className="font-heading text-xl md:text-2xl">{s.value}</dt>
                      <dd className="mt-0.5 text-[0.7rem] leading-snug text-muted">{s.label}</dd>
                    </div>
                  ))}
                </dl>
                {p.url ? (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-ink hover:bg-white"
                  >
                    Visit {p.urlLabel} <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="mt-6 inline-flex items-center gap-2 rounded-xl border border-line px-6 py-3 text-sm font-semibold text-paper">
                    {p.urlLabel}
                  </span>
                )}
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.image}
                alt={`${p.name} on a Garmin watch`}
                className={`mx-auto w-[180px] drop-shadow-[0_30px_40px_rgba(0,0,0,0.85)] md:w-[240px] ${i % 2 ? "md:order-1" : ""}`}
              />
            </article>
          ))}
        </Container>
      </section>
    </>
  );
}
