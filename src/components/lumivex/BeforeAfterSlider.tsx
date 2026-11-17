import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type BeforeAfterSliderProps = {
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
};

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeAlt,
  afterAlt,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const activePointer = useRef<number | null>(null);

  const updatePosition = (clientX: number) => {
    const bounds = containerRef.current?.getBoundingClientRect();
    if (!bounds || bounds.width === 0) return;

    setPosition(Math.min(100, Math.max(0, ((clientX - bounds.left) / bounds.width) * 100)));
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;

    activePointer.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
    updatePosition(event.clientX);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (activePointer.current === event.pointerId) updatePosition(event.clientX);
  };

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (activePointer.current === event.pointerId) activePointer.current = null;
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const adjustments: Record<string, number> = {
      ArrowLeft: -5,
      ArrowRight: 5,
    };

    if (event.key in adjustments) {
      event.preventDefault();
      setPosition((current) => Math.min(100, Math.max(0, current + adjustments[event.key])));
    } else if (event.key === "Home") {
      event.preventDefault();
      setPosition(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setPosition(100);
    }
  };

  return (
    <div
      ref={containerRef}
      role="group"
      aria-label="Before and after makeup comparison"
      className="relative isolate w-full touch-pan-y overflow-hidden border border-gold/35 bg-onyx shadow-card"
      style={{ aspectRatio: "681 / 762" }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
    >
      <img
        src={beforeImage}
        alt={beforeAlt}
        width={681}
        height={762}
        draggable={false}
        loading="lazy"
        className="absolute inset-0 h-full w-full select-none object-cover"
      />
      <img
        src={afterImage}
        alt={afterAlt}
        width={681}
        height={762}
        draggable={false}
        loading="lazy"
        className="absolute inset-0 h-full w-full select-none object-cover"
        style={{ clipPath: `inset(0 0 0 ${position}%)` }}
      />

      <span className="absolute left-3 top-3 z-10 border border-rose/50 bg-onyx/75 px-2.5 py-1 text-[0.55rem] uppercase tracking-[0.2em] text-ivory backdrop-blur-sm sm:left-4 sm:top-4">
        Before
      </span>
      <span className="absolute right-3 top-3 z-10 border border-gold/50 bg-onyx/75 px-2.5 py-1 text-[0.55rem] uppercase tracking-[0.2em] text-ivory backdrop-blur-sm sm:right-4 sm:top-4">
        After
      </span>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-10 w-px bg-gold shadow-[0_0_14px_rgba(214,180,119,0.8)]"
        style={{ left: `${position}%` }}
      />
      <button
        type="button"
        role="slider"
        aria-label="Before and after comparison"
        aria-orientation="horizontal"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(position)}% before image visible`}
        onKeyDown={handleKeyDown}
        className="absolute top-1/2 z-20 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 touch-none items-center justify-center rounded-full border border-gold bg-onyx/90 text-gold shadow-[0_0_20px_rgba(8,7,7,0.55)] transition-colors hover:bg-espresso focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:h-14 sm:w-14"
        style={{ left: `${position}%` }}
      >
        <ChevronLeft aria-hidden="true" size={18} strokeWidth={1.6} />
        <ChevronRight aria-hidden="true" size={18} strokeWidth={1.6} className="-ml-2" />
      </button>
    </div>
  );
}
