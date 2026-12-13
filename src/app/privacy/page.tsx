import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <section className="py-14 md:py-24">
        <Container className="max-w-3xl space-y-6 leading-relaxed text-muted">
          <p>
            This page will outline how NXTBRN Digital collects, uses and
            protects information submitted through this website, including
            project enquiries and analytics data.
          </p>
          <p>
            Placeholder content — replace with your finalised privacy policy
            before launch.
          </p>
        </Container>
      </section>
    </>
  );
}
