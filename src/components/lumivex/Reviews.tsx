import { Star } from "lucide-react";
import { Reveal } from "./Reveal";

const REVIEWS = [
  {
    name: "Jessica M.",
    city: "Santa Monica, CA",
    service: "Bridal",
    text: "Camille made me feel like the most beautiful version of myself. My makeup lasted through tears, hugs and nine hours of dancing. Every single photo is perfect.",
  },
  {
    name: "Linda R.",
    city: "Pasadena, CA",
    service: "Ageless Beauty",
    text: "At 61, I’d given up on makeup that didn’t look heavy. She taught me my skin can still glow. I cried — happy tears, and nothing budged!",
  },
  {
    name: "Ashley T.",
    city: "Scottsdale, AZ",
    service: "Destination Wedding",
    text: "Flew her team out for our desert wedding and it was worth every penny. Calm, organized, and my bridesmaids looked unreal.",
  },
  {
    name: "Danielle W.",
    city: "Beverly Hills, CA",
    service: "Evening Glam",
    text: "I’ve worked with artists on three continents. Lumivex is the one I keep coming back to for every gala and premiere.",
  },
  {
    name: "Maria G.",
    city: "Long Beach, CA",
    service: "Private Lesson",
    text: "The lesson changed my mornings. She used my own products and showed me tricks I use every day. Worth it!",
  },
  {
    name: "Brittany K.",
    city: "Austin, TX",
    service: "Photoshoot",
    text: "My headshots have never looked so polished yet so natural. The on-set touch-ups made the whole day effortless.",
  },
] as const;

export function Reviews() {
  const [featured, ...moreReviews] = REVIEWS;

  return (
    <section id="reviews" className="bg-blush px-6 py-24 sm:px-10 md:py-36">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-12 flex flex-col gap-8 border-b border-ivory/15 pb-8 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-[0.62rem] uppercase tracking-[0.32em] text-gold">
              Kind words, kept close
            </p>
            <h2 className="font-display text-5xl leading-[0.95] tracking-[-0.035em] text-ivory sm:text-6xl lg:text-7xl">
              The feeling <em className="text-rose">stays.</em>
            </h2>
          </div>
          <div className="flex items-center gap-4 md:pb-1">
            <span className="font-display text-5xl text-gold-soft">5.0</span>
            <span>
              <span className="flex gap-1 text-gold" aria-label="Rated five out of five">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} aria-hidden="true" size={13} className="fill-current" />
                ))}
              </span>
              <span className="mt-1 block text-[0.56rem] uppercase tracking-[0.16em] text-ivory/55">
                Rated by 400+ clients
              </span>
              <span className="block text-[0.56rem] uppercase tracking-[0.16em] text-ivory/55">
                Google & The Knot
              </span>
            </span>
          </div>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal className="relative flex flex-col justify-between border-l border-gold/60 pl-6 sm:pl-10">
            <span aria-hidden="true" className="font-display text-8xl leading-[0.65] text-gold/50">
              “
            </span>
            <figure className="mt-8">
              <blockquote className="font-display text-3xl leading-[1.24] text-ivory sm:text-4xl lg:text-[2.6rem]">
                {featured.text}
              </blockquote>
              <figcaption className="mt-8">
                <p className="text-sm text-ivory">{featured.name}</p>
                <p className="mt-1 text-[0.58rem] uppercase tracking-[0.18em] text-ivory/55">
                  {featured.city} · <span className="text-gold-soft">{featured.service}</span>
                </p>
              </figcaption>
            </figure>
          </Reveal>

          <div className="divide-y divide-ivory/15 border-y border-ivory/15">
            {moreReviews.map((review, index) => (
              <Reveal key={review.name} delay={(index % 2) * 90}>
                <figure className="py-5 sm:py-6">
                  <blockquote className="font-display text-xl leading-relaxed text-ivory/90 sm:text-2xl">
                    “{review.text}”
                  </blockquote>
                  <figcaption className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="text-sm text-ivory">{review.name}</span>
                    <span className="text-[0.55rem] uppercase tracking-[0.15em] text-ivory/50">
                      {review.city} · <span className="text-gold-soft">{review.service}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
