import {
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  X,
  Youtube,
} from "lucide-react";
import { STUDIO } from "./data";

const instagramUrl = `https://www.instagram.com/${STUDIO.instagram.replace(/^@/, "")}/`;
const whatsappUrl = "https://wa.me/12025550143";

const socialLinks = [
  { label: "Visit X", href: "https://x.com/", icon: <X aria-hidden="true" size={20} /> },
  {
    label: `Visit ${STUDIO.instagram} on Instagram`,
    href: instagramUrl,
    icon: <Instagram aria-hidden="true" size={20} />,
  },
  {
    label: "Visit YouTube",
    href: "https://www.youtube.com/",
    icon: <Youtube aria-hidden="true" size={20} />,
  },
  {
    label: "WhatsApp (fictional placeholder number)",
    href: whatsappUrl,
    icon: (
      <span className="relative inline-flex">
        <MessageCircle aria-hidden="true" size={20} />
        <Phone
          aria-hidden="true"
          size={9}
          strokeWidth={2.5}
          className="absolute left-[5.5px] top-[5.5px]"
        />
      </span>
    ),
  },
  {
    label: "Visit Facebook",
    href: "https://www.facebook.com/",
    icon: <Facebook aria-hidden="true" size={20} />,
  },
];

export function StudioDetails() {
  return (
    <section
      aria-labelledby="studio-details-title"
      className="bg-espresso px-6 pb-12 sm:px-10 md:pb-16"
    >
      <div className="mx-auto max-w-7xl border-y border-gold/20 py-8 md:py-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-16">
          <div>
            <p className="mb-3 text-[0.58rem] uppercase tracking-[0.28em] text-gold">
              Visit or say hello
            </p>
            <h2
              id="studio-details-title"
              className="font-display text-3xl leading-none tracking-[-0.03em] text-ivory sm:text-4xl"
            >
              The studio, <em className="text-rose">at your service.</em>
            </h2>
            <div className="mt-6 grid gap-5 text-xs text-ivory/70 sm:grid-cols-2 lg:grid-cols-3">
              <address className="flex items-start gap-3 not-italic">
                <MapPin aria-hidden="true" size={17} className="mt-0.5 shrink-0 text-gold" />
                <span>
                  {STUDIO.street}
                  <br />
                  {STUDIO.city}
                </span>
              </address>
              <a
                href={STUDIO.phoneHref}
                className="flex items-center gap-3 transition-colors hover:text-gold-soft"
              >
                <Phone aria-hidden="true" size={16} className="shrink-0 text-gold" />
                {STUDIO.phone}
              </a>
              <a
                href={`mailto:${STUDIO.email}`}
                className="flex items-center gap-3 transition-colors hover:text-gold-soft"
              >
                <Mail aria-hidden="true" size={16} className="shrink-0 text-gold" />
                {STUDIO.email}
              </a>
            </div>
          </div>

          <div className="border-t border-gold/20 pt-7 lg:min-w-[26rem] lg:border-l lg:border-t-0 lg:pt-0 lg:pl-10">
            <p className="flex items-center gap-3 text-base uppercase tracking-[0.2em] text-gold">
              <Clock aria-hidden="true" size={19} />
              Studio hours
            </p>
            <ul className="mt-5 space-y-4">
              {STUDIO.hours.map((hours) => (
                <li
                  key={hours.days}
                  className="grid gap-1 border-b border-ivory/10 pb-3 text-lg leading-6 last:border-0 last:pb-0 sm:flex sm:items-baseline sm:justify-between sm:gap-6 sm:pb-0"
                >
                  <span className="text-ivory/85">{hours.days}</span>
                  <span className="text-gold-soft/75 sm:text-right">{hours.time}</span>
                </li>
              ))}
            </ul>
            <nav aria-label="Social media" className="mt-7 flex flex-wrap gap-2 sm:gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center border border-gold/40 text-gold transition-colors hover:border-ivory hover:text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:h-11 sm:w-11"
                >
                  {social.icon}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
