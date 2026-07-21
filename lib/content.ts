import { unsplash, type UnsplashId } from "./unsplash";

/**
 * Content data for all restaurant sections.
 *
 * Keeping copy and media references here — rather than inlined in components —
 * makes the sections purely presentational and lets a future redesign or CMS
 * swap content without touching component code.
 */

// ---------------------------------------------------------------------------
// About
// ---------------------------------------------------------------------------

export const aboutContent = {
  eyebrow: "Our Story",
  title: "Three generations of Italian hospitality",
  body: [
    "Bella Italia began in 1987 when Nonna Lucia Marchetti brought her family's recipes from a small hillside town in Emilia-Romagna to a narrow storefront on Mulberry Street. What started as a twelve-seat trattoria became a neighborhood fixture, built on one simple idea: cook with respect for the ingredient.",
    "Today, her grandson Marco carries the same wood-fired oven, the same hand-rolled pasta, and the same insistence that a meal is something shared, not rushed. Our dough rests for forty-eight hours, our sauces simmer for hours, and our wine list leans toward small Italian growers you won't find everywhere else.",
  ],
  /** Small stats shown beside the about copy. */
  stats: [
    { value: "1987", label: "Established" },
    { value: "3", label: "Generations" },
    { value: "48h", label: "Dough resting" },
    { value: "100%", label: "House-made pasta" },
  ],
  image: unsplash("1559339352-11d035aa65de", { w: 900, h: 1100, q: 72, fit: "crop", crop: "entropy" }) as string,
} as const;

// ---------------------------------------------------------------------------
// Signature Dishes
// ---------------------------------------------------------------------------

export interface SignatureDish {
  id: string;
  name: string;
  italianName?: string;
  description: string;
  price: string;
  /** Unsplash image URL (already built). */
  image: string;
  /** Original Unsplash photo ID for reference. */
  imageId: UnsplashId;
  tags: string[];
}

export const signatureDishes: SignatureDish[] = [
  {
    id: "tagliatelle-ragu",
    name: "Tagliatelle al Ragù",
    italianName: "Bolognese traditionale",
    description:
      "Hand-cut egg tagliatelle tossed in a six-hour ragù of Piedmontese beef, pancetta, and San Marzano tomato. Finished with aged Parmigiano-Reggiano.",
    price: "$28",
    imageId: "1473093295043-cdd812d0e601",
    image: "",
    tags: ["Handmade pasta", "Signature"],
  },
  {
    id: "margherita",
    name: "Pizza Margherita DOP",
    italianName: "Naples-style",
    description:
      "Forty-eight-hour fermented dough, San Marzano DOP tomatoes, fior di latte mozzarella, fresh basil, and a drizzle of Sicilian olive oil. From our wood-fired oven.",
    price: "$22",
    imageId: "1574071318508-1cdbab80d002",
    image: "",
    tags: ["Wood-fired", "Vegetarian"],
  },
  {
    id: "risotto-milanese",
    name: "Risotto alla Milanese",
    description:
      "Carnaroli rice patiently mantecato with saffron threads, Parmigiano-Reggiano, and aged butter. Golden, creamy, and deeply aromatic.",
    price: "$26",
    imageId: "1476124369491-e7addf5db371",
    image: "",
    tags: ["Gluten-free"],
  },
  {
    id: "vitello-tonnato",
    name: "Vitello Tonnato",
    italianName: "Piedmontese classic",
    description:
      "Thinly sliced braised veal topped with a silky tuna-caper emulsion. Served chilled — a northern Italian summer staple since the 19th century.",
    price: "$24",
    imageId: "1432139509613-5c4255815697",
    image: "",
    tags: ["Cold plate", "Classic"],
  },
  {
    id: "tiramisu",
    name: "Tiramisù della Casa",
    description:
      "Savoiardi soaked in espresso and Marsala, layered with mascarpone cream and a dusting of bitter cocoa. Nonna Lucia's original recipe, unchanged.",
    price: "$14",
    imageId: "1571877227200-a0d98ea607e9",
    image: "",
    tags: ["Dessert", "House classic"],
  },
  {
    id: "branzino",
    name: "Branzino al Sale",
    italianName: "Salt-crusted sea bass",
    description:
      "Whole Mediterranean sea bass baked in a salt crust to lock in moisture, then filleted tableside. Served with lemon, rosemary, and roasted potatoes.",
    price: "$42",
    imageId: "1485921325833-c519f76c4927",
    image: "",
    tags: ["Tableside", "For two"],
  },
];

// Build image URLs for each signature dish.
signatureDishes.forEach((dish) => {
  (dish as SignatureDish).image = unsplash(dish.imageId, {
    w: 800,
    h: 800,
    q: 72,
    fit: "crop",
    crop: "entropy",
  });
});

// ---------------------------------------------------------------------------
// Full Menu Preview
// ---------------------------------------------------------------------------

export interface MenuItem {
  name: string;
  italianName?: string;
  description: string;
  price: string;
  /** Dietary / preparation markers shown inline. */
  markers?: ("vegetarian" | "vegan" | "gluten-free" | "spicy" | "signature")[];
}

export interface MenuCategory {
  id: string;
  title: string;
  italianTitle: string;
  note?: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: "antipasti",
    title: "Antipasti",
    italianTitle: "To begin",
    note: "Served with house-baked focaccia",
    items: [
      {
        name: "Burrata Pugliese",
        italianName: "Puglia",
        description:
          "Creamy burrata, heirloom tomato, grilled peach, basil oil, and aged balsamic.",
        price: "$18",
        markers: ["vegetarian"],
      },
      {
        name: "Tagliere di Salumi",
        description:
          "A board of prosciutto di Parma, soppressata, mortadella, pecorino, and olives.",
        price: "$24",
      },
      {
        name: "Vitello Tonnato",
        description: "Braised veal, tuna-caper emulsion, capers. Served chilled.",
        price: "$19",
        markers: ["signature"],
      },
      {
        name: "Carciofi Fritti",
        italianName: "Roman-style",
        description: "Crispy baby artichokes, lemon, pecorino, mint.",
        price: "$16",
        markers: ["vegetarian", "gluten-free"],
      },
    ],
  },
  {
    id: "pasta",
    title: "Pasta",
    italianTitle: "Fatta a mano",
    note: "All pasta is made by hand each morning",
    items: [
      {
        name: "Tagliatelle al Ragù",
        description: "Hand-cut tagliatelle, six-hour beef ragù, Parmigiano-Reggiano.",
        price: "$28",
        markers: ["signature"],
      },
      {
        name: "Cacio e Pepe",
        italianName: "Roman",
        description: "Tonnarelli, Pecorino Romano, cracked black pepper.",
        price: "$24",
        markers: ["vegetarian"],
      },
      {
        name: "Spaghetti alle Vongole",
        description: "Fresh Manila clams, white wine, garlic, parsley, chili.",
        price: "$30",
      },
      {
        name: "Ravioli di Zucca",
        italianName: "Pumpkin",
        description: "Butternut squash ravioli, brown butter, amaretti, sage.",
        price: "$26",
        markers: ["vegetarian"],
      },
      {
        name: "Lasagna della Nonna",
        description: "Layered pasta, ragù, besciamella, Parmigiano. Nonna Lucia's recipe.",
        price: "$27",
      },
    ],
  },
  {
    id: "secondi",
    title: "Secondi",
    italianTitle: "Main courses",
    items: [
      {
        name: "Branzino al Sale",
        description: "Whole salt-crusted sea bass, lemon, rosemary, roasted potatoes.",
        price: "$42",
        markers: ["signature", "gluten-free"],
      },
      {
        name: "Osso Buco Milanese",
        description: "Braised veal shank, saffron risotto, gremolata.",
        price: "$44",
        markers: ["gluten-free"],
      },
      {
        name: "Pollo alla Diavola",
        description: "Spatchcocked half chicken, chili, rosemary, lemon.",
        price: "$32",
        markers: ["spicy", "gluten-free"],
      },
      {
        name: "Bistecca alla Fiorentina",
        italianName: "For two",
        description: "Dry-aged T-bone, rosemary, sea salt, Tuscan olive oil. Priced by weight.",
        price: "Market",
        markers: ["gluten-free"],
      },
    ],
  },
  {
    id: "pizza",
    title: "Pizza",
    italianTitle: "Dal forno a legna",
    note: "Wood-fired · 48-hour fermented dough",
    items: [
      {
        name: "Margherita DOP",
        description: "San Marzano tomato, fior di latte, basil, olive oil.",
        price: "$22",
        markers: ["vegetarian", "signature"],
      },
      {
        name: "Diavola",
        description: "Tomato, mozzarella, spicy soppressata, chili honey.",
        price: "$25",
        markers: ["spicy"],
      },
      {
        name: "Quattro Formaggi",
        description: "Fior di latte, gorgonzola, fontina, Parmigiano.",
        price: "$24",
        markers: ["vegetarian"],
      },
      {
        name: "Tartufo",
        italianName: "Truffle",
        description: "Fontina, mushroom, black truffle, thyme, egg yolk.",
        price: "$32",
        markers: ["vegetarian"],
      },
    ],
  },
  {
    id: "dolci",
    title: "Dolci",
    italianTitle: "Sweet endings",
    items: [
      {
        name: "Tiramisù della Casa",
        description: "Espresso, Marsala, mascarpone, cocoa. Nonna Lucia's recipe.",
        price: "$14",
        markers: ["signature", "vegetarian"],
      },
      {
        name: "Panna Cotta",
        description: "Vanilla bean cream, macerated berries, balsamic reduction.",
        price: "$12",
        markers: ["vegetarian", "gluten-free"],
      },
      {
        name: "Cannoli Siciliani",
        description: "Crisp shells, sweet ricotta, candied orange, pistachio.",
        price: "$13",
        markers: ["vegetarian"],
      },
      {
        name: "Affogato",
        description: "Vanilla gelato drowned in a shot of espresso.",
        price: "$10",
        markers: ["vegetarian", "gluten-free"],
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Chef
// ---------------------------------------------------------------------------

export const chefContent = {
  eyebrow: "The Kitchen",
  name: "Marco Marchetti",
  role: "Executive Chef & Owner",
  image: unsplash("1577219491135-ce391730fb2c", {
    w: 800,
    h: 1000,
    q: 72,
    fit: "crop",
    crop: "entropy",
  }),
  bio: [
    "Marco Marchetti grew up in his grandmother's kitchen, rolling pasta on a worn wooden board before he could reach the counter without a stool. After culinary school in Modena and stages at Osteria Francescana and Da Vittorio, he returned home to take over Bella Italia in 2015.",
    "His cooking is unapologetically regional: no fusion, no shortcuts, no ingredients that don't belong. The menu changes with the market, the seasons, and whatever the fishermen land that morning — but the discipline of the kitchen never does.",
  ],
  philosophy:
    "Cook the dish your grandmother would recognize. Then cook it a little better every day.",
  accolades: [
    { value: "3", label: "Starred by the local dining guide" },
    { value: "18", label: "Years in professional kitchens" },
    { value: "200+", label: "Recipes inherited from Nonna Lucia" },
  ],
} as const;

// ---------------------------------------------------------------------------
// Gallery
// ---------------------------------------------------------------------------

export interface GalleryImage {
  id: UnsplashId;
  alt: string;
  /** Larger image used in the grid. */
  src: string;
}

export const galleryImages: GalleryImage[] = [
  {
    id: "1517248135467-4c7edcad34c4",
    alt: "Warm dining room with pendant lights and wooden tables",
    src: unsplash("1517248135467-4c7edcad34c4", { w: 1000, h: 750, q: 72, fit: "crop", crop: "entropy" }),
  },
  {
    id: "1551218808-94e220e084d2",
    alt: "Wood-fired pizza oven glowing with flames",
    src: unsplash("1551218808-94e220e084d2", { w: 1000, h: 750, q: 72, fit: "crop", crop: "entropy" }),
  },
  {
    id: "1559339352-11d035aa65de",
    alt: "Chef plating a dish in the kitchen pass",
    src: unsplash("1559339352-11d035aa65de", { w: 1000, h: 750, q: 72, fit: "crop", crop: "entropy" }),
  },
  {
    id: "1473093295043-cdd812d0e601",
    alt: "Close-up of fresh tagliatelle with ragù",
    src: unsplash("1473093295043-cdd812d0e601", { w: 1000, h: 750, q: 72, fit: "crop", crop: "entropy" }),
  },
  {
    id: "1414235077428-338989a2e8c0",
    alt: "Restaurant interior with bar and wine display",
    src: unsplash("1414235077428-338989a2e8c0", { w: 1000, h: 750, q: 72, fit: "crop", crop: "entropy" }),
  },
  {
    id: "1551024506-0bccd828d307",
    alt: "Bottle of red wine poured into a glass beside a plate",
    src: unsplash("1551024506-0bccd828d307", { w: 1000, h: 750, q: 72, fit: "crop", crop: "entropy" }),
  },
  {
    id: "1574071318508-1cdbab80d002",
    alt: "Margherita pizza fresh from the wood-fired oven",
    src: unsplash("1574071318508-1cdbab80d002", { w: 1000, h: 750, q: 72, fit: "crop", crop: "entropy" }),
  },
  {
    id: "1488477181946-6428a0291777",
    alt: "Tables set with linen and candles for evening service",
    src: unsplash("1488477181946-6428a0291777", { w: 1000, h: 750, q: 72, fit: "crop", crop: "entropy" }),
  },
];

// ---------------------------------------------------------------------------
// Testimonials
// ---------------------------------------------------------------------------

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  detail: string;
  rating: 1 | 2 | 3 | 4 | 5;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "The tagliatelle al ragù is the closest thing I've had to my grandmother's outside of Bologna. Six hours of simmering you can taste in every bite.",
    author: "Giulia Romano",
    detail: "Food writer, La Cucina Italiana",
    rating: 5,
  },
  {
    id: "t2",
    quote:
      "We've been coming for fourteen years. The Margherita is still the best in the city, and Marco always stops by the table.",
    author: "Daniel & Mei Okafor",
    detail: "Regulars since 2010",
    rating: 5,
  },
  {
    id: "t3",
    quote:
      "Booked the private dining room for our anniversary. The salt-crusted branzino, filleted tableside, was theatre and dinner in one.",
    author: "Priya Nair",
    detail: "Anniversary dinner",
    rating: 5,
  },
  {
    id: "t4",
    quote:
      "As a sommelier I'm picky about Italian lists. Bella Italia's small-grower selection is genuinely thoughtful, not just expensive.",
    author: "Thomas Vega",
    detail: "Sommelier",
    rating: 5,
  },
  {
    id: "t5",
    quote:
      "The tiramisù alone is worth the trip. I asked for the recipe and they politely, correctly, refused.",
    author: "Hannah Brooks",
    detail: "Dessert enthusiast",
    rating: 5,
  },
];

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: "reservation",
    question: "Do I need a reservation?",
    answer:
      "Walk-ins are welcome at the bar and any open tables, but the dining room fills quickly — especially on weekends. We strongly recommend reserving through the form above or by phone. Parties of six or more require a reservation and a credit card hold.",
  },
  {
    id: "hours",
    question: "What are your opening hours?",
    answer:
      "We serve dinner Tuesday through Thursday from 5:00 PM, with extended weekend service from noon on Saturday and Sunday. We are closed on Mondays for dough prep and rest. Last seating is one hour before close.",
  },
  {
    id: "dietary",
    question: "Can you accommodate dietary restrictions?",
    answer:
      "Yes. Our pasta is made fresh daily, and we offer gluten-free pasta and several vegetarian and vegan options throughout the menu. Please note any allergies or restrictions when booking so the kitchen can prepare accordingly.",
  },
  {
    id: "private-dining",
    question: "Do you host private events or large parties?",
    answer:
      "Our private dining room seats up to 24 guests and is available for buyouts, tastings, and celebrations. We offer set menus designed with the chef. Contact us at least two weeks in advance for availability and a tailored proposal.",
  },
  {
    id: "corkage",
    question: "What is your corkage policy?",
    answer:
      "You're welcome to bring a special bottle; corkage is $35 per 750ml bottle, limited to two bottles per table. Please call ahead so we can decant if needed. We do not accept bottles that are already on our list.",
  },
  {
    id: "children",
    question: "Are children welcome?",
    answer:
      "Absolutely. Bella Italia is a family restaurant at heart. We have a children's menu and high chairs available. We do ask that families with very young children consider our earlier seatings for the comfort of all guests.",
  },
];

// ---------------------------------------------------------------------------
// Contact
// ---------------------------------------------------------------------------

export const contactContent = {
  eyebrow: "Visit Us",
  title: "Find your table",
  body:
    "We're on Mulberry Street in Little Italy, a short walk from the Canal Street subway. Reservations recommended. For private events, please mention the occasion in your message.",
  mapQuery: "Mulberry Street, Little Italy, New York, NY",
} as const;
