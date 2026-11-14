export const NAV = [
  { id: "home", label: "Home", shade: "shade-rose" },
  { id: "about", label: "About", shade: "shade-coral" },
  { id: "services", label: "Makeup Services", shade: "shade-fuchsia" },
  { id: "portfolio", label: "Portfolio", shade: "shade-berry" },
  { id: "bridal", label: "Bridal", shade: "shade-ruby" },
  { id: "reviews", label: "Reviews", shade: "shade-mauve" },
  { id: "contact", label: "Contact", shade: "shade-plum" },
] as const;

export const STUDIO = {
  name: "LUMIVEX Makeup Artistry",
  artist: "Camille Hartley",
  street: "9454 Wilshire Blvd, Suite 210",
  city: "Beverly Hills, CA 90212",
  phone: "(310) 555-0187",
  phoneHref: "tel:+13105550187",
  email: "hello@lumivexartistry.com",
  instagram: "@lumivex.artistry",
  hours: [
    { days: "Tue – Fri", time: "10:00 AM – 7:00 PM" },
    { days: "Saturday", time: "7:00 AM – 6:00 PM" },
    { days: "Sun – Mon", time: "Weddings & by appointment" },
  ],
};
