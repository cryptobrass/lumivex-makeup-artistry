import artist from "@/assets/about-artist.jpg";
import { Reveal } from "./Reveal";
import { STUDIO } from "./data";

const STATS = [
  { value: "12", label: "Years of artistry" },
  { value: "2,400+", label: "Faces illuminated" },
  { value: "650+", label: "Brides, remembered" },
];

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-espresso px-6 py-24 sm:px-10 md:py-36"
    >
      <div className="pointer-events-none absolute -right-36 top-0 h-[34rem] w-[34rem] rounded-full bg-burgundy/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-[0.92fr_1.08fr] md:gap-20 lg:gap-28">
        <Reveal className="dark-surface group relative mx-auto w-full max-w-[34rem] md:mx-0">
          <div className="absolute -inset-3 border border-gold/35" />
          <img
            src={artist}
            alt={`${STUDIO.artist}, founder and lead artist of LUMIVEX, preparing a makeup look`}
            width={1024}
            height={1280}
            loading="lazy"
            decoding="async"
            className="relative aspect-[4/5] w-full object-cover object-[center_38%] shadow-card transition-transform duration-1000 group-hover:scale-[1.015]"
          />
          <div className="motion-safe:animate-float absolute -bottom-5 left-5 border-l border-gold bg-onyx/85 px-5 py-3 backdrop-blur-md sm:left-8">
            <p className="font-display text-2xl italic leading-none text-ivory">{STUDIO.artist}</p>
            <p className="mt-2 text-[0.56rem] uppercase tracking-[0.24em] text-gold-soft">
              Founder · Lead artist
            </p>
          </div>
          <p className="absolute right-4 top-4 text-right text-[0.54rem] uppercase leading-[1.8] tracking-[0.22em] text-ivory/75 sm:right-6 sm:top-6">
            The art of
            <br />
            seeing you
          </p>
        </Reveal>

        <div className="pt-4 md:pt-0">
          <Reveal>
            <p className="mb-5 text-[0.62rem] uppercase tracking-[0.32em] text-gold">
              A point of view · Since 2012
            </p>
            <h2 className="max-w-2xl font-display text-5xl leading-[0.98] tracking-[-0.035em] text-ivory sm:text-6xl lg:text-7xl">
              Makeup should feel like <em className="text-rose">coming home</em> to yourself.
            </h2>
            <div className="mt-8 h-px w-20 bg-gold/70" />
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-8 max-w-xl text-lg leading-8 text-ivory/85">
              I’m {STUDIO.artist}. LUMIVEX began with a simple belief: makeup should never mask you
              — it should illuminate what was already there. In our Beverly Hills studio, every look
              begins with listening, then takes shape around the person wearing it.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-5 max-w-xl text-sm leading-7 text-ivory/60">
              Trained in New York and Paris, I bring a thoughtful hand to every face — from modern
              bridal beauty to the kind of everyday artistry that lets you recognize yourself, only
              more luminous.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-3 border-y border-ivory/15 py-5">
            {STATS.map((stat, index) => (
              <Reveal
                key={stat.label}
                delay={300 + index * 100}
                className={index > 0 ? "border-l border-ivory/15 pl-4 sm:pl-6" : "pr-3 sm:pr-6"}
              >
                <p className="font-display text-3xl text-foil sm:text-4xl">{stat.value}</p>
                <p className="mt-2 max-w-28 text-[0.53rem] uppercase leading-5 tracking-[0.16em] text-ivory/55 sm:text-[0.62rem]">
                  {stat.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
