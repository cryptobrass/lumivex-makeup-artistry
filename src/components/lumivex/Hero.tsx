import heroAsset from "@/assets/lumivex-hero.png.asset.json";
import { NAV } from "./data";

export function Hero() {
  return (
    <section id="home" className="relative min-h-svh overflow-hidden">
      <img
        src={heroAsset.url}
        alt="Woman with radiant, glowing makeup gazing upward beside her reflection in a vanity mirror"
        width={1672}
        height={941}
        className="absolute inset-0 h-full w-full object-cover object-[68%_center]"
      />
      <div className="absolute inset-0 bg-veil" />

      <div className="relative z-10 flex min-h-svh flex-col">
        {/* Brand + seven lipstick-shade menu pills */}
        <header className="px-4 pt-6 md:pt-8">
          <div className="animate-rise text-center">
            <p className="font-display text-3xl tracking-[0.5em] text-foil md:text-5xl">LUMIVEX</p>
            <p className="-mt-1 font-script text-2xl text-ivory md:text-3xl">Makeup Artistry</p>
          </div>
          <nav aria-label="Main" className="mx-auto mt-5 max-w-5xl">
            <ul className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
              {NAV.map((item, i) => (
                <li key={item.id} className="animate-rise" style={{ animationDelay: `${200 + i * 90}ms` }}>
                  <a
                    href={`#${item.id}`}
                    className={`pill-shade ${item.shade} inline-flex rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] md:px-6 md:py-2.5 md:text-sm`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        {/* Headline */}
        <div className="mt-auto px-6 pb-14 md:px-14 md:pb-20">
          <div className="max-w-xl animate-rise" style={{ animationDelay: "900ms" }}>
            <p className="text-xs uppercase tracking-[0.4em] text-gold-soft md:text-sm">Beverly Hills · Los Angeles</p>
            <h1 className="mt-3 text-5xl leading-[0.95] text-ivory md:text-7xl">
              Reveal the <em className="text-foil not-italic">glow</em>
              <br />
              you’ve always had.
            </h1>
            <p className="mt-5 max-w-md text-base text-ivory/80 md:text-lg">
              Luxury makeup for every age, every face, every moment that matters.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex rounded-full bg-gold-gradient px-7 py-3 text-sm font-medium uppercase tracking-[0.2em] text-onyx shadow-glow transition-transform hover:-translate-y-0.5"
              >
                Book Your Glow
              </a>
              <a
                href="#portfolio"
                className="inline-flex rounded-full border border-gold-soft/60 px-7 py-3 text-sm uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-ivory/10"
              >
                View Portfolio
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
