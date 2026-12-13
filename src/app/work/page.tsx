import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { ClientWorkList } from "@/components/ClientWork";

export const metadata: Metadata = {
  title: "Client Work",
  description:
    "Web projects NXTBRN Digital built for clients, including mobile-first lead funnels for personal financing.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Client Work"
        title={
          <>
            Built for clients. <span className="glow-text">Made to convert.</span>
          </>
        }
        description="Alongside our own apps, we build web products for clients: lead funnels, calculators and systems that turn visitors into conversations."
      />
      <section className="py-14 md:py-24">
        <Container>
          <ClientWorkList />
        </Container>
      </section>
    </>
  );
}
