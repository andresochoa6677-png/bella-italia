/**
 * Central site configuration.
 *
 * Single source of truth for business details used across SEO metadata,
 * navigation, structured data, and contact sections. Editing values here
 * propagates everywhere.
 */

export const siteConfig = {
  name: "Bella Italia",
  tagline: "Cucina Autentica dal 1987",
  /** Short marketing description used in metadata + hero subtitles. */
  description:
    "Bella Italia is an authentic Italian restaurant serving wood-fired pizza, handmade pasta, and regional wines in the heart of the city. Family recipes perfected over three generations.",
  url: "https://www.bellaitalia.example",
  /** Open Graph share image (Unsplash dining room). */
  openGraphImage:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=630&q=70&auto=format&fit=crop&crop=entropy",

  // Contact & location
  phone: "+1 (212) 555-0147",
  phoneHref: "tel:+12125550147",
  email: "ciao@bellaitalia.example",
  emailHref: "mailto:ciao@bellaitalia.example",
  address: {
    street: "184 Mulberry Street",
    city: "New York",
    region: "NY",
    postalCode: "10013",
    country: "United States",
  },
  /** Display-formatted address. */
  get addressLine() {
    return `${this.address.street}, ${this.address.city}, ${this.address.region} ${this.address.postalCode}`;
  },

  // Hours
  hours: [
    { day: "Monday", time: "Closed" },
    { day: "Tuesday – Thursday", time: "5:00 PM – 10:30 PM" },
    { day: "Friday", time: "5:00 PM – 11:30 PM" },
    { day: "Saturday", time: "12:00 PM – 11:30 PM" },
    { day: "Sunday", time: "12:00 PM – 10:00 PM" },
  ],

  // Social
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    twitter: "https://twitter.com",
  },

  // Geographic coordinates (used for JSON-LD + map links).
  geo: {
    latitude: 40.7223,
    longitude: -73.9974,
  },

  priceRange: "$$$",
  foundedYear: 1987,
} as const;

export type SiteConfig = typeof siteConfig;

/**
 * Primary navigation items. `href` values are anchor links to in-page
 * sections, enabling smooth scrolling. `external` links open in a new tab.
 */
export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Signature Dishes", href: "#signature-dishes" },
  { label: "Menu", href: "#menu" },
  { label: "Chef", href: "#chef" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];
