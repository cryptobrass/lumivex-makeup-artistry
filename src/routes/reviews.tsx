import { createFileRoute } from "@tanstack/react-router";
import { Reviews } from "@/components/lumivex/Reviews";
import { SiteLayout } from "@/components/lumivex/SiteLayout";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Client Reviews | LUMIVEX Makeup Artistry" },
      {
        name: "description",
        content: "Read client stories about their LUMIVEX makeup artistry experiences.",
      },
    ],
  }),
  component: ReviewsPage,
});

function ReviewsPage() {
  return (
    <SiteLayout>
      <Reviews />
    </SiteLayout>
  );
}
