import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import before from "@/assets/main project/y/000.jpg";
import after from "@/assets/main project/y/001.jpg";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { Reveal } from "./Reveal";

export function BeforeAfter() {
  return (
    <article
      aria-labelledby="transformation-title"
      className="border border-gold/25 bg-onyx/30 p-4 sm:p-5"
    >
      <p className="mb-3 text-[0.62rem] uppercase tracking-[0.32em] text-gold">
        A moment, transformed
      </p>
      <h2
        id="transformation-title"
        className="font-display text-3xl leading-[0.95] tracking-[-0.035em] text-ivory sm:text-4xl"
      >
        Beauty, <em className="text-rose">revealed.</em>
      </h2>
      <p className="mt-3 max-w-md text-xs leading-5 text-ivory/60 sm:text-sm sm:leading-6">
        A soft, luminous finish brings out her natural features while keeping her unmistakably
        herself.
      </p>

      <Reveal className="mt-5 sm:mt-6">
        <BeforeAfterSlider
          beforeImage={before}
          afterImage={after}
          beforeAlt="Client before her makeup transformation"
          afterAlt="Client after her luminous soft-glam makeup transformation"
        />
      </Reveal>
      <Link
        to="/transformation"
        className="mt-4 inline-flex items-center gap-2 text-[0.58rem] uppercase tracking-[0.2em] text-gold-soft transition-colors hover:text-ivory"
      >
        View more transformation
        <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.5} />
      </Link>
    </article>
  );
}
