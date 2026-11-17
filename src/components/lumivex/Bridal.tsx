import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "@tanstack/react-router";
import bridal from "@/assets/bridal-main.jpg";
import { Reveal } from "./Reveal";

const PACKAGES = [
  {
    name: "The Bride",
    price: "$475",
    items: [
      "Pre-wedding trial session",
      "Wedding-day airbrush or traditional",
      "Luxury lashes included",
      "Touch-up kit to keep",
    ],
  },
  {
    name: "Luxe Wedding Day",
    price: "$1,250",
    featured: true,
    items: [
      "Everything in The Bride",
      "Up to 4 bridesmaids",
      "Mother of the bride glam",
      "On-site artist until first dance",
    ],
  },
  {
    name: "Bridal Party",
    price: "$135 / person",
    items: [
      "Bridesmaids & family",
      "Flower girl mini-glam ($55)",
      "Lashes included",
      "We travel to your venue",
    ],
  },
];

export function Bridal() {
  return (
    <section
      id="bridal"
      className="relative overflow-hidden bg-espresso px-6 py-24 sm:px-10 md:py-36"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(214,180,119,0.07),transparent_38%,rgba(101,27,56,0.11))]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-[38rem] lg:mx-0">
          <div className="absolute -inset-3 border border-gold/35" />
          <div className="dark-surface relative overflow-hidden">
            <img
              src={bridal}
              alt="Bride in a lace veil with luminous, softly defined bridal makeup"
              width={1280}
              height={1024}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover object-[center_40%] transition-transform duration-1000 hover:scale-[1.025]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-onyx/65 via-transparent to-onyx/10" />
            <div className="absolute bottom-5 left-5 border-l border-gold pl-4 sm:bottom-8 sm:left-8">
              <p className="font-display text-2xl italic text-ivory">A moment, made yours.</p>
              <p className="mt-1 text-[0.54rem] uppercase tracking-[0.22em] text-ivory/70">
                Bridal artistry · Southern California
              </p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="mb-5 text-[0.62rem] uppercase tracking-[0.32em] text-gold">
              For your forever moment
            </p>
            <h2 className="max-w-2xl font-display text-5xl leading-[0.94] tracking-[-0.04em] text-ivory sm:text-6xl lg:text-7xl">
              The morning is <em className="text-rose">part of the memory.</em>
            </h2>
            <p className="mt-7 max-w-xl text-sm leading-7 text-ivory/70 sm:text-base">
              Unhurried, personal beauty that feels like you and photographs like a dream. From your
              first trial to the last touch before you walk out, every detail is considered.
            </p>
            <p className="mt-4 text-[0.6rem] uppercase tracking-[0.2em] text-gold-soft/80">
              On-location artistry · Beverly Hills, Los Angeles & destination
            </p>
          </Reveal>

          <div className="mt-10 border-t border-ivory/15">
            {PACKAGES.map((pack, index) => (
              <Reveal key={pack.name} delay={index * 100}>
                <article className="border-b border-ivory/15 py-5 sm:py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="font-display text-2xl text-ivory sm:text-3xl">{pack.name}</h3>
                      {pack.featured && (
                        <span className="text-[0.53rem] uppercase tracking-[0.2em] text-gold">
                          Most loved
                        </span>
                      )}
                    </div>
                    <p className="font-display text-2xl text-gold-soft">{pack.price}</p>
                  </div>
                  <ul className="mt-3 grid gap-x-4 gap-y-2 sm:grid-cols-2">
                    {pack.items.map((item) => (
                      <li key={item} className="flex gap-2 text-xs leading-5 text-ivory/65">
                        <Check aria-hidden="true" size={14} className="mt-0.5 shrink-0 text-gold" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={320}>
            <Link
              to="/contact"
              className="mt-8 inline-flex min-h-12 items-center gap-4 border border-gold bg-gold-gradient px-6 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-onyx transition-colors hover:border-ivory hover:bg-ivory"
            >
              Begin a bridal enquiry
              <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.5} />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
