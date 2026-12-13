"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./Logo";

const LINKS = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/products", label: "Apps" },
  { href: "/work", label: "Work" },
  { href: "/contact", label: "Contact" },
];

// Floating pill navbar: a rounded dark bar that sits a little below the
// top edge instead of a full-width strip.
export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
      <div className="mx-auto max-w-6xl rounded-2xl border border-line bg-[#141414]/85 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl">
        <div className="flex h-14 items-center justify-between pl-4 pr-2 md:h-16 md:pl-5 md:pr-3">
          <Link href="/" onClick={() => setOpen(false)}>
            <Logo markClassName="h-7 w-7" wordmarkClassName="h-5 w-auto" />
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-4 py-2 text-sm transition-colors ${
                  isActive(link.href)
                    ? "bg-white/[0.06] text-paper"
                    : "text-paper/70 hover:bg-white/[0.04] hover:text-paper"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/contact"
            className="hidden rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-white md:inline-flex"
          >
            Start a project
          </Link>

          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`h-0.5 w-5 bg-paper transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 bg-paper transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-5 bg-paper transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>

        {open && (
          <nav className="flex flex-col gap-1 border-t border-line p-3 md:hidden">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-3 text-base ${
                  isActive(link.href) ? "bg-white/[0.06] text-paper" : "text-paper/75"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-xl bg-accent px-5 py-3 text-center text-sm font-semibold text-ink"
            >
              Start a project
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
