import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Instagram } from "lucide-react";
import { NAV, STUDIO } from "./data";

export function SiteFooter({ showStudioDetails = true }: { showStudioDetails?: boolean }) {
  const instagramUrl = `https://www.instagram.com/${STUDIO.instagram.replace(/^@/, "")}/`;

  return (
    <footer className="dark-surface border-t border-gold/20 bg-onyx px-6 py-12 sm:px-10 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div
          className={`grid gap-10 md:gap-12 ${
            showStudioDetails ? "md:grid-cols-[1.2fr_0.8fr_1fr]" : "md:grid-cols-[1.2fr_0.8fr]"
          }`}
        >
          <div>
            <Link to="/" className="inline-flex flex-col leading-none">
              <span className="font-display text-4xl tracking-[0.28em] text-foil">LUMIVEX</span>
              <span className="mt-2 text-[0.84rem] uppercase tracking-[0.3em] text-ivory/55">
                Makeup Artistry
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-[1.1875rem] leading-7 text-ivory/50">
              Personal, modern makeup artistry in Beverly Hills and wherever your occasion takes
              you.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="mb-4 text-sm uppercase tracking-[0.22em] text-gold">Explore</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {NAV.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.path}
                    className="text-[1.0625rem] text-ivory/55 transition-colors hover:text-gold-soft"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {showStudioDetails && (
            <div>
              <p className="mb-4 text-sm uppercase tracking-[0.22em] text-gold">
                The studio
              </p>
              <p className="text-[1.1875rem] leading-7 text-ivory/65">
                {STUDIO.street}
                <br />
                {STUDIO.city}
              </p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[1.0625rem]">
                <a
                  href={STUDIO.phoneHref}
                  className="text-ivory/55 transition-colors hover:text-gold-soft"
                >
                  {STUDIO.phone}
                </a>
                <a
                  href={`mailto:${STUDIO.email}`}
                  className="text-ivory/55 transition-colors hover:text-gold-soft"
                >
                  {STUDIO.email}
                </a>
              </div>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-3 border-b border-gold/60 pb-2 text-[0.9rem] uppercase tracking-[0.2em] text-gold-soft transition-colors hover:border-ivory hover:text-ivory"
              >
                Begin an enquiry
                <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.5} />
              </Link>
            </div>
          )}
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-ivory/10 pt-5 text-sm uppercase tracking-[0.14em] text-ivory/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {STUDIO.name} · All rights reserved.
          </p>
          {showStudioDetails && (
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-gold-soft"
            >
              <Instagram aria-hidden="true" size={13} />
              {STUDIO.instagram}
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
