import { createFileRoute } from "@tanstack/react-router";
import { Services } from "@/components/lumivex/Services";
import { SiteLayout } from "@/components/lumivex/SiteLayout";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Makeup Services | LUMIVEX Makeup Artistry" },
      {
        name: "description",
        content: "Explore bridal, soft glam, editorial and occasion makeup services from LUMIVEX.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <SiteLayout>
      <Services />
    </SiteLayout>
  );
}
