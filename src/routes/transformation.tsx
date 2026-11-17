import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/lumivex/SiteLayout";
import { Transformation } from "@/components/lumivex/Transformation";

export const Route = createFileRoute("/transformation")({
  head: () => ({
    meta: [
      { title: "Makeup Transformation | LUMIVEX Makeup Artistry" },
      {
        name: "description",
        content:
          "Explore a LUMIVEX soft-glam makeup transformation with an interactive before-and-after comparison.",
      },
    ],
  }),
  component: TransformationPage,
});

function TransformationPage() {
  return (
    <SiteLayout>
      <Transformation />
    </SiteLayout>
  );
}
