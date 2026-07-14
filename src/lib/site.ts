export const site = {
  name: "A&F Rentals",
  shortName: "A&F Rentals",
  phone: "(430) 235-8371",
  phoneHref: "tel:+14302358371",
  email: "afrentalstx@gmail.com",
  address: "Texarkana, TX",
  mapsHref: "https://maps.google.com/?q=Texarkana,+TX",
  hours: "Call or text anytime to book",
  tagline: "Fun. Safe. Unforgettable.",
  serving: "Bounce houses, tables, chairs & event rentals across Texarkana",
  city: "Texarkana",
  region: "East Texas",
  license: "",

  // ── Logo ──────────────────────────────────────────────────────────────
  logo: {
    mode: "wordmark" as "image" | "wordmark",
    tagline: "Tables · Chairs · & More",
  },

  // ── Header strip ─────────────────────────────────────────────────────
  headerTag: "Texarkana's bounce house & event rental company",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "A&F Rentals makes birthdays, parties and special events across Texarkana unforgettable — bounce houses, water slides, tables, chairs and buffet chafing sets. Clean, safe and on time.",
  footerVisitLine: "Call or text anytime to book your event",
  footerAreaSuffix: "and surrounding East Texas communities.",

  // ── CTA band ──────────────────────────────────────────────────────────
  ctaHeading: "Planning an event?",
  ctaHeadingAccent: "Book today and make it amazing.",
  ctaSub:
    "Bounce houses, water slides, tables, chairs and chafing sets — call or text to check availability and lock in your date.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "flame" as "droplets" | "paintroller" | "wrench" | "flame",
    greeting: "Hey there! 👋 Welcome to A&F Rentals. What can we help you with?",
    quick: [
      { key: "bounce", label: "🏰 Bounce house rentals" },
      { key: "tables", label: "🪑 Tables & chairs" },
      { key: "chafing", label: "🍽️ Chafing dish sets" },
      { key: "visit", label: "📍 Service area & delivery" },
      { key: "human", label: "💬 Talk to a person" },
    ],
    topicMap: {
      bounce: "Bounce house rentals",
      tables: "Tables & chairs",
      chafing: "Chafing dish sets",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Got it. Briefly, what's the event and what date are you looking at?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "A&F Rentals | Bounce House, Table & Chair Rentals in Texarkana, TX",
      description:
        "A&F Rentals makes your event unforgettable — bounce houses, water slides, tables, chairs and chafing dish sets for birthdays, parties and special events in Texarkana, TX. Call (430) 235-8371.",
      keywords: [
        "bounce house rental Texarkana TX",
        "party rental Texarkana",
        "table and chair rental Texarkana TX",
        "water slide rental Texarkana",
        "event rentals Texarkana TX",
        "chafing dish rental Texarkana",
        "birthday party rental Texarkana",
        "wedding rentals Texarkana TX",
      ],
    },
    services: {
      title: "Services | A&F Rentals — Texarkana, TX",
      description:
        "Bounce houses, water slides, tables, chairs and chafing dish sets for rent in Texarkana, TX. Call or text (430) 235-8371 to book your event.",
    },
    about: {
      title: "About | A&F Rentals — Texarkana, TX",
      description:
        "A&F Rentals is Texarkana's event rental company — clean, safe and on-time bounce houses, tables, chairs and more for birthdays, parties and special events.",
    },
    contact: {
      title: "Contact | A&F Rentals — Texarkana, TX",
      description:
        "Call or text (430) 235-8371 to check availability and book bounce houses, tables, chairs and chafing dish rentals in Texarkana, TX.",
    },
    gallery: {
      title: "Gallery | A&F Rentals — Texarkana, TX",
      description:
        "A look at the bounce houses, water slides, tables and event setups A&F Rentals brings to parties across Texarkana, TX.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "#", icon: "facebook" }, // placeholder — confirm real page
  { label: "Google", href: "https://maps.google.com/?q=Texarkana,+TX", icon: "google" },
  { label: "Instagram", href: "#", icon: "youtube" }, // placeholder — confirm real page
];

// Contact form service dropdown
export const contactServices = [
  "Bounce House (Princess Castle)",
  "Bounce House (Jungle House)",
  "Water Slide",
  "Table & Chair Rental",
  "Chafing Dish Sets",
  "Something Else",
];
export const contactFormButtonLabel = "Check Availability";

// Icon strip directly under the hero
export const serviceStrip = [
  { label: "Bounce Houses", icon: "flame" },
  { label: "Water Slides", icon: "droplets" },
  { label: "Tables & Chairs", icon: "wrench" },
  { label: "Chafing Dish Sets", icon: "gauge" },
];

// "Tired of…" pain points
export const painPoints = [
  "Rental companies who never confirm your date",
  "Showing up to find the bounce house is dirty",
  "Delivery that's late on the day of the party",
  "Not enough tables or chairs for your guest count",
  "Hidden fees added at the last minute",
  "Buffet food going cold with no chafing dishes",
];

// 2×2 value grid
export const valueProps = [
  {
    icon: "wrench",
    title: "Clean, Safe & Sanitized",
    desc: "Every bounce house and water slide is cleaned and sanitized before it shows up at your event.",
  },
  {
    icon: "handshake",
    title: "Reliable, On-Time Service",
    desc: "We show up when we say we will — set up, tested, and ready before your guests arrive.",
  },
  {
    icon: "store",
    title: "Tables, Chairs & More",
    desc: "Bounce houses plus the tables, chairs and chafing sets to round out the whole event.",
  },
  {
    icon: "warehouse",
    title: "Great for Any Occasion",
    desc: "Birthdays, weddings, banquets and backyard parties — fun for all ages, every time.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "Clean, sanitized bounce houses and slides",
  "On-time delivery and setup",
  "Tables and chairs in the count you need",
  "Chafing dish sets that keep food hot",
  "Delivery available for a fee",
];

// Trust strip
export const trustBadges = [
  "Clean & Sanitized",
  "On-Time Delivery",
  "Reliable Service",
  "Great for All Ages",
  "Daily Rentals",
  "Delivery Available",
];

// What We Do (image cards)
export const services = [
  {
    title: "Bounce House Rentals",
    desc: "Princess Castle and Jungle House inflatables — fun, safe and a hit at any birthday party.",
    img: "/images/bounce-house-kid.jpg",
  },
  {
    title: "Water Slide Rentals",
    desc: "A 23-foot inflatable water slide that keeps kids cool and entertained all afternoon.",
    img: "/images/bounce-house-kid.jpg",
  },
  {
    title: "Table & Chair Rentals",
    desc: "6ft tables and folding chairs in the count you need, with delivery available for a fee.",
    img: "/images/outdoor-cocktail-tables.jpg",
  },
  {
    title: "Wedding & Banquet Setup",
    desc: "Tables and chairs set up clean and on time for weddings, banquets and formal events.",
    img: "/images/wedding-table-setting.jpg",
  },
  {
    title: "Chafing Dish Rentals",
    desc: "5 qt and 9 qt chafing dish sets that keep your buffet hot — complete with fuel and serving tongs.",
    img: "/images/chafing-dishes-buffet.jpg",
  },
  {
    title: "Chair Rentals Only",
    desc: "Just need chairs? 25 or 50-count chair-only packages available for any size gathering.",
    img: "/images/outdoor-cocktail-tables.jpg",
  },
];

export const reasons = [
  {
    title: "Clean, Safe & Sanitized",
    desc: "Every inflatable is cleaned and inspected before it reaches your event.",
  },
  {
    title: "On-Time, Every Time",
    desc: "We show up when we say we will and get everything set up before guests arrive.",
  },
  {
    title: "Real Package Pricing",
    desc: "Clear, upfront pricing on every package — no surprise fees at drop-off.",
  },
  {
    title: "Great for All Ages",
    desc: "Birthdays, weddings, banquets and backyard parties — fun for the whole family.",
  },
];

export const steps = [
  {
    title: "Call or Text",
    desc: "Tell us your event date and what you need — a bounce house, tables, chairs or all of it.",
  },
  {
    title: "Check Availability",
    desc: "We confirm your date and walk you through package options and pricing.",
  },
  {
    title: "Book Your Date",
    desc: "Lock in your rental with a simple booking — clear pricing, no surprises.",
  },
  {
    title: "Delivery & Setup",
    desc: "We deliver, set up and test everything before your guests arrive.",
  },
  {
    title: "Enjoy Your Event",
    desc: "Fun, safe and unforgettable — we pick up when the party's over.",
  },
];

// placeholders — swap for real reviews before launch
export const testimonials = [
  {
    name: "Texarkana Parent",
    area: "Texarkana, TX",
    text: "Booked the Princess Castle for my daughter's birthday and it was spotless and set up right on time. Kids had a blast all afternoon.",
  },
  {
    name: "Local Event Planner",
    area: "Texarkana, TX",
    text: "Used A&F for tables, chairs and chafing dishes for a banquet and everything showed up clean and on schedule. Made my job easy.",
  },
  {
    name: "New Boston Parent",
    area: "New Boston, TX",
    text: "The water slide was a huge hit at our backyard party. Easy to book, fair pricing, and they picked everything up the next morning.",
  },
];

export const areas = [
  "Texarkana",
  "New Boston",
  "Nash",
  "Wake Village",
  "Hooks",
  "Redwater",
  "Ashdown",
  "Atlanta",
];

export const faqs = [
  {
    q: "How far in advance should I book?",
    a: "The sooner the better, especially for weekends — call or text (430) 235-8371 to check availability for your date.",
  },
  {
    q: "Are the bounce houses and slides cleaned between rentals?",
    a: "Yes — every bounce house and water slide is cleaned and sanitized before it comes to your event.",
  },
  {
    q: "Do you deliver and set up?",
    a: "Yes, delivery is available for a fee. We set up and test everything before your guests arrive.",
  },
  {
    q: "How many tables and chairs come in a package?",
    a: "Packages range from 2 (6ft) tables with 12 chairs up to 5 (6ft) tables with 30 chairs — see our services page for full package pricing, or ask when you call.",
  },
  {
    q: "What's included with a chafing dish rental?",
    a: "Each chafing set includes the chafing pan, water pan and food pan, fuel, and serving tongs — available in 5 qt and 9 qt sizes.",
  },
  {
    q: "Can I rent chairs only, without tables?",
    a: "Yes — chair-only packages are available in 25 or 50-chair counts.",
  },
  {
    q: "What areas do you serve?",
    a: "Texarkana and the surrounding East Texas communities — New Boston, Nash, Wake Village and more. Call to confirm your area.",
  },
  {
    q: "What if I need to cancel or reschedule?",
    a: "Call or text us as soon as you know — we'll do our best to work with your new date.",
  },
];

export const gallery = [
  { img: "/images/bounce-house-kid.jpg", title: "Bounce house fun" },
  { img: "/images/outdoor-cocktail-tables.jpg", title: "Table setup for an outdoor event" },
  { img: "/images/wedding-table-setting.jpg", title: "Wedding & banquet table setup" },
  { img: "/images/chafing-dishes-buffet.jpg", title: "Chafing dish sets for buffets" },
];
