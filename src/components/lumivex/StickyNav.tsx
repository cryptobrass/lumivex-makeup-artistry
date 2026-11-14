import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { NAV } from "./data";

/** Compact menu that slides in once the visitor scrolls past the homepage image. */
export function StickyNav() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md transition-transform duration-500",
        show ? "translate-y-0" : "-translate-y-full",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <a href="#home" className="shrink-0 font-display text-xl tracking-[0.35em] text-foil">
          LUMIVEX
        </a>
        <ul className="ml-auto flex gap-1.5 overflow-x-auto [scrollbar-width:none]">
          {NAV.map((item) => (
            <li key={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                className={`pill-shade ${item.shade} inline-flex rounded-full px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.16em] md:text-xs`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
