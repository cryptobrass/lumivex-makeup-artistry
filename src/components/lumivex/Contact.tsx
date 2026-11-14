import { useState, type FormEvent } from "react";
import { MapPin, Phone, Mail, Instagram, Clock } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { NAV, STUDIO } from "./data";

const field =
  "w-full [color-scheme:dark] rounded-2xl border border-input bg-background/60 px-5 py-3.5 text-ivory placeholder:text-muted-foreground/70 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", date: "", service: "Bridal", message: "" });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = `Booking inquiry — ${form.service}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\nEvent date: ${form.date}\nService: ${form.service}\n\n${form.message}`;
    window.location.href = `mailto:${STUDIO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });

  return (
    <section id="contact" className="px-6 pt-24 md:pt-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading script="Let’s create magic" title="Contact" intro="Tell us about your day — we reply within 24 hours." />

        <div className="grid gap-10 md:grid-cols-5">
          <Reveal className="space-y-6 md:col-span-2">
            {[
              { icon: MapPin, label: "Studio", value: `${STUDIO.street}\n${STUDIO.city}` },
              { icon: Phone, label: "Call or text", value: STUDIO.phone, href: STUDIO.phoneHref },
              { icon: Mail, label: "Email", value: STUDIO.email, href: `mailto:${STUDIO.email}` },
              { icon: Instagram, label: "Instagram", value: STUDIO.instagram },
            ].map((c) => (
              <div key={c.label} className="flex gap-4">
                <span className="pill-shade shade-rose inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full">
                  <c.icon className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-gold">{c.label}</p>
                  {c.href ? (
                    <a href={c.href} className="text-ivory hover:text-gold-soft">{c.value}</a>
                  ) : (
                    <p className="whitespace-pre-line text-ivory">{c.value}</p>
                  )}
                </div>
              </div>
            ))}
            <div className="rounded-3xl border border-border bg-card p-6">
              <p className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold">
                <Clock className="h-4 w-4" /> Studio hours
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                {STUDIO.hours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-4">
                    <span className="text-ivory">{h.days}</span>
                    <span className="text-right text-muted-foreground">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={150} className="md:col-span-3">
            <form onSubmit={onSubmit} className="space-y-4 rounded-[2rem] border border-border bg-card p-6 shadow-card md:p-10">
              <div className="grid gap-4 sm:grid-cols-2">
                <input required placeholder="Your name" className={field} value={form.name} onChange={set("name")} aria-label="Your name" />
                <input required type="email" placeholder="Email address" className={field} value={form.email} onChange={set("email")} aria-label="Email address" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <input type="date" className={field} value={form.date} onChange={set("date")} aria-label="Event date" />
                <select className={field} value={form.service} onChange={set("service")} aria-label="Service">
                  {["Bridal", "Soft Glam", "Evening Full Glam", "Ageless Beauty", "Editorial & Photoshoot", "Airbrush Finish", "Private Lesson"].map((s) => (
                    <option key={s} className="bg-card">{s}</option>
                  ))}
                </select>
              </div>
              <textarea rows={5} placeholder="Tell us about your event, venue and look you love…" className={field} value={form.message} onChange={set("message")} aria-label="Message" />
              <button type="submit" className="w-full rounded-full bg-gold-gradient px-8 py-4 text-sm font-medium uppercase tracking-[0.25em] text-onyx shadow-glow transition-transform hover:-translate-y-0.5">
                Send my inquiry
              </button>
            </form>
          </Reveal>
        </div>
      </div>

      <footer className="mt-24 border-t border-border py-12 text-center">
        <p className="font-display text-3xl tracking-[0.5em] text-foil">LUMIVEX</p>
        <p className="font-script text-2xl text-ivory">Makeup Artistry</p>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className="hover:text-gold">{n.label}</a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} {STUDIO.name} · {STUDIO.street}, {STUDIO.city}
        </p>
      </footer>
    </section>
  );
}
