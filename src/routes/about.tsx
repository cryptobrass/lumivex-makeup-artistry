import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/lumivex/About";
import { SiteLayout } from "@/components/lumivex/SiteLayout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About LUMIVEX | Luxury Makeup Artistry" },
      {
        name: "description",
        content: "Meet LUMIVEX founder and lead artist Camille Hartley in Beverly Hills.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <About />
    </SiteLayout>
  );
}
