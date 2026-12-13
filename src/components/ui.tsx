import Link from "next/link";
import type { ReactNode } from "react";

export function Container({
  className = "",
  children,
  ...rest
}: {
  className?: string;
  children: ReactNode;
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-6 md:px-10 ${className}`} {...rest}>
      {children}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
      <span className="h-px w-6 bg-accent" />
      {children}
    </p>
  );
}

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  type,
}: {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  type?: "button" | "submit";
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-colors duration-200";
  const styles =
    variant === "primary"
      ? "bg-accent text-ink hover:bg-white"
      : "border border-line text-paper hover:border-accent hover:text-accent";

  if (href) {
    return (
      <Link href={href} className={`${base} ${styles} ${className}`}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type ?? "button"} className={`${base} ${styles} ${className}`}>
      {children}
    </button>
  );
}

export function Card({
  className = "",
  children,
  ...rest
}: {
  className?: string;
  children: ReactNode;
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-2xl border border-line bg-surface p-8 transition-colors duration-200 hover:border-accent/40 ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
}) {
  return (
    <section className="border-b border-line pt-28 pb-10 md:pt-40 md:pb-20">
      <Container data-reveal-stagger>
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="max-w-3xl text-4xl font-light leading-[1.1] tracking-tight md:text-6xl">
            {title}
          </h1>
        </div>
        {description && (
          <p className="mt-6 max-w-2xl text-lg text-muted">{description}</p>
        )}
      </Container>
    </section>
  );
}
