import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/lumivex/Portfolio";
import { SiteLayout } from "@/components/lumivex/SiteLayout";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Makeup Portfolio | LUMIVEX" },
      {
        name: "description",
        content:
          "Explore the LUMIVEX makeup artistry portfolio, from bridal beauty to modern glam.",
      },
    ],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <SiteLayout>
      <Portfolio />
    </SiteLayout>
  );
}
