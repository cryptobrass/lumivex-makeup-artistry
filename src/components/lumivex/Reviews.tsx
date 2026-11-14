import { Star } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const REVIEWS = [
  { name: "Jessica M.", city: "Santa Monica, CA", service: "Bridal", text: "Camille made me feel like the most beautiful version of myself. My makeup lasted through tears, hugs and nine hours of dancing. Every single photo is perfect." },
  { name: "Linda R.", city: "Pasadena, CA", service: "Ageless Beauty", text: "At 61, I’d given up on makeup that didn’t look heavy. She taught me my skin can still glow. I cried — happy tears, and nothing budged!" },
  { name: "Ashley T.", city: "Scottsdale, AZ", service: "Destination Wedding", text: "Flew her team out for our desert wedding and it was worth every penny. Calm, organized, and my bridesmaids looked unreal." },
  { name: "Danielle W.", city: "Beverly Hills, CA", service: "Evening Glam", text: "I’ve worked with artists on three continents. Lumivex is the one I keep coming back to for every gala and premiere." },
  { name: "Maria G.", city: "Long Beach, CA", service: "Private Lesson", text: "The lesson changed my mornings. She used my own products and showed me tricks I use every day. Worth it!" },
  { name: "Brittany K.", city: "Austin, TX", service: "Photoshoot", text: "My headshots have never looked so polished yet so natural. The on-set touch-ups made the whole day effortless." },
];

export function Reviews() {
  return (
    <section id="reviews" className="bg-blush px-6 py-24 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading script="Kind words" title="Reviews" intro="Rated 5.0 by more than 400 clients on Google & The Knot." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={(i % 3) * 140}>
              <figure className="relative h-full rounded-3xl border border-border bg-card p-8 shadow-card">
                <span className="absolute right-6 top-2 font-display text-8xl leading-none text-gold/20">“</span>
                <div className="flex gap-1 text-gold">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-5 font-display text-xl leading-relaxed text-ivory/90">{r.text}</blockquote>
                <figcaption className="mt-6 border-t border-border pt-4">
                  <p className="font-medium text-ivory">{r.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {r.city} · <span className="text-rose">{r.service}</span>
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
