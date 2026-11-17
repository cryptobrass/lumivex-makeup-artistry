import { useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowUpRight, Clock, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "./Reveal";
import { STUDIO } from "./data";
import { BeforeAfter } from "./BeforeAfter";
import { StudioDetails } from "./StudioDetails";

const SERVICES = [
  "Bridal Makeup",
  "Soft Glam",
  "Full Glam",
  "Natural Makeup",
  "Editorial Makeup",
  "Special Occasion Makeup",
  "Photoshoot Makeup",
  "Ageless Beauty",
  "Airbrush Finish",
  "Private Lessons",
];

const field =
  "min-h-12 w-full border-b border-ivory/20 bg-transparent px-1 py-3 text-[1.0625rem] text-ivory placeholder:text-ivory/35 outline-none transition focus:border-gold focus:ring-0";
const compactField =
  "min-h-10 w-full border-b border-ivory/20 bg-transparent px-1 py-1 text-xs text-ivory placeholder:text-ivory/35 outline-none transition focus:border-gold focus:ring-0";

export function Contact({ homeLayout = false }: { homeLayout?: boolean }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    service: "Bridal Makeup",
    message: "",
  });

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = `Booking inquiry — ${form.service}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || "Not provided"}\nPreferred date: ${form.date || "Not provided"}\nService: ${form.service}\n\n${form.message}`;
    window.location.href = `mailto:${STUDIO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const set =
    (key: keyof typeof form) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((current) => ({ ...current, [key]: event.target.value }));

  const instagramUrl = `https://www.instagram.com/${STUDIO.instagram.replace(/^@/, "")}/`;
  const formLabelClass = `grid gap-2 ${
    homeLayout ? "text-[0.56rem]" : "text-[0.78rem]"
  } uppercase tracking-[0.18em] text-ivory/55`;
  const submitTextClass = homeLayout ? "text-[0.62rem]" : "text-[0.82rem]";

  return (
    <>
      <section
        id="contact"
        className={`bg-espresso px-6 sm:px-10 ${
          homeLayout ? "pb-12 pt-0 md:pb-16" : "pb-24 pt-12 md:pb-36 md:pt-20"
        }`}
      >
        <div
          className={`mx-auto max-w-7xl ${homeLayout ? "grid items-start gap-8 md:grid-cols-2 lg:gap-12" : ""}`}
        >
          {homeLayout && <BeforeAfter />}
          <div
            className={`min-w-0 ${homeLayout ? "border border-gold/25 bg-onyx/30 p-4 sm:p-5" : ""}`}
          >
            <Reveal
              className={`grid border-b border-ivory/15 ${
                homeLayout
                  ? "mb-4 gap-3 pb-4"
                  : "mb-12 gap-6 pb-8 md:mb-14 md:grid-cols-[1fr_auto] md:items-end md:pb-10"
              }`}
            >
              <div>
                <p
                  className={`mb-4 uppercase tracking-[0.32em] text-gold ${
                    homeLayout ? "text-[0.62rem]" : "text-[0.82rem]"
                  }`}
                >
                  The beginning of something
                </p>
                <h2
                  className={`max-w-3xl font-display leading-[0.95] tracking-[-0.035em] text-ivory ${
                    homeLayout
                      ? "text-3xl lg:text-4xl xl:text-5xl"
                      : "text-[3.1875rem] sm:text-[3.9375rem] lg:text-[4.6875rem]"
                  }`}
                >
                  Tell us what you’re <em className="text-rose">getting ready for.</em>
                </h2>
              </div>
              <p
                className={`max-w-sm text-ivory/60 ${
                  homeLayout ? "text-xs leading-5" : "text-[1.0625rem] leading-8 md:pb-1"
                }`}
              >
                Share a few details and we’ll be in touch. For a quick conversation, call or text
                the studio.
              </p>
            </Reveal>

            <div
              className={`grid ${
                homeLayout ? "gap-4" : "gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24"
              }`}
            >
              {!homeLayout && (
                <Reveal>
                  <div>
                    <p className="mb-7 text-[0.78rem] uppercase tracking-[0.26em] text-gold-soft">
                      Visit or say hello
                    </p>
                    <address className="not-italic">
                      <div className="flex gap-3">
                        <MapPin
                          aria-hidden="true"
                          size={18}
                          strokeWidth={1.4}
                          className="mt-1 shrink-0 text-gold"
                        />
                        <p className="text-[1.1875rem] leading-8 text-ivory/80">
                          {STUDIO.street}
                          <br />
                          {STUDIO.city}
                        </p>
                      </div>
                      <a
                        href={STUDIO.phoneHref}
                        className="mt-5 flex items-center gap-3 text-[0.9375rem] text-ivory/80 transition-colors hover:text-gold-soft"
                      >
                        <Phone
                          aria-hidden="true"
                          size={16}
                          strokeWidth={1.4}
                          className="text-gold"
                        />
                        {STUDIO.phone}
                      </a>
                      <a
                        href={`mailto:${STUDIO.email}`}
                        className="mt-5 flex items-center gap-3 text-[0.9375rem] text-ivory/80 transition-colors hover:text-gold-soft"
                      >
                        <Mail
                          aria-hidden="true"
                          size={16}
                          strokeWidth={1.4}
                          className="text-gold"
                        />
                        {STUDIO.email}
                      </a>
                      <a
                        href={instagramUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-5 flex items-center gap-3 text-[0.9375rem] text-ivory/80 transition-colors hover:text-gold-soft"
                      >
                        <Instagram
                          aria-hidden="true"
                          size={16}
                          strokeWidth={1.4}
                          className="text-gold"
                        />
                        {STUDIO.instagram}
                        <ArrowUpRight aria-hidden="true" size={13} className="text-ivory/45" />
                      </a>
                    </address>
                  </div>
                  <div className="mt-10 border-t border-ivory/15 pt-5">
                    <p className="flex items-center gap-3 text-[0.78rem] uppercase tracking-[0.22em] text-gold">
                      <Clock aria-hidden="true" size={15} strokeWidth={1.4} />
                      Studio hours
                    </p>
                    <ul className="mt-4 space-y-3">
                      {STUDIO.hours.map((hours) => (
                        <li
                          key={hours.days}
                          className="flex justify-between gap-5 text-[0.9375rem]"
                        >
                          <span className="text-ivory/75">{hours.days}</span>
                          <span className="text-right text-ivory/50">{hours.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )}

              <Reveal delay={homeLayout ? 0 : 120}>
                <form
                  onSubmit={onSubmit}
                  className={`border-y border-gold/25 ${
                    homeLayout ? "py-3 sm:py-4" : "py-6 sm:py-8"
                  }`}
                >
                  <div
                    className={`grid ${
                      homeLayout ? "gap-x-4 gap-y-2" : "gap-x-8 gap-y-7"
                    } ${homeLayout ? "lg:grid-cols-2" : "sm:grid-cols-2"}`}
                  >
                    <label className={formLabelClass}>
                      Full name
                      <input
                        id="contact-name"
                        required
                        autoComplete="name"
                        placeholder="Your name"
                        className={homeLayout ? compactField : field}
                        value={form.name}
                        onChange={set("name")}
                      />
                    </label>
                    <label className={formLabelClass}>
                      Email address
                      <input
                        id="contact-email"
                        required
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        className={homeLayout ? compactField : field}
                        value={form.email}
                        onChange={set("email")}
                      />
                    </label>
                    <label className={formLabelClass}>
                      Phone number{" "}
                      <span className="normal-case tracking-normal text-ivory/35">optional</span>
                      <input
                        id="contact-phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="(310) 555-0123"
                        className={homeLayout ? compactField : field}
                        value={form.phone}
                        onChange={set("phone")}
                      />
                    </label>
                    <label className={formLabelClass}>
                      Makeup service
                      <select
                        id="contact-service"
                        required
                        className={homeLayout ? compactField : field}
                        value={form.service}
                        onChange={set("service")}
                      >
                        {SERVICES.map((service) => (
                          <option key={service} className="bg-card">
                            {service}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label
                      className={`${formLabelClass} ${homeLayout ? "lg:col-span-2" : "sm:col-span-2"}`}
                    >
                      Preferred booking date{" "}
                      <span className="normal-case tracking-normal text-ivory/35">optional</span>
                      <input
                        id="contact-date"
                        type="date"
                        className={homeLayout ? compactField : field}
                        value={form.date}
                        onChange={set("date")}
                      />
                    </label>
                    <label
                      className={`${formLabelClass} ${homeLayout ? "lg:col-span-2" : "sm:col-span-2"}`}
                    >
                      A little more about your plans
                      <textarea
                        id="contact-message"
                        rows={homeLayout ? 2 : 4}
                        placeholder="Event, venue, date or the look you have in mind…"
                        className={`${homeLayout ? compactField : field} resize-y`}
                        value={form.message}
                        onChange={set("message")}
                      />
                    </label>
                  </div>
                  <p
                    className={`text-ivory/45 ${
                      homeLayout
                        ? "mt-2 text-[0.62rem] leading-4"
                        : "mt-5 text-[0.9375rem] leading-7"
                    }`}
                  >
                    Your email app will open with these details ready to send. A booking is not
                    confirmed until the studio replies.
                  </p>
                  <button
                    type="submit"
                    className={`inline-flex w-full items-center justify-between border border-gold bg-gold-gradient px-5 ${submitTextClass} font-medium uppercase tracking-[0.2em] text-onyx transition-colors hover:border-ivory hover:bg-ivory sm:w-auto sm:min-w-64 ${
                      homeLayout ? "mt-3 min-h-10" : "mt-6 min-h-12"
                    }`}
                  >
                    Prepare inquiry email
                    <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.5} />
                  </button>
                </form>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
      {homeLayout && <StudioDetails />}
    </>
  );
}
