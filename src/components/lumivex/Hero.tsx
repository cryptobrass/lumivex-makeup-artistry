import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import portrait from "@/assets/portfolio-1.jpg";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    let frame = 0;
    const updateParallax = () => {
      frame = 0;
      const progress = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 0
        : Math.min(Math.max(window.scrollY, 0), hero.offsetHeight) * 0.08;
      hero.style.setProperty("--hero-parallax", `${progress}px`);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="dark-surface relative isolate min-h-svh overflow-hidden bg-onyx"
    >
      <img
        src={portrait}
        alt="Editorial close-up of a model with luminous bronze makeup and a sculpted berry lip"
        width={896}
        height={1152}
        fetchPriority="high"
        className="hero-parallax-image absolute inset-y-0 right-0 h-full w-full object-cover object-[center_38%] md:w-[82%] md:object-[center_42%]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#080707_0%,rgba(8,7,7,0.94)_18%,rgba(8,7,7,0.68)_42%,rgba(8,7,7,0.08)_78%),linear-gradient(0deg,#080707_0%,rgba(8,7,7,0.52)_22%,transparent_62%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_28%,rgba(214,180,119,0.12),transparent_38%)]" />

      <div className="relative z-10 flex min-h-svh flex-col justify-end px-6 pb-10 pt-32 sm:px-10 sm:pb-14 md:px-16 md:pb-16">
        <div className="absolute left-6 top-32 hidden border-l border-gold/60 pl-3 font-sans text-[0.58rem] uppercase leading-[1.8] tracking-[0.28em] text-ivory/70 sm:block md:left-16">
          The modern
          <br />
          beauty house
          <br />
          of Beverly Hills
        </div>

        <div className="mb-12 max-w-4xl animate-rise md:mb-14">
          <p className="mb-5 flex items-center gap-3 text-[0.62rem] uppercase tracking-[0.32em] text-gold-soft sm:text-xs">
            <span className="h-px w-9 bg-gold/80" />
            Makeup artistry, considered
          </p>
          <h1 className="max-w-4xl font-display text-[clamp(4.5rem,10vw,9rem)] leading-[0.79] tracking-[-0.055em] text-ivory">
            A ritual of
            <br />
            becoming <em className="text-foil">you.</em>
          </h1>
          <div className="mt-8 flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-sm text-sm leading-7 text-ivory/75 sm:text-base">
              Modern, soul-revealing makeup for the moments that become part of your story.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center justify-center border border-gold bg-gold-gradient px-6 text-[0.66rem] font-medium uppercase tracking-[0.2em] text-onyx transition-colors hover:border-ivory hover:bg-ivory"
              >
                Reserve your session
              </a>
              <Link
                to="/portfolio"
                className="inline-flex min-h-12 items-center justify-center border border-ivory/45 bg-onyx/20 px-6 text-[0.66rem] uppercase tracking-[0.2em] text-ivory backdrop-blur-sm transition-colors hover:border-gold hover:text-gold-soft"
              >
                Discover the work
              </Link>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-ivory/20 pt-4 text-[0.56rem] uppercase tracking-[0.22em] text-ivory/65 sm:text-[0.62rem]">
          <span>LUMIVEX · Makeup Artistry</span>
          <span className="hidden sm:inline">Beverly Hills · Los Angeles</span>
          <span>34°04′ N — 118°24′ W</span>
        </div>
      </div>
    </section>
  );
}
