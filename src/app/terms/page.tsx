import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Terms of Use",
};

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Use" />
      <section className="py-12 md:py-16">
        <Container className="max-w-3xl space-y-6 leading-relaxed text-muted">
          <p>
            This page will outline the terms and conditions for using the
            NXTBRN Digital website and engaging our services.
          </p>
          <p>
            Placeholder content — replace with your finalised terms of use
            before launch.
          </p>
        </Container>
      </section>
    </>
  );
}
