import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import p1 from "@/assets/portfolio-1.jpg";
import p2 from "@/assets/portfolio-2.jpg";
import p3 from "@/assets/portfolio-3.jpg";
import p4 from "@/assets/portfolio-4.jpg";
import p5 from "@/assets/portfolio-5.jpg";
import bride from "@/assets/bridal-main.jpg";
import { Reveal } from "./Reveal";

const WORKS = [
  {
    src: p1,
    w: 896,
    h: 1152,
    title: "Bronze Goddess",
    category: "Full Glam",
    alt: "Woman with bronze smoky eye and glossy berry lips",
    aspect: "aspect-[4/5]",
  },
  {
    src: p2,
    w: 896,
    h: 1152,
    title: "Silver Radiance",
    category: "Ageless Beauty",
    alt: "Silver-haired woman with soft rose glam makeup and pearl earrings",
    aspect: "aspect-[3/4]",
  },
  {
    src: bride,
    w: 1280,
    h: 1024,
    title: "Candlelit Bride",
    category: "Bridal",
    alt: "Bride in lace veil with luminous soft glam makeup",
    aspect: "aspect-[5/4]",
  },
  {
    src: p3,
    w: 896,
    h: 1152,
    title: "Glass Skin Bloom",
    category: "Soft Glam",
    alt: "Woman with dewy glass skin and coral glossy lips",
    aspect: "aspect-[4/5]",
  },
  {
    src: p4,
    w: 896,
    h: 1152,
    title: "Red Carpet Ruby",
    category: "Full Glam",
    alt: "Woman with winged eyeliner and classic ruby red lips",
    aspect: "aspect-[4/5]",
  },
  {
    src: p5,
    w: 896,
    h: 1152,
    title: "The Lumivex Kit",
    category: "Behind the Brush",
    alt: "Gold makeup brushes, lipsticks and eyeshadow palette on black marble",
    aspect: "aspect-[4/3]",
  },
] as const;

const FILTERS = [
  "All",
  "Bridal",
  "Soft Glam",
  "Full Glam",
  "Ageless Beauty",
  "Behind the Brush",
] as const;

export function Portfolio() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogOpen = selectedIndex !== null;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const works = WORKS.filter((work) => filter === "All" || work.category === filter);
  const selectedWork = selectedIndex === null ? null : works[selectedIndex];

  useEffect(() => {
    if (!dialogOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowLeft") {
        setSelectedIndex((index) =>
          index === null ? null : (index - 1 + works.length) % works.length,
        );
      }
      if (event.key === "ArrowRight") {
        setSelectedIndex((index) => (index === null ? null : (index + 1) % works.length));
      }
      if (event.key === "Tab") {
        const buttons =
          dialogRef.current?.querySelectorAll<HTMLButtonElement>("button:not([disabled])");
        if (!buttons?.length) return;
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    closeButtonRef.current?.focus();
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      triggerRef.current?.focus();
    };
  }, [dialogOpen, works.length]);

  const selectFilter = (value: (typeof FILTERS)[number]) => {
    setSelectedIndex(null);
    setFilter(value);
  };

  return (
    <section id="portfolio" className="bg-blush px-6 py-24 sm:px-10 md:py-36">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-10 flex flex-col gap-7 border-b border-ivory/15 pb-8 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-[0.62rem] uppercase tracking-[0.32em] text-gold">
              Faces, light and feeling
            </p>
            <h2 className="font-display text-5xl leading-[0.95] tracking-[-0.035em] text-ivory sm:text-6xl lg:text-7xl">
              The art of <em className="text-rose">you.</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-ivory/60">
            A living collection of beauty, shaped by the person in the chair — never by a single
            ideal.
          </p>
        </Reveal>

        <div className="mb-8 flex gap-x-6 gap-y-3 overflow-x-auto border-b border-ivory/10 pb-4 [scrollbar-width:none]">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => selectFilter(item)}
              className={`relative shrink-0 pb-1 text-[0.58rem] uppercase tracking-[0.17em] transition-colors after:absolute after:inset-x-0 after:-bottom-[1.05rem] after:h-px after:origin-left after:bg-gold after:transition-transform sm:text-[0.64rem] ${
                filter === item
                  ? "text-gold-soft after:scale-x-100"
                  : "text-ivory/55 after:scale-x-0 hover:text-ivory hover:after:scale-x-100"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {works.map((work, index) => (
            <Reveal key={work.title} delay={(index % 3) * 90} className="mb-4 break-inside-avoid">
              <figure className="dark-surface group relative overflow-hidden bg-espresso">
                <button
                  type="button"
                  aria-label={`View ${work.title}, ${work.category}`}
                  aria-haspopup="dialog"
                  onClick={(event) => {
                    triggerRef.current = event.currentTarget;
                    setSelectedIndex(index);
                  }}
                  className="relative block w-full overflow-hidden text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  <img
                    src={work.src}
                    alt={work.alt}
                    width={work.w}
                    height={work.h}
                    loading="lazy"
                    className={`${work.aspect} w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.045]`}
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-onyx/85 via-transparent to-onyx/10 opacity-75 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-6">
                    <span>
                      <span className="block text-[0.55rem] uppercase tracking-[0.22em] text-gold-soft">
                        {work.category}
                      </span>
                      <span className="mt-1 block font-display text-2xl text-ivory sm:text-3xl">
                        {work.title}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="mb-1 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-ivory/50 text-ivory transition-colors group-hover:border-gold group-hover:text-gold"
                    >
                      <ArrowUpRight size={16} strokeWidth={1.4} />
                    </span>
                  </span>
                </button>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      {selectedWork && selectedIndex !== null && (
        <div
          role="dialog"
          ref={dialogRef}
          aria-modal="true"
          aria-label={`${selectedWork.title} — ${selectedWork.category}`}
          className="dark-surface fixed inset-0 z-[70] flex items-center justify-center bg-onyx/95 p-4 backdrop-blur-md sm:p-8"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedIndex(null);
          }}
        >
          <button
            type="button"
            ref={closeButtonRef}
            aria-label="Close image viewer"
            onClick={() => setSelectedIndex(null)}
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            aria-label="Previous image"
            onClick={() => setSelectedIndex((selectedIndex - 1 + works.length) % works.length)}
            className="absolute left-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-ivory/25 bg-onyx/60 text-ivory transition-colors hover:border-gold hover:text-gold sm:left-6"
          >
            <ChevronLeft size={20} strokeWidth={1.5} />
          </button>
          <figure className="flex max-h-full max-w-5xl flex-col items-center">
            <img
              src={selectedWork.src}
              alt={selectedWork.alt}
              width={selectedWork.w}
              height={selectedWork.h}
              className="max-h-[78svh] max-w-full object-contain"
            />
            <figcaption className="mt-4 text-center">
              <p className="text-[0.58rem] uppercase tracking-[0.24em] text-gold">
                {selectedWork.category}
              </p>
              <p className="mt-1 font-display text-2xl text-ivory">{selectedWork.title}</p>
            </figcaption>
          </figure>
          <button
            type="button"
            aria-label="Next image"
            onClick={() => setSelectedIndex((selectedIndex + 1) % works.length)}
            className="absolute right-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-ivory/25 bg-onyx/60 text-ivory transition-colors hover:border-gold hover:text-gold sm:right-6"
          >
            <ChevronRight size={20} strokeWidth={1.5} />
          </button>
        </div>
      )}
    </section>
  );
}
