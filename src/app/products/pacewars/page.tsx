import type { Metadata } from "next";
import { Container, Eyebrow } from "@/components/ui";
import { FeatureGrid, Gallery, PlanCard, ProductCTA, ProductHero } from "@/components/ProductPage";
import { getProduct } from "@/lib/products";

const product = getProduct("pacewars");

const WATCH_APP = "https://apps.garmin.com/en-US/apps/00d08870-4627-4354-9b9e-f56fba2c0230";

export const metadata: Metadata = {
  title: "PaceWars — Relay & ekiden race timing on Garmin",
  description: product.summary,
};

const FEATURES = [
  {
    title: "Garmin watch app",
    text: "Big, clear race screens: leg time, pace, heart rate and distance to go. The runner presses READY and the watch does the rest.",
  },
  {
    title: "Automatic baton handoff",
    text: "The leg stops when the runner reaches the zone and the next runner's clock starts on the same second. No marshal, no mat.",
  },
  {
    title: "Host control panel",
    text: "Route editor on a real road map, start and finish flags, numbered exchange flags, teams, runners and manual override.",
  },
  {
    title: "Live leaderboard & big screen",
    text: "Full-screen standings for the finish area with a live map of every runner and the WINNER card.",
  },
  {
    title: "Final places on the wrist",
    text: "WINNER, 2ND PLACE and every place after it appear on each runner's watch when the last leg ends.",
  },
  {
    title: "Strava sync & results export",
    text: "Each leg saves as a run on Garmin Connect, and results export to CSV for Excel or Google Sheets.",
  },
];

const STEPS = [
  { no: "01", title: "Register", text: "Create a host account with your email." },
  { no: "02", title: "Buy tokens", text: "One race costs 20 tokens, by card, Apple Pay or GrabPay." },
  { no: "03", title: "Set up the race", text: "Draw the route, place exchange flags, add teams and runners." },
  { no: "04", title: "Pair the watches", text: "Runners install the free app and share a 6-letter code." },
  { no: "05", title: "Race ready, go!", text: "Lock the setup, fire the gun, follow it live." },
];

export default function PaceWarsPage() {
  return (
    <>
      <ProductHero product={product} secondary={{ href: WATCH_APP, label: "Get the watch app" }} />

      <section className="py-14 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div data-reveal>
            <Eyebrow>Two race formats</Eyebrow>
            <h2 className="text-3xl font-light tracking-tight md:text-5xl">The digital ekiden & relay system.</h2>
          </div>
          <div data-reveal-stagger className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-line bg-surface/60 p-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-red-500">Ekiden</p>
              <h3 className="mt-3 text-lg font-semibold">One long route, split into legs</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Each runner covers a different stretch and hands over at the exchange point.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface/60 p-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-red-500">Relay</p>
              <h3 className="mt-3 text-lg font-semibold">Same lap, runner after runner</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Ideal for parks, campuses, tracks and corporate team runs.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <FeatureGrid
        eyebrow="Everything a race day needs"
        title={
          <>
            No timing company. No mats. <span className="text-accent">Your backyard.</span>
          </>
        }
        items={FEATURES}
      />

      <Gallery
        images={[
          { src: "/products/pacewars/2_waiting.jpg", alt: "PaceWars waiting for the baton" },
          { src: "/products/pacewars/3_your_turn.jpg", alt: "PaceWars YOUR TURN screen" },
          { src: "/products/pacewars/4_running.jpg", alt: "PaceWars running screen" },
          { src: "/products/pacewars/6_winner.jpg", alt: "PaceWars WINNER screen" },
        ]}
      />

      <section className="border-t border-line py-14 md:py-24">
        <Container>
          <div data-reveal className="mb-12">
            <Eyebrow>How it works</Eyebrow>
            <h2 className="text-3xl font-light tracking-tight md:text-5xl">From sign-up to start gun.</h2>
          </div>
          <ol data-reveal-stagger className="grid gap-6 md:grid-cols-5">
            {STEPS.map((s) => (
              <li key={s.no} className="border-t-2 border-line pt-6 transition-colors hover:border-red-500">
                <span className="font-mono text-sm text-red-500">{s.no}</span>
                <h3 className="mt-3 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-line py-14 md:py-24">
        <Container>
          <div data-reveal className="mb-12 max-w-2xl">
            <Eyebrow>Pricing</Eyebrow>
            <h2 className="text-3xl font-light tracking-tight md:text-5xl">Pay per race. Buy in bulk.</h2>
            <p className="mt-4 text-muted">Runners never pay. Tokens never expire; prices in Malaysian Ringgit.</p>
          </div>
          <div data-reveal-stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <PlanCard name="1 race · 20 tokens" price="RM20" note="RM20 per race" items={["Full host panel", "Live leaderboard"]} />
            <PlanCard name="5 races · 100 tokens" price="RM90" note="RM18 per race · save 10%" items={["Full host panel", "Live leaderboard"]} />
            <PlanCard name="10 races · 200 tokens" price="RM160" note="RM16 per race · save 20%" items={["Full host panel", "Live leaderboard"]} />
            <PlanCard highlight name="25 races · 500 tokens" price="RM375" note="RM15 per race · best value" items={["Full host panel", "Live leaderboard"]} />
          </div>
        </Container>
      </section>

      <ProductCTA product={product} text="Run as one. Host your first PaceWars race." />
    </>
  );
}
