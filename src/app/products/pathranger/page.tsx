import type { Metadata } from "next";
import { Container, Eyebrow } from "@/components/ui";
import { FeatureGrid, Gallery, PlanCard, ProductCTA, ProductHero } from "@/components/ProductPage";
import { getProduct } from "@/lib/products";

const product = getProduct("pathranger");

export const metadata: Metadata = {
  title: "PathRanger — Offline topo navigation for Garmin",
  description: product.summary,
};

const FEATURES = [
  {
    title: "Real topographic maps, offline",
    text: "20 m contours with height labels, rivers and water, land cover, hillshade, summits and spot heights, all stored on the watch.",
  },
  {
    title: "True map scales",
    text: "1:5 000 up to 1:500 000, where 1 cm on the screen is the real ground distance, like a paper map.",
  },
  {
    title: "Malaysian grids built in",
    text: "MGRS and UTM, plus GDM2000 RSO / BRSO, the nine state Cassini grids, Kertau and Timbalai RSO.",
  },
  {
    title: "GPX routes & TrackBack",
    text: "Send routes to the watch, get an off-route alert and an elevation profile, or follow your own track back home.",
  },
  {
    title: "Military compass",
    text: "Lensatic-style compass in mils or degrees, with sighting wire, big bearing readout and back bearing.",
  },
  {
    title: "Beacon, SOS & race screens",
    text: "A live location link for family and crew, SOS to the beacon page, and race screens with up to 50 beacons.",
  },
];

export default function PathRangerPage() {
  return (
    <>
      <ProductHero product={product} />

      <FeatureGrid
        eyebrow="On the watch"
        title={
          <>
            Built for jungle ops, ridge lines and <span className="text-accent">ultra trails</span>.
          </>
        }
        items={FEATURES}
      />

      <Gallery
        images={[
          { src: "/products/pathranger/field-wrist.webp", alt: "PathRanger on a runner's wrist" },
          { src: "/products/pathranger/field-trail.webp", alt: "PathRanger on the trail" },
          { src: "/products/pathranger/field-check.webp", alt: "Checking position with PathRanger" },
          { src: "/products/pathranger/field-phone.webp", alt: "PathRanger beacon on a phone" },
        ]}
      />

      <section className="border-t border-line py-14 md:py-24">
        <Container>
          <div data-reveal className="mb-12 max-w-2xl">
            <Eyebrow>Free or Pro</Eyebrow>
            <h2 className="text-3xl font-light tracking-tight md:text-5xl">Start free. Add topo when you need it.</h2>
          </div>
          <div data-reveal-stagger className="grid gap-6 md:grid-cols-2">
            <PlanCard
              name="PathRanger Free · Connect IQ Store"
              price="MYR 0"
              note="No account, no licence"
              items={[
                "Track map with UTM grid, route, breadcrumb and POIs",
                "GPX routes, off-route alert, elevation profile",
                "TrackBack and POIs",
                "Run, Trail Run, Hike and Walk recording, synced to Garmin Connect",
                "Beacon: live location link for family and crew",
              ]}
            />
            <PlanCard
              highlight
              name="PathRanger Pro · Field Manager"
              price="MYR 50"
              note="Lifetime · one watch · no subscription"
              items={[
                "Everything in Free",
                "Offline topo maps for Peninsular Malaysia",
                "True scales 1:5 000 to 1:500 000",
                "Malaysian GDM2000, Cassini, Kertau and Timbalai grids",
                "Military compass and SOS to your beacon page",
              ]}
            />
          </div>
        </Container>
      </section>

      <ProductCTA product={product} text="Own the terrain. Get PathRanger on your Garmin." />
    </>
  );
}
