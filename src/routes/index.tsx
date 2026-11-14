import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/lumivex/Hero";
import { StickyNav } from "@/components/lumivex/StickyNav";
import { About } from "@/components/lumivex/About";
import { Services } from "@/components/lumivex/Services";
import { Portfolio } from "@/components/lumivex/Portfolio";
import { Bridal } from "@/components/lumivex/Bridal";
import { Reviews } from "@/components/lumivex/Reviews";
import { Contact } from "@/components/lumivex/Contact";

const TITLE = "LUMIVEX Makeup Artistry | Luxury Makeup Artist in Beverly Hills";
const DESC =
  "Luxury bridal, glam and ageless beauty makeup in Beverly Hills & Los Angeles. Book LUMIVEX Makeup Artistry for weddings, events and photoshoots.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="overflow-x-hidden">
      <StickyNav />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Bridal />
      <Reviews />
      <Contact />
    </main>
  );
}
