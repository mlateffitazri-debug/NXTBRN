import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Container, Eyebrow } from "./ui";
import { Watch3D } from "./three/Scene3D";
import type { Product } from "@/lib/products";

export function ProductHero({
  product,
  secondary,
}: {
  product: Product;
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="relative overflow-hidden border-b border-line pt-28 md:pt-32">
      <div className="tech-grid pointer-events-none absolute inset-0 -z-10" />
      <Container className="grid items-center gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="py-10 lg:py-20">
          <Link href="/products" className="mb-8 inline-flex items-center gap-2 text-sm text-muted hover:text-accent">
            <ArrowLeft className="h-4 w-4" /> All products
          </Link>
          <div className="hero-fade flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={product.logo} alt={`${product.name} logo`} className="h-16 w-16 rounded-2xl object-contain" />
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">{product.category}</p>
          </div>
          <h1 className="hero-fade mt-6 text-5xl font-light tracking-tight md:text-7xl" style={{ animationDelay: "0.1s" }}>
            {product.name}
          </h1>
          <p className={`hero-fade mt-4 text-2xl font-semibold ${product.accent}`} style={{ animationDelay: "0.2s" }}>
            {product.tagline}
          </p>
          <p className="hero-fade mt-6 max-w-xl text-lg leading-relaxed text-muted" style={{ animationDelay: "0.3s" }}>
            {product.summary}
          </p>
          <div className="hero-fade mt-10 flex flex-wrap gap-4" style={{ animationDelay: "0.4s" }}>
            <a
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-ink hover:bg-white"
            >
              Visit {product.urlLabel} <ArrowUpRight className="h-4 w-4" />
            </a>
            {secondary && (
              <a
                href={secondary.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 text-sm font-semibold hover:border-accent hover:text-accent"
              >
                {secondary.label} <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
        <Watch3D variant={product.slug} className="-mx-6 h-[420px] sm:h-[500px] lg:mx-0 lg:h-[600px]" />
      </Container>

      <div className="border-t border-line bg-surface/40 backdrop-blur">
        <Container>
          <dl className="grid grid-cols-2 md:grid-cols-4">
            {product.stats.map((s) => (
              <div key={s.label} className="border-line py-8 pr-4 odd:border-r md:border-r md:px-6 md:first:pl-0 md:last:border-none">
                <dt className="font-heading text-3xl font-normal">{s.value}</dt>
                <dd className="mt-1 text-xs text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>
    </section>
  );
}

export function FeatureGrid({
  eyebrow,
  title,
  items,
}: {
  eyebrow: string;
  title: ReactNode;
  items: { title: string; text: string }[];
}) {
  return (
    <section className="py-14 md:py-24">
      <Container>
        <div data-reveal className="mb-14 max-w-2xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="text-3xl font-light tracking-tight md:text-5xl">{title}</h2>
        </div>
        <div data-reveal-stagger className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {items.map((f) => (
            <div key={f.title} className="bg-ink p-8 transition-colors hover:bg-surface">
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Gallery({ images }: { images: { src: string; alt: string }[] }) {
  return (
    <section className="border-t border-line py-14 md:py-24">
      <Container>
        <div data-reveal-stagger className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {images.map((img) => (
            <figure key={img.src} className="overflow-hidden rounded-2xl border border-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} alt={img.alt} loading="lazy" className="aspect-square h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function PlanCard({
  name,
  price,
  note,
  items,
  highlight = false,
}: {
  name: string;
  price: string;
  note: string;
  items: string[];
  highlight?: boolean;
}) {
  return (
    <div className={`rounded-3xl p-8 ${highlight ? "glass-card" : "border border-line bg-surface/60"}`}>
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">{name}</p>
      <p className="mt-4 font-heading text-4xl font-normal">{price}</p>
      <p className="mt-1 text-sm text-muted">{note}</p>
      <ul className="mt-8 space-y-3">
        {items.map((i) => (
          <li key={i} className="flex gap-3 text-sm text-paper/90">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProductCTA({ product, text }: { product: Product; text: string }) {
  return (
    <section className="py-14 md:py-24">
      <Container>
        <div data-reveal className="cta-panel rounded-[2rem] border border-line px-6 py-10 text-center md:px-8 md:py-20">
          <h2 className="mx-auto max-w-2xl text-3xl font-light tracking-tight md:text-5xl">{text}</h2>
          <a
            href={product.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-ink hover:bg-white"
          >
            Go to {product.urlLabel} <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </Container>
    </section>
  );
}
