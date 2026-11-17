import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import before from "@/assets/main project/y/000.jpg";
import after from "@/assets/main project/y/001.jpg";
import secondBefore from "@/assets/main project/y (2)/100.jpg";
import secondAfter from "@/assets/main project/y (2)/101.jpg";
import thirdBefore from "@/assets/main project/y (3)/200.jpg";
import thirdAfter from "@/assets/main project/y (3)/201.jpg";
import fourthBefore from "@/assets/main project/y (4)/301.jpg";
import fourthAfter from "@/assets/main project/y (4)/302.jpg";
import fifthBefore from "@/assets/main project/y (5)/400.jpg";
import fifthAfter from "@/assets/main project/y (5)/401.jpg";
import sixthBefore from "@/assets/main project/y (5.5)/350.jpg";
import sixthAfter from "@/assets/main project/y (5.5)/351.jpg";
import seventhBefore from "@/assets/main project/y (6)/500.jpg";
import seventhAfter from "@/assets/main project/y (6)/501.jpg";
import eighthBefore from "@/assets/main project/y (7)/600.jpg";
import eighthAfter from "@/assets/main project/y (7)/601.jpg";
import ninthBefore from "@/assets/main project/y (8)/700.jpg";
import ninthAfter from "@/assets/main project/y (8)/701.jpg";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { Reveal } from "./Reveal";

const TRANSFORMATIONS = [
  {
    eyebrow: "A moment, transformed",
    title: "Beauty, revealed.",
    before: before,
    after: after,
    beforeAlt: "Client before her makeup transformation",
    afterAlt: "Client after her luminous soft-glam makeup transformation",
  },
  {
    eyebrow: "Another look",
    title: "Soft glam, beautifully defined.",
    before: secondBefore,
    after: secondAfter,
    beforeAlt: "Client before soft-glam makeup, with a natural complexion and minimal eye makeup",
    afterAlt:
      "Client after soft-glam makeup, with defined eyes, luminous skin, and gold earrings",
  },
  {
    eyebrow: "A fresh perspective",
    title: "Natural radiance, refined.",
    before: thirdBefore,
    after: thirdAfter,
    beforeAlt: "Client before makeup with natural skin and dark hair pulled back",
    afterAlt: "Client after soft-glam makeup with defined eyes, rosy cheeks, and soft pink lips",
  },
  {
    eyebrow: "A touch of definition",
    title: "Radiant confidence, revealed.",
    before: fourthBefore,
    after: fourthAfter,
    beforeAlt: "Red-haired client before makeup, wearing a black top and gold necklace",
    afterAlt: "Red-haired client after soft-glam makeup with defined eyes and a natural rose lip",
  },
  {
    eyebrow: "A polished finish",
    title: "Soft glam, made personal.",
    before: fifthBefore,
    after: fifthAfter,
    beforeAlt: "Client before makeup in a white sweater at a beauty counter",
    afterAlt:
      "Client after soft-glam makeup with defined eyes and a softly polished complexion",
  },
  {
    eyebrow: "A bolder expression",
    title: "Glamour, with confidence.",
    before: sixthBefore,
    after: sixthAfter,
    beforeAlt: "Client before makeup with short natural curls and a burgundy top",
    afterAlt: "Client after soft-glam makeup with smoky defined eyes and berry lips",
  },
  {
    eyebrow: "Luminous simplicity",
    title: "A soft glow, all your own.",
    before: seventhBefore,
    after: seventhAfter,
    beforeAlt: "Blonde client before makeup, wearing a white top and delicate necklace",
    afterAlt: "Blonde client after soft-glam makeup with warm defined eyes and rosy lips",
  },
  {
    eyebrow: "Everyday to exceptional",
    title: "Modern glam, naturally you.",
    before: eighthBefore,
    after: eighthAfter,
    beforeAlt: "Brunette client before makeup in a white shirt at a beauty studio",
    afterAlt: "Brunette client after modern soft-glam makeup with defined eyes and a peach lip",
  },
  {
    eyebrow: "A statement in color",
    title: "Classic glamour, reimagined.",
    before: ninthBefore,
    after: ninthAfter,
    beforeAlt: "Brunette client before makeup in a patterned jacket at a beauty counter",
    afterAlt: "Brunette client after glamorous makeup with smoky eyes and a vivid red lip",
  },
] as const;

export function Transformation() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTransformation = TRANSFORMATIONS[activeIndex];
  const previousTransformation = () =>
    setActiveIndex((index) => (index - 1 + TRANSFORMATIONS.length) % TRANSFORMATIONS.length);
  const nextTransformation = () =>
    setActiveIndex((index) => (index + 1) % TRANSFORMATIONS.length);

  return (
    <section
      id="transformation"
      className="bg-espresso px-6 pb-24 pt-36 sm:px-10 md:pb-36 md:pt-44"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14">
          <Reveal className="flex flex-col items-start justify-center">
            <h1
              id="transformation-promo-title"
              className="font-display text-5xl uppercase leading-[0.9] tracking-[-0.035em] text-ivory sm:text-6xl lg:text-5xl xl:text-6xl"
            >
              THE ART OF <em className="text-gold-soft">TRANSFORMATION.</em>
            </h1>
            <p className="mt-6 max-w-md text-sm leading-7 text-ivory/65 sm:text-base sm:leading-8">
              Every face has a story. Discover the artistry that transforms a look into an
              unforgettable statement.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex min-h-12 items-center gap-2 whitespace-nowrap border border-gold bg-gold-gradient px-4 text-[0.58rem] font-medium uppercase tracking-[0.14em] text-onyx transition-colors hover:border-ivory hover:bg-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:mt-10 sm:px-5 sm:text-[0.62rem] sm:tracking-[0.18em]"
            >
              BOOK YOUR TRANSFORMATION <span aria-hidden="true">→</span>
            </Link>
          </Reveal>

          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Makeup transformations"
            className="min-w-0"
          >
            <Reveal className="mb-6">
              <p className="mb-3 text-[0.58rem] uppercase tracking-[0.28em] text-gold">
                {activeTransformation.eyebrow}
              </p>
              <h2 className="font-display text-3xl leading-tight tracking-[-0.025em] text-ivory sm:text-4xl">
                {activeTransformation.title}
              </h2>
            </Reveal>

            <div
              role="group"
              aria-roledescription="slide"
              aria-label={`${activeIndex + 1} of ${TRANSFORMATIONS.length}`}
              className="mx-auto w-full max-w-[20rem] sm:max-w-[24rem] md:max-w-[26rem] lg:max-w-[32rem]"
            >
              <BeforeAfterSlider
                key={activeIndex}
                beforeImage={activeTransformation.before}
                afterImage={activeTransformation.after}
                beforeAlt={activeTransformation.beforeAlt}
                afterAlt={activeTransformation.afterAlt}
              />
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={previousTransformation}
                aria-label="Previous transformation"
                className="inline-flex min-h-11 items-center gap-2 text-[0.58rem] uppercase tracking-[0.18em] text-ivory/65 transition-colors hover:text-gold-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <ChevronLeft aria-hidden="true" size={18} strokeWidth={1.5} />
                Previous
              </button>
              <p
                aria-live="polite"
                aria-atomic="true"
                className="text-[0.62rem] uppercase tracking-[0.18em] text-ivory/55"
              >
                <span className="text-gold-soft">{String(activeIndex + 1).padStart(2, "0")}</span>
                <span aria-hidden="true"> / </span>
                {String(TRANSFORMATIONS.length).padStart(2, "0")}
              </p>
              <button
                type="button"
                onClick={nextTransformation}
                aria-label="Next transformation"
                className="inline-flex min-h-11 items-center gap-2 text-[0.58rem] uppercase tracking-[0.18em] text-ivory/65 transition-colors hover:text-gold-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                Next
                <ChevronRight aria-hidden="true" size={18} strokeWidth={1.5} />
              </button>
            </div>

            <nav aria-label="Choose a transformation" className="mt-4 flex flex-wrap justify-center gap-2">
              {TRANSFORMATIONS.map((transformation, index) => (
                <button
                  key={transformation.title}
                  type="button"
                  aria-label={`Show transformation ${index + 1}: ${transformation.title}`}
                  aria-pressed={activeIndex === index}
                  onClick={() => setActiveIndex(index)}
                  className={`inline-flex h-9 min-w-9 items-center justify-center border px-2 text-[0.56rem] tracking-[0.12em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                    activeIndex === index
                      ? "border-gold bg-gold text-onyx"
                      : "border-ivory/20 text-ivory/55 hover:border-gold/60 hover:text-gold-soft"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </button>
              ))}
            </nav>
          </div>
        </div>

        <Reveal className="mx-auto mt-12 flex max-w-3xl flex-col gap-5 border-t border-ivory/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-lg text-xs leading-6 text-ivory/55 sm:text-sm">
            Every look is tailored to the person in the chair, their features, and the moment they
            are getting ready for.
          </p>
          <Link
            to="/contact"
            className="inline-flex min-h-12 shrink-0 items-center justify-between gap-5 border border-gold px-5 text-[0.62rem] uppercase tracking-[0.2em] text-gold-soft transition-colors hover:bg-gold hover:text-onyx"
          >
            Plan your look
            <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.5} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
