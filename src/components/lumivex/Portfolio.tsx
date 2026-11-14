import p1 from "@/assets/portfolio-1.jpg";
import p2 from "@/assets/portfolio-2.jpg";
import p3 from "@/assets/portfolio-3.jpg";
import p4 from "@/assets/portfolio-4.jpg";
import p5 from "@/assets/portfolio-5.jpg";
import bride from "@/assets/bridal-main.jpg";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const WORKS = [
  { src: p1, w: 896, h: 1152, title: "Bronze Goddess", tag: "Evening Glam", alt: "Woman with bronze smoky eye and glossy berry lips" },
  { src: p2, w: 896, h: 1152, title: "Silver Radiance", tag: "Ageless Beauty", alt: "Silver-haired woman with soft rose glam makeup and pearl earrings" },
  { src: bride, w: 1280, h: 1024, title: "Candlelit Bride", tag: "Bridal", alt: "Bride in lace veil with luminous soft glam makeup" },
  { src: p3, w: 896, h: 1152, title: "Glass Skin Bloom", tag: "Soft Glam", alt: "Woman with dewy glass skin and coral glossy lips" },
  { src: p4, w: 896, h: 1152, title: "Red Carpet Ruby", tag: "Full Glam", alt: "Woman with winged eyeliner and classic ruby red lips" },
  { src: p5, w: 896, h: 1152, title: "The Lumivex Kit", tag: "Behind the Brush", alt: "Gold makeup brushes, lipsticks and eyeshadow palette on black marble" },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="bg-blush px-6 py-24 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          script="Our artistry"
          title="Portfolio"
          intro="A glimpse of the faces we’ve had the honor to illuminate across Los Angeles."
        />
        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
          {WORKS.map((w, i) => (
            <Reveal key={w.title} delay={(i % 3) * 140} className="mb-6 break-inside-avoid">
              <figure className="group relative overflow-hidden rounded-3xl shadow-card">
                <img
                  src={w.src}
                  alt={w.alt}
                  width={w.w}
                  height={w.h}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-3 bg-gradient-to-t from-onyx/90 to-transparent p-6 opacity-90 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-xs uppercase tracking-[0.3em] text-gold">{w.tag}</p>
                  <p className="font-display text-2xl text-ivory">{w.title}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
