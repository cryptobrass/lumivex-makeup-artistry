import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/lumivex/Contact";
import { SiteLayout } from "@/components/lumivex/SiteLayout";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Booking | LUMIVEX Makeup Artistry" },
      {
        name: "description",
        content: "Contact LUMIVEX Makeup Artistry in Beverly Hills to inquire about your booking.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <Contact />
    </SiteLayout>
  );
}
