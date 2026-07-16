export const site = {
  name: "PickYourVacay",
  tagline: "YOUR CHOICE. WE CREATE.",
  footerTagline: "Wonder less, Wander more",
  phone: "+91 90923 43434",
  phoneRaw: "919092343434",
  whatsappUrl: "https://wa.me/919092343434",
  email: "vacay@pickyourvacay.com",
  address:
    "7th Floor, Fountain Plaza, The Workhub, 343, Pantheon Rd, Egmore, Chennai, Tamil Nadu 600008",
  canonicalUrl: "https://www.pickyourvacay.com/packages/singapore-malaysia",
};

export const trustStats = [
  {
    icon: "Users",
    label: "15,000+ Happy Travelling Families",
  },
  {
    icon: "Star",
    label: "4.7 Google Rating",
  },
  {
    icon: "Clock",
    label: "8+ Years of Travel Expertise",
  },
  {
    icon: "Award",
    label: "Award-Winning Agency",
    sublabel: "Invogue Excellence Award 2021 · National Service Excellence Award 2023",
  },
  {
    icon: "ShieldCheck",
    label: "Best Price Guarantee",
  },
];

export type Package = {
  slug: string;
  name: string;
  duration: string;
  breakdown: string;
  price: string;
  image: string;
  imageAlt: string;
  inclusions: { icon: string; label: string }[];
};

export const packages: Package[] = [
  {
    slug: "luxury-malaysia-singapore",
    name: "Luxury Malaysia & Singapore",
    duration: "6 Days / 5 Nights",
    breakdown: "3N Singapore + 2N Kuala Lumpur",
    price: "₹94,944",
    image: "/images/petronas-dusk.jpg",
    imageAlt: "Petronas Twin Towers, Kuala Lumpur, at dusk",
    inclusions: [
      { icon: "Plane", label: "Flights" },
      { icon: "Hotel", label: "Hotels" },
      { icon: "FileCheck2", label: "Visa" },
      { icon: "Car", label: "Transfers" },
    ],
  },
  {
    slug: "superb-singapore",
    name: "Superb Singapore",
    duration: "5 Days / 4 Nights",
    breakdown: "4N Singapore",
    price: "₹82,421",
    image: "/images/marina-bay-sands.jpg",
    imageAlt: "Marina Bay Sands skyline, Singapore",
    inclusions: [
      { icon: "Plane", label: "Flights" },
      { icon: "Hotel", label: "Hotels" },
      { icon: "FileCheck2", label: "Visa" },
      { icon: "Car", label: "Transfers" },
    ],
  },
];

export const whyCards = [
  {
    icon: "Compass",
    title: "Crafted Itineraries",
    description:
      "Every trip built around what your family actually wants, not a fixed template.",
  },
  {
    icon: "Leaf",
    title: "Vegetarian & Jain-Friendly",
    description:
      "Our own Maharaj travels with the group, cooking without onion, garlic or root vegetables as standard.",
  },
  {
    icon: "ShieldCheck",
    title: "Best Price Guarantee",
    description:
      "A clear, honest number before you commit. No surprises on the ground.",
  },
  {
    icon: "CreditCard",
    title: "Easy EMI",
    description: "Split your trip into manageable payments.",
  },
  {
    icon: "MessageCircle",
    title: "24/7 WhatsApp Support",
    description:
      "Real replies from a real person, throughout your journey, not just before you book.",
  },
  {
    icon: "FileCheck2",
    title: "Visa Assistance",
    description: "We manage the paperwork so you don't have to.",
  },
];

export const personas = [
  {
    key: "families",
    label: "Families",
    icon: "Users",
    description: "A holiday where you're not the one managing everything. We plan it, you relax.",
  },
  {
    key: "honeymooners",
    label: "Honeymooners",
    icon: "Heart",
    description:
      "Room decoration, private transfers, one dinner that isn't a hotel buffet. Told to us, not assumed.",
  },
  {
    key: "veg-jain",
    label: "Vegetarian & Jain Travellers",
    icon: "Leaf",
    description:
      "Not just ‘vegetarian.’ Our Maharaj prepares meals without onion, garlic or root vegetables, every day of the trip.",
  },
] as const;

export const destinations = [
  {
    name: "Marina Bay Sands",
    caption: "Singapore's iconic skyline landmark",
    image: "/images/marina-bay-sands.jpg",
  },
  {
    name: "Gardens by the Bay",
    caption: "The Supertree Grove after dark",
    image: "/images/gardens-by-the-bay.jpg",
  },
  {
    name: "Universal Studios Singapore",
    caption: "A theme park day for the whole family",
    image: "/images/universal-studios-singapore.jpg",
  },
  {
    name: "Petronas Twin Towers",
    caption: "Kuala Lumpur's tallest twin towers",
    image: "/images/petronas-twin-towers.jpg",
  },
  {
    name: "Batu Caves",
    caption: "A limestone hill temple outside Kuala Lumpur",
    image: "/images/batu-caves.jpg",
  },
  {
    name: "Sentosa Island",
    caption: "Beaches and attractions minutes from the city",
    image: "/images/sentosa-island.jpg",
  },
];

export type ItineraryDay = {
  day: number;
  title: string;
  description: string;
};

export const itinerary: ItineraryDay[] = [
  {
    day: 1,
    title: "Arrival in Singapore",
    description:
      "[PLACEHOLDER] Land in Singapore, meet your transfer at the airport, and check in to your hotel. Rest of the evening free to settle in.",
  },
  {
    day: 2,
    title: "Singapore City Tour",
    description:
      "[PLACEHOLDER] Half-day guided city tour covering Merlion Park, Marina Bay, and the Gardens by the Bay light show in the evening.",
  },
  {
    day: 3,
    title: "Universal Studios Singapore",
    description:
      "[PLACEHOLDER] Full day at Universal Studios Singapore on Sentosa Island, with entry tickets included. Evening at leisure.",
  },
  {
    day: 4,
    title: "Transfer to Kuala Lumpur",
    description:
      "[PLACEHOLDER] Morning flight to Kuala Lumpur, airport transfer, and check-in. Evening visit to KLCC Park and the Petronas Towers light-up.",
  },
  {
    day: 5,
    title: "Kuala Lumpur City & Batu Caves",
    description:
      "[PLACEHOLDER] Full-day city tour covering Batu Caves, Independence Square, and a stop at a local viewpoint before returning to the hotel.",
  },
  {
    day: 6,
    title: "Departure",
    description:
      "[PLACEHOLDER] Free morning for last-minute shopping, then transfer to Kuala Lumpur International Airport for your flight home.",
  },
];

export type Hotel = {
  name: string;
  location: string;
  stars: number;
  amenity: string;
};

export const hotels: Hotel[] = [
  {
    name: "[PLACEHOLDER] Hotel Grand Pacific, Singapore",
    location: "Orchard Road, Singapore",
    stars: 4,
    amenity: "Complimentary breakfast buffet",
  },
  {
    name: "[PLACEHOLDER] Furama Riverfront, Singapore",
    location: "Havelock Road, Singapore",
    stars: 4,
    amenity: "Outdoor pool and river-view rooms",
  },
  {
    name: "[PLACEHOLDER] Concorde Hotel, Kuala Lumpur",
    location: "Jalan Sultan Ismail, Kuala Lumpur",
    stars: 3,
    amenity: "Walking distance to Bukit Bintang",
  },
];

export const inclusions = [
  "Flights",
  "Hotel Stay",
  "Daily Breakfast",
  "Airport Transfers",
  "Sightseeing as per itinerary",
  "Visa Assistance",
  "24/7 WhatsApp Support",
];

export const inclusionsVegJain = "Maharaj-prepared meals on group tours";

export const exclusions = [
  "Personal Expenses",
  "Travel Insurance (optional add-on)",
  "Meals Not Mentioned in Itinerary",
  "Optional Activities",
];

export type Testimonial = {
  quote: string;
  name: string;
  location: string;
  tripType: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "The vegetarian food part was my main concern honestly. They mentioned their own Maharaj before I even asked. That settled it for us.",
    name: "Priya",
    location: "Chennai",
    tripType: "Family Trip",
  },
  {
    quote:
      "We wanted something that felt like ours, not a tour group itinerary. Small things like the room decoration made it feel personal.",
    name: "Kavya",
    location: "Bengaluru",
    tripType: "Honeymoon",
  },
  {
    quote:
      "Every agency says vegetarian food will be arranged. This was the first time someone told me exactly what that meant — no onion, no garlic, every day.",
    name: "Rajesh",
    location: "Chennai",
    tripType: "Group Tour",
  },
];

export type FAQItem = {
  question: string;
  answer: string;
};

export const faqs: FAQItem[] = [
  {
    question: "Will there be vegetarian and Jain food at every destination?",
    answer:
      "Yes. On our group tours, our own Maharaj travels with you and prepares meals without onion, garlic or root vegetables as standard, every day of the trip — not arranged as a one-off exception.",
  },
  {
    question: "Are there any hidden costs in the package?",
    answer:
      "No. You receive an itemised, upfront breakdown of everything covered before you pay any deposit, so the number you agree to is the number you pay.",
  },
  {
    question: "What if something goes wrong while we're abroad?",
    answer:
      "Our WhatsApp support runs 24/7 through your journey, not just before you book, so you can reach a real person at any point during the trip.",
  },
  {
    question: "How does visa assistance work?",
    answer:
      "Our team manages the documentation and application process end-to-end on your behalf. Final approval rests with the embassy, as with any visa application.",
  },
  {
    question: "Can I customize the itinerary?",
    answer:
      "Yes. Whether you're travelling independently (FIT) or as part of a group tour, we build the itinerary around what you want with the same personal service.",
  },
  {
    question: "Do you offer EMI options?",
    answer: "Yes, easy EMI is available on our packages so you can split the cost into manageable payments.",
  },
];

export const heroImage = {
  src: "/images/hero-singapore-skyline.jpg",
  alt: "Marina Bay Sands and the Singapore skyline at sunset",
};
