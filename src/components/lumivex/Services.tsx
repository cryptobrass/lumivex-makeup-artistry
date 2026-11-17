import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import detail from "@/assets/portfolio-3.jpg";
import { Reveal } from "./Reveal";

const SERVICES = [
  {
    title: "Bridal makeup",
    category: "Wedding day",
    price: "From $475",
    description: "Personal, camera-ready artistry for the morning you will remember forever.",
  },
  {
    title: "Natural makeup",
    category: "Fresh complexion",
    price: "By inquiry",
    description: "Light-catching skin and thoughtful definition, with your own features in focus.",
  },
  {
    title: "Soft glam",
    category: "Signature look",
    price: "From $150",
    description: "Polished, softly sculpted beauty that still feels entirely like you.",
  },
  {
    title: "Full glam",
    category: "Evening",
    price: "From $195",
    description: "Expressive eyes, refined dimension and a lasting finish for the spotlight.",
  },
  {
    title: "Special occasion",
    category: "Celebration",
    price: "From $195",
    description:
      "A considered look for milestones, celebrations and everything worth dressing for.",
  },
  {
    title: "Editorial makeup",
    category: "Creative direction",
    price: "From $250",
    description: "Artistry developed around the mood, brief and story of your shoot.",
  },
  {
    title: "Photoshoot makeup",
    category: "On set",
    price: "From $250",
    description: "Camera-aware skin and detail, with on-set touch-ups for a seamless day.",
  },
  {
    title: "Ageless beauty",
    category: "Skin-first",
    price: "From $165",
    description: "Hydrating, light-handed techniques created for mature skin and real life.",
  },
  {
    title: "Airbrush finish",
    category: "Long wear",
    price: "From $185",
    description: "A weightless, even finish designed to stay fresh through the occasion.",
  },
  {
    title: "Private lessons",
    category: "One to one",
    price: "From $220",
    description: "A personal session using your own kit, tailored to your routine and pace.",
  },
];

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden px-6 py-24 sm:px-10 md:py-36">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-14 grid gap-6 border-b border-ivory/15 pb-8 md:grid-cols-[1fr_auto] md:items-end md:pb-10">
          <div>
            <p className="mb-4 text-[0.62rem] uppercase tracking-[0.32em] text-gold">
              The Lumivex menu · 01—10
            </p>
            <h2 className="max-w-3xl font-display text-5xl leading-[0.95] tracking-[-0.035em] text-ivory sm:text-6xl lg:text-7xl">
              Artistry for every <em className="text-rose">occasion.</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-ivory/60 md:pb-1">
            Each booking begins with a conversation. Together, we shape a look around your features,
            your plans and how you want to feel.
          </p>
        </Reveal>

        <div className="grid items-start gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <Reveal className="relative">
            <div className="absolute -inset-3 border border-gold/30" />
            <div className="relative overflow-hidden">
              <img
                src={detail}
                alt="Close-up of softly illuminated skin and delicate makeup artistry"
                width={896}
                height={1152}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover transition-transform duration-1000 hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-onyx/80 via-transparent to-transparent" />
              <div className="dark-surface absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
                <div>
                  <p className="text-[0.58rem] uppercase tracking-[0.28em] text-gold-soft">
                    Our approach
                  </p>
                  <p className="mt-2 font-display text-3xl italic leading-none text-ivory">
                    Always, you.
                  </p>
                </div>
                <span className="font-display text-sm text-ivory/65">01 / 10</span>
              </div>
            </div>
          </Reveal>

          <div className="divide-y divide-ivory/15 border-y border-ivory/15">
            {SERVICES.map((service, index) => (
              <Reveal key={service.title} delay={(index % 2) * 90}>
                <Link
                  to="/contact"
                  aria-label={`Inquire about ${service.title}`}
                  className="group grid min-h-[6.25rem] grid-cols-[2rem_1fr_auto] items-center gap-3 py-4 transition-colors hover:bg-ivory/[0.025] sm:grid-cols-[2.5rem_1fr_auto] sm:gap-5 sm:py-5"
                >
                  <span className="font-display text-lg text-gold/70">0{index + 1}</span>
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="font-display text-[1.35rem] leading-tight text-ivory transition-colors group-hover:text-gold-soft sm:text-2xl">
                        {service.title}
                      </span>
                      <span className="text-[0.53rem] uppercase tracking-[0.17em] text-ivory/45 sm:text-[0.58rem]">
                        {service.category}
                      </span>
                    </span>
                    <span className="mt-1 block max-w-lg text-xs leading-5 text-ivory/55 sm:text-sm">
                      {service.description}
                    </span>
                  </span>
                  <span className="flex flex-col items-end gap-2 pl-1 text-right">
                    <span className="whitespace-nowrap text-[0.55rem] uppercase tracking-[0.12em] text-gold-soft sm:text-[0.62rem] sm:tracking-[0.16em]">
                      {service.price}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      size={15}
                      strokeWidth={1.4}
                      className="text-ivory/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
