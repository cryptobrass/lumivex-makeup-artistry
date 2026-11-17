export const NAV = [
  { id: "home", path: "/", label: "Home" },
  { id: "about", path: "/about", label: "About" },
  { id: "services", path: "/services", label: "Makeup Services" },
  { id: "portfolio", path: "/portfolio", label: "Portfolio" },
  { id: "transformation", path: "/transformation", label: "Transformation" },
  { id: "bridal", path: "/bridal", label: "Bridal" },
  { id: "reviews", path: "/reviews", label: "Reviews" },
  { id: "contact", path: "/contact", label: "Contact" },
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
