import Link from "next/link";
import { Logo } from "./Logo";
import { Container } from "./ui";

const COMPANY = [
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
];

const PRODUCT_LINKS = [
  { href: "/products/pathranger", label: "PathRanger" },
  { href: "/products/pacewars", label: "PaceWars" },
];

const SERVICES = [
  { href: "/services#wearable", label: "Wearable & Sports Apps" },
  { href: "/services#saas", label: "SaaS Development" },
  { href: "/services#web", label: "Web Applications" },
  { href: "/services#ai", label: "AI Solutions" },
];

const SOCIAL = ["LinkedIn", "Instagram", "Threads", "YouTube", "TikTok"];

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink">
      <Container className="grid grid-cols-2 gap-10 py-14 md:py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr] lg:gap-12">
        <div className="col-span-2 lg:col-span-1">
          <Logo wordmarkClassName="h-6 w-auto" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
            Building the next apps. A software and apps studio from
            Kuala Lumpur, Malaysia.
          </p>
          <a
            href="mailto:hello@nxtbrn.com"
            className="mt-4 inline-block text-sm font-medium text-paper hover:text-accent"
          >
            hello@nxtbrn.com
          </a>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-paper">
            Company
          </h3>
          <ul className="flex flex-col gap-3">
            {COMPANY.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-muted hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-paper">
            Services
          </h3>
          <ul className="flex flex-col gap-3">
            {SERVICES.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="text-sm text-muted hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-paper">
            Products
          </h3>
          <ul className="flex flex-col gap-3">
            {PRODUCT_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-muted hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-paper">
            Follow
          </h3>
          <ul className="flex flex-col gap-3">
            {SOCIAL.map((item) => (
              <li key={item}>
                <span className="text-sm text-muted">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 text-xs text-muted md:flex-row">
          <p>© {new Date().getFullYear()} NXTBRN Digital. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-accent">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-accent">
              Terms of Use
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
