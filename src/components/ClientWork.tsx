import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { IPhoneMockup } from "./IPhoneMockup";
import { LaptopMockup } from "./LaptopMockup";
import { WORK } from "@/lib/work";

// Client projects, shown apart from the in-house apps: each one a phone or
// laptop mockup playing the live site, beside what was built.
export function ClientWorkList() {
  return (
    <div className="space-y-4 md:space-y-6">
      {WORK.map((w, i) => (
        <article
          key={w.slug}
          id={w.slug}
          data-reveal
          className={`glass-card grid scroll-mt-28 items-center gap-8 overflow-hidden rounded-[2rem] p-6 md:p-12 lg:gap-14 ${
            w.device === "laptop" ? "lg:grid-cols-[0.9fr_1.1fr]" : "md:grid-cols-[1fr_auto]"
          }`}
        >
          <div className={i % 2 ? "md:order-2" : ""}>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted">
              {w.type} · {w.client}
            </p>
            <h3 className="mt-3 font-heading text-2xl font-semibold tracking-tight md:mt-4 md:text-4xl">{w.name}</h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted md:mt-4 md:text-base">{w.summary}</p>
            <ul className="mt-6 hidden gap-3 sm:grid sm:grid-cols-2 md:mt-8">
              {w.highlights.map((h) => (
                <li key={h} className="flex gap-2.5 text-sm text-paper/90">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {h}
                </li>
              ))}
            </ul>
            <a
              href={w.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center md:mt-9 gap-2 rounded-xl border border-line px-5 py-3 text-sm font-semibold hover:border-paper/40"
            >
              Visit {w.urlLabel} <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
          <div className={`flex justify-center ${i % 2 ? "md:order-1" : ""}`}>
            {w.device === "laptop" ? (
              <LaptopMockup slides={w.screens} alt={`${w.name} website on a laptop`} />
            ) : (
              <IPhoneMockup slides={w.screens} statusBg={w.statusBg} alt={`${w.name} on mobile`} />
            )}
          </div>
        </article>
      ))}
      <p className="text-center text-xs text-muted">
        The RHB and BSN funnels are independent lead funnels built for financing representatives. They
        are not official websites of the banks named.
      </p>
    </div>
  );
}

// Compact version for the home page: one small card per project, linking to /work.
export function ClientWorkGrid() {
  return (
    <div data-reveal-stagger className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
      {WORK.map((w) => (
        <Link
          key={w.slug}
          href={`/work#${w.slug}`}
          className="glass-card group overflow-hidden rounded-2xl transition-colors hover:border-paper/30"
        >
          <div className="aspect-[16/11] overflow-hidden bg-surface-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={w.screens[0]}
              alt={`${w.name} preview`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
          <div className="p-3.5 md:p-5">
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">{w.type}</p>
            <h3 className="mt-1.5 font-heading text-sm font-semibold leading-snug md:text-base">{w.name}</h3>
          </div>
        </Link>
      ))}
    </div>
  );
}
