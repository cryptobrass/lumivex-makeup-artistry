import { Reveal } from "./Reveal";

export function SectionHeading({
  script,
  title,
  intro,
}: {
  script: string;
  title: string;
  intro?: string;
}) {
  return (
    <Reveal className="mx-auto mb-14 max-w-2xl text-center md:mb-20">
      <p className="font-script text-4xl text-rose md:text-5xl">{script}</p>
      <h2 className="mt-1 text-4xl uppercase tracking-[0.12em] text-ivory md:text-6xl">{title}</h2>
      <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
      {intro && <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">{intro}</p>}
    </Reveal>
  );
}
