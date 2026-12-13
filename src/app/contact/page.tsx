import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { Container, Eyebrow, PageHero } from "@/components/ui";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Let's turn your idea into a digital product that people can use, trust and grow with.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Have an Idea Worth Building?"
        description="Let's turn your idea into a digital product that people can use, trust and grow with."
      />

      <section className="py-14 md:py-24">
        <Container className="grid gap-16 md:grid-cols-[1fr_1.6fr]">
          <div data-reveal>
            <Eyebrow>Contact Details</Eyebrow>
            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-accent" strokeWidth={1.5} />
                <div>
                  <p className="text-sm font-medium">Email</p>
                  <a href="mailto:hello@nxtbrn.com" className="text-sm text-muted hover:text-accent">
                    hello@nxtbrn.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-accent" strokeWidth={1.5} />
                <div>
                  <p className="text-sm font-medium">Based In</p>
                  <p className="text-sm text-muted">Kuala Lumpur, Malaysia</p>
                </div>
              </div>
            </div>
          </div>

          <div data-reveal>
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
