import Link from "next/link";
import { ChevronUp } from "lucide-react";
import { Logo } from "./Logo";
import { Container } from "./ui";

type Item = { href?: string; label: string };

const NAV: { label: string; href?: string; items?: Item[] }[] = [
  { label: "About", href: "/about" },
  {
    label: "Apps",
    items: [
      { href: "/products", label: "All apps" },
      { href: "https://pathranger.nxtbrn.com", label: "PathRanger" },
      { href: "https://pacewars.app", label: "PaceWars" },
      { href: "/products", label: "NavalRanger" },
      { href: "/products", label: "AeroRadar" },
    ],
  },
  {
    label: "Services",
    items: [
      { href: "/services#wearable", label: "Wearable & Sports Apps" },
      { href: "/services#saas", label: "SaaS Development" },
      { href: "/services#web", label: "Web Applications" },
      { href: "/services#ai", label: "AI Solutions" },
    ],
  },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
  {
    label: "Follow",
    items: ["LinkedIn", "Instagram", "Threads", "YouTube", "TikTok"].map((label) => ({ label })),
  },
];

// A dropdown that opens upward; <details> keeps it working without JS.
function Dropdown({ label, items }: { label: string; items: Item[] }) {
  return (
    <details className="group relative">
      <summary className="flex cursor-pointer list-none items-center gap-1 text-paper/70 hover:text-paper [&::-webkit-details-marker]:hidden">
        {label}
        <ChevronUp className="h-3.5 w-3.5 transition-transform group-open:rotate-180" />
      </summary>
      <ul className="absolute bottom-full left-1/2 z-20 mb-3 min-w-48 -translate-x-1/2 rounded-xl border border-line bg-surface p-1.5 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.8)]">
        {items.map((item) => (
          <li key={item.label}>
            {item.href ? (
              <Link
                href={item.href}
                {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="block rounded-lg px-3 py-2 text-paper/80 hover:bg-white/[0.05] hover:text-paper"
              >
                {item.label}
              </Link>
            ) : (
              <span className="block px-3 py-2 text-muted">{item.label}</span>
            )}
          </li>
        ))}
      </ul>
    </details>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink py-8">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Logo markClassName="h-7 w-7" wordmarkClassName="h-5 w-auto" />
            <a href="mailto:hello@nxtbrn.com" className="text-sm text-muted hover:text-paper">
              hello@nxtbrn.com
            </a>
          </div>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            {NAV.map((n) =>
              n.items ? (
                <Dropdown key={n.label} label={n.label} items={n.items} />
              ) : (
                <Link key={n.label} href={n.href!} className="text-paper/70 hover:text-paper">
                  {n.label}
                </Link>
              ),
            )}
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} NXTBRN Digital · Kuala Lumpur, Malaysia</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-paper">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-paper">
              Terms of Use
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
