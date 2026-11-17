import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { NAV } from "./data";

type Theme = "dark" | "light";

export function StickyNav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("dark");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  useEffect(() => {
    let savedTheme: string | null;
    try {
      savedTheme = window.localStorage.getItem("lumivex-theme");
    } catch (error) {
      console.error("Could not read the saved Lumivex color mode.", error);
      return;
    }

    const initialTheme: Theme = savedTheme === "light" ? "light" : "dark";
    document.documentElement.dataset["theme"] = initialTheme;
    setTheme(initialTheme);
  }, []);

  useEffect(() => {
    const updateNavigation = () => setScrolled(window.scrollY > 24);
    let frame = 0;
    const onScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(() => {
          frame = 0;
          updateNavigation();
        });
      }
    };

    updateNavigation();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const closeMenuAndFocus = () => {
    closeMenu();
    menuButtonRef.current?.focus();
  };
  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset["theme"] = nextTheme;
    setTheme(nextTheme);
    try {
      window.localStorage.setItem("lumivex-theme", nextTheme);
    } catch (error) {
      console.error("Could not save the Lumivex color mode.", error);
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`dark-surface relative mx-auto max-w-[88rem] border transition-colors duration-500 ${
          scrolled
            ? "border-gold/20 bg-onyx/95 shadow-card backdrop-blur-xl"
            : "border-ivory/15 bg-onyx/55 backdrop-blur-lg"
        }`}
      >
        <div className="flex min-h-[4.25rem] items-center justify-between gap-1 px-2 sm:gap-4 sm:px-6">
          <Link to="/" onClick={closeMenu} className="group flex shrink-0 flex-col leading-none">
            <span className="font-display text-[1.5625rem] tracking-[0.22em] text-foil sm:text-3xl sm:tracking-[0.3em]">
              LUMIVEX
            </span>
            <span className="mt-1 text-[0.8rem] uppercase tracking-[0.26em] text-ivory/55">
              Makeup Artistry
            </span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-5 2xl:gap-7">
              {NAV.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.path}
                    aria-current={location.pathname === item.path ? "page" : undefined}
                    className={`relative inline-flex min-h-12 items-center text-[0.61rem] uppercase tracking-[0.16em] transition-colors after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:bg-gold after:transition-transform ${
                      location.pathname === item.path
                        ? "text-gold-soft after:scale-x-100"
                        : "text-ivory/70 after:scale-x-0 hover:text-ivory hover:after:scale-x-100"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-0 sm:gap-3">
            <Link
              to="/contact"
              onClick={closeMenu}
              className="inline-flex min-h-11 shrink-0 items-center border border-gold/70 px-2 text-[0.56rem] uppercase tracking-[0.16em] text-gold-soft transition-colors hover:bg-gold hover:text-onyx sm:px-5 sm:text-[0.62rem] sm:tracking-[0.18em]"
            >
              <span className="sm:hidden">Book</span>
              <span className="hidden sm:inline">Book a session</span>
            </Link>
            <button
              type="button"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              aria-pressed={theme === "light"}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              onClick={toggleTheme}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-gold/40 text-gold-soft transition-colors hover:border-gold hover:bg-gold/10 hover:text-gold"
            >
              {theme === "dark" ? (
                <Sun aria-hidden="true" size={17} strokeWidth={1.5} />
              ) : (
                <Moon aria-hidden="true" size={17} strokeWidth={1.5} />
              )}
            </button>
            <button
              type="button"
              ref={menuButtonRef}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-ivory/20 text-ivory transition-colors hover:border-gold hover:text-gold lg:hidden"
            >
              {menuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          aria-hidden={!menuOpen}
          className={`grid overflow-hidden transition-[max-height,opacity] duration-300 ease-out lg:hidden ${
            menuOpen
              ? "max-h-[28rem] border-t border-gold/20 opacity-100"
              : "pointer-events-none max-h-0 border-transparent opacity-0"
          }`}
        >
          <div className="overflow-hidden px-5 py-3">
            <ul className="grid">
              {NAV.map((item, index) => (
                <li key={item.id} className="border-b border-ivory/10 last:border-b-0">
                  <Link
                    to={item.path}
                    aria-current={location.pathname === item.path ? "page" : undefined}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={closeMenuAndFocus}
                    className="flex min-h-12 items-center gap-4 text-[0.68rem] uppercase tracking-[0.2em] text-ivory/75 transition-colors hover:text-gold-soft"
                  >
                    <span className="w-5 font-display text-sm text-gold/70">0{index + 1}</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}
