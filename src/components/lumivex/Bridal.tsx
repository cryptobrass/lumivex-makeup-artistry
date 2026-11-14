import { Check } from "lucide-react";
import party from "@/assets/bridal-party.jpg";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const PACKAGES = [
  {
    name: "The Bride",
    price: "$475",
    shade: "shade-rose",
    items: ["Pre-wedding trial session", "Wedding-day airbrush or traditional", "Luxury lashes included", "Touch-up kit to keep"],
  },
  {
    name: "Luxe Wedding Day",
    price: "$1,250",
    shade: "shade-ruby",
    featured: true,
    items: ["Everything in The Bride", "Up to 4 bridesmaids", "Mother of the bride glam", "On-site artist until first dance"],
  },
  {
    name: "Bridal Party",
    price: "$135 / person",
    shade: "shade-mauve",
    items: ["Bridesmaids & family", "Flower girl mini-glam ($55)", "Lashes included", "We travel to your venue"],
  },
];

export function Bridal() {
  return (
    <section id="bridal" className="px-6 py-24 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          script="Your forever moment"
          title="Bridal"
          intro="Calm, joyful, unhurried mornings — and makeup that looks breathtaking in person and timeless in photos."
        />

        <Reveal className="relative mb-16 overflow-hidden rounded-[2rem] shadow-card">
          <img
            src={party}
            alt="Makeup artist applying blush to a smiling bride while bridesmaids relax in the background"
            width={1152}
            height={896}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover md:aspect-[21/9]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-onyx/85 via-onyx/30 to-transparent" />
          <div className="absolute inset-y-0 left-0 flex max-w-md flex-col justify-center p-8 md:p-14">
            <p className="font-script text-3xl text-gold-soft md:text-4xl">We come to you</p>
            <p className="mt-2 font-display text-2xl leading-snug text-ivory md:text-4xl">
              Serving weddings across Southern California, Napa & Las Vegas.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {PACKAGES.map((p, i) => (
            <Reveal key={p.name} delay={i * 150}>
              <article
                className={`relative flex h-full flex-col rounded-3xl border p-8 transition-transform duration-500 hover:-translate-y-2 ${
                  p.featured ? "border-gold bg-card shadow-glow" : "border-border bg-card/70 shadow-card"
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold-gradient px-4 py-1 text-[0.65rem] uppercase tracking-[0.25em] text-onyx">
                    Most loved
                  </span>
                )}
                <h3 className="text-3xl text-ivory">{p.name}</h3>
                <p className="mt-2 font-display text-4xl text-foil">{p.price}</p>
                <ul className="mt-6 space-y-3 text-muted-foreground">
                  {p.items.map((it) => (
                    <li key={it} className="flex gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                      {it}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`pill-shade ${p.shade} mt-8 inline-flex justify-center rounded-full px-6 py-3 text-sm uppercase tracking-[0.2em]`}
                >
                  Reserve your date
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
