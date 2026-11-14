import artist from "@/assets/about-artist.jpg";
import { Reveal } from "./Reveal";
import { STUDIO } from "./data";

const STATS = [
  { value: "12", label: "Years of artistry" },
  { value: "2,400+", label: "Faces glowing" },
  { value: "650+", label: "Happy brides" },
];

export function About() {
  return (
    <section id="about" className="relative bg-blush px-6 py-24 md:py-36">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2 md:gap-20">
        <Reveal className="relative">
          <div className="absolute -left-4 -top-4 h-full w-full rounded-[2rem] border border-gold/40" />
          <img
            src={artist}
            alt={`${STUDIO.artist}, founder and lead artist of LUMIVEX`}
            width={1024}
            height={1280}
            loading="lazy"
            className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-card"
          />
          <div className="absolute -bottom-6 -right-2 animate-float rounded-2xl bg-gold-gradient px-6 py-4 text-onyx shadow-glow md:-right-8">
            <p className="font-script text-3xl leading-none">Camille</p>
            <p className="text-[0.65rem] uppercase tracking-[0.3em]">Founder · Lead Artist</p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="font-script text-4xl text-rose md:text-5xl">Meet the artist</p>
            <h2 className="mt-1 text-4xl uppercase tracking-[0.1em] md:text-6xl">About Lumivex</h2>
            <div className="mt-6 h-px w-24 bg-gold-gradient" />
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-8 text-lg leading-relaxed text-ivory/85">
              I’m {STUDIO.artist}, and LUMIVEX was born from one belief: makeup should never mask you — it should
              illuminate you. From my studio in Beverly Hills, I’ve spent over a decade enhancing women at every
              stage of life, from first proms to golden anniversaries.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Trained in New York and Paris and certified in mature-skin and airbrush techniques, I work with
              clean, luxury formulas that respect your skin and last from the first photo to the final dance.
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={300 + i * 120} className="rounded-2xl border border-border bg-card/60 p-4 text-center">
                <p className="font-display text-3xl text-foil md:text-4xl">{s.value}</p>
                <p className="mt-1 text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground md:text-xs">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
