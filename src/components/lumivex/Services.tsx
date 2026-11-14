import { Sparkles, Moon, Flower2, Camera, Wind, GraduationCap } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const SERVICES = [
  { icon: Sparkles, title: "Soft Glam", price: "from $150", text: "Luminous skin, sculpted cheeks and a rosy lip — effortlessly polished for brunches, birthdays and date nights.", shade: "shade-rose" },
  { icon: Moon, title: "Evening Full Glam", price: "from $195", text: "Smoldering eyes, flawless lashes and long-wear perfection for galas, red carpets and black-tie events.", shade: "shade-ruby" },
  { icon: Flower2, title: "Ageless Beauty", price: "from $165", text: "Hydrating, lightweight techniques designed for mature skin that lift, brighten and never settle into lines.", shade: "shade-coral" },
  { icon: Camera, title: "Editorial & Photoshoot", price: "from $250", text: "Camera-ready artistry for headshots, campaigns and portraits, with on-set touch-ups included.", shade: "shade-fuchsia" },
  { icon: Wind, title: "Airbrush Finish", price: "from $185", text: "A weightless, second-skin finish that stays fresh through heat, happy tears and 12-hour days.", shade: "shade-mauve" },
  { icon: GraduationCap, title: "Private Lessons", price: "from $220", text: "A one-on-one masterclass in your own kit — learn the routine that makes you feel unstoppable.", shade: "shade-plum" },
];

export function Services() {
  return (
    <section id="services" className="px-6 py-24 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          script="Tailored to you"
          title="Makeup Services"
          intro="Every appointment begins with a skin consultation so your look feels like you — only more radiant."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 140}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-card transition-transform duration-500 hover:-translate-y-2">
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gold/10 blur-2xl transition-opacity group-hover:opacity-100" />
                <span className={`pill-shade ${s.shade} inline-flex h-14 w-14 items-center justify-center rounded-full`}>
                  <s.icon className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <h3 className="mt-6 text-3xl text-ivory">{s.title}</h3>
                <p className="mt-1 text-sm uppercase tracking-[0.25em] text-gold">{s.price}</p>
                <p className="mt-4 leading-relaxed text-muted-foreground">{s.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
