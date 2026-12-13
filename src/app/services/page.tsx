import type { Metadata } from "next";
import {
  Layers,
  Globe,
  Smartphone,
  Sparkles,
  Workflow,
  Palette,
  Watch,
  Compass,
  RefreshCw,
} from "lucide-react";
import { Container, Eyebrow, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Services",
  description:
    "From early-stage ideas to fully deployed digital platforms, NXTBRN Digital provides end-to-end product development services.",
};

const SERVICES = [
  {
    id: "saas",
    icon: Layers,
    letter: "A",
    title: "SaaS Development",
    description:
      "We build Software-as-a-Service platforms that customers can access through monthly or annual subscriptions.",
    examples: [
      "Learning platform",
      "CRM",
      "Project management system",
      "Booking system",
      "Membership platform",
      "Subscription platform",
      "Reporting dashboard",
      "Business management system",
    ],
    deliverables: [
      "Product planning",
      "User account system",
      "Subscription management",
      "Payment integration",
      "Admin dashboard",
      "Analytics",
      "Cloud deployment",
      "Maintenance",
    ],
  },
  {
    id: "web",
    icon: Globe,
    letter: "B",
    title: "Web Application Development",
    description:
      "We build modern, responsive web applications that work across desktop, tablet and mobile.",
    examples: [
      "Customer portal",
      "Employee portal",
      "Marketplace",
      "E-commerce system",
      "Digital dashboard",
      "Financial system",
      "Operations platform",
      "Internal management tools",
    ],
  },
  {
    id: "mobile",
    icon: Smartphone,
    letter: "C",
    title: "Mobile App Development",
    description:
      "We design and build mobile app experiences for Android, iOS and Progressive Web Apps.",
    examples: [
      "Consumer apps",
      "Education apps",
      "Productivity apps",
      "Booking apps",
      "Community apps",
      "Business apps",
    ],
  },
  {
    id: "wearable",
    icon: Watch,
    letter: "D",
    title: "Wearable & Sports Apps",
    description:
      "We build watch apps for Garmin Connect IQ, the same way we built PathRanger and PaceWars: offline-first, battery-aware and tested in the field.",
    examples: [
      "Offline navigation",
      "Race and event timing",
      "Live tracking and beacons",
      "Training and pace tools",
      "Team and club apps",
      "Companion web panels",
    ],
  },
  {
    id: "ai",
    icon: Sparkles,
    letter: "E",
    title: "AI-Powered Solutions",
    description:
      "We help businesses use artificial intelligence to improve efficiency, user experience and decision-making.",
    examples: [
      "AI assistant",
      "AI customer support",
      "Document analysis",
      "Recommendation engine",
      "AI content generation",
      "AI tutor",
      "Data summarisation",
      "Intelligent search",
      "AI workflow automation",
    ],
  },
  {
    id: "automation",
    icon: Workflow,
    letter: "F",
    title: "Business Automation",
    description:
      "We automate manual and repetitive processes so teams can save time and reduce errors.",
    examples: [
      "Automated email",
      "Lead management",
      "Customer onboarding",
      "Report generation",
      "Invoice workflow",
      "Approval workflow",
      "Data synchronisation",
      "Notification system",
    ],
  },
  {
    id: "design",
    icon: Palette,
    letter: "G",
    title: "UI/UX Design",
    description:
      "We build digital experiences that are easy to use, consistent and aligned with user needs.",
    examples: [
      "User research",
      "Information architecture",
      "User flow",
      "Wireframe",
      "UI design",
      "Design system",
      "Interactive prototype",
      "Usability testing",
    ],
  },
  {
    id: "strategy",
    icon: Compass,
    letter: "H",
    title: "Product Strategy",
    description:
      "We help clients determine what product should be built before development begins.",
    examples: [
      "Idea validation",
      "Market research",
      "Competitor analysis",
      "Product positioning",
      "Feature prioritisation",
      "MVP planning",
      "Monetisation strategy",
      "Product roadmap",
    ],
  },
  {
    id: "transformation",
    icon: RefreshCw,
    letter: "I",
    title: "Digital Transformation",
    description:
      "We help organisations replace manual processes, spreadsheets or legacy systems with modern digital platforms.",
    examples: [
      "Paperless workflow",
      "Centralised dashboard",
      "Digital reporting",
      "User management",
      "Staff management",
      "Inventory management",
      "Customer management",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Build"
        title="End-to-end services for every stage of your product."
        description="From early-stage ideas to fully deployed digital platforms, NXTBRN Digital provides end-to-end product development services."
      />

      <section className="py-24">
        <Container className="space-y-20">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                id={service.id}
                className="grid scroll-mt-28 gap-10 border-b border-line pb-20 last:border-none last:pb-0 md:grid-cols-[1fr_1.4fr]"
              >
                <div data-reveal>
                  <span className="font-heading text-sm font-semibold text-accent">
                    {service.letter}
                  </span>
                  <Icon className="mt-3 h-8 w-8 text-accent" strokeWidth={1.5} />
                  <h2 className="mt-4 text-2xl font-bold tracking-tight md:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 leading-relaxed text-muted">
                    {service.description}
                  </p>
                </div>

                <div data-reveal-stagger className="grid gap-8 sm:grid-cols-2">
                  <div>
                    <Eyebrow>Examples</Eyebrow>
                    <ul className="space-y-2.5">
                      {service.examples.map((example) => (
                        <li key={example} className="flex items-start gap-2 text-sm text-paper/90">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {example}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {service.deliverables && (
                    <div>
                      <Eyebrow>Deliverables</Eyebrow>
                      <ul className="space-y-2.5">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-paper/90">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </Container>
      </section>
    </>
  );
}
