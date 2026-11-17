import { createFileRoute } from "@tanstack/react-router";
import { Bridal } from "@/components/lumivex/Bridal";
import { SiteLayout } from "@/components/lumivex/SiteLayout";

export const Route = createFileRoute("/bridal")({
  head: () => ({
    meta: [
      { title: "Bridal Makeup | LUMIVEX Makeup Artistry" },
      {
        name: "description",
        content: "Discover a personal, considered bridal makeup experience from LUMIVEX.",
      },
    ],
  }),
  component: BridalPage,
});

function BridalPage() {
  return (
    <SiteLayout>
      <Bridal />
    </SiteLayout>
  );
}
