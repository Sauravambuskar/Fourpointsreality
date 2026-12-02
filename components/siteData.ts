export interface PropertyProject {
  slug: string;
  name: string;
  area: string;
  kind: string;
  price: string;
  image: string;
  imageFit?: "cover" | "contain";
}

export interface FeaturedProject extends PropertyProject {
  heroImage?: string;
  heroPosition?: string;
  partner?: string;
  brand?: string;
  tagline?: string;
  description: string;
  overview: string;
  completion: string;
  residences: string;
  brochure: string;
  amenities: readonly string[];
  residenceTypes: readonly string[];
  locationHighlights: readonly string[];
  gallery: readonly { src: string; alt: string }[];
}

export const projects: readonly FeaturedProject[] = [
  {
    slug: "orvessa-residences",
    name: "Orvessa Residences",
    area: "Al Furjan, Dubai",
    kind: "Branded residences",
    price: "From AED 1.27M",
    completion: "Q3 2028",
    residences: "92 apartments",
    partner: "BNW Developments",
    image: "/media/projects/orvessa-v3.png",
    heroImage: "/media/projects/orvessa-v3.png",
    heroPosition: "center 42%",
    imageFit: "contain",
    brochure: "/media/brochures/orvessa-brochure.pdf",
    description:
      "A Michel Adam branded address in Al Furjan, with one, two and three-bedroom residences shaped around rooftop wellness, work and family life.",
    overview:
      "Orvessa brings urban convenience together with a sculptural facade inspired by the fluid motion of ocean waves. Two basement levels, a ground floor, two podium levels, fourteen residential floors and a rooftop create a composed vertical community in one of Dubai's most connected neighbourhoods.",
    amenities: [
      "Rooftop swimming pool",
      "Gym and wellness spaces",
      "Co-working lounge",
      "Steam room and sauna",
      "Outdoor family seating",
      "Barbecue area",
      "Children's play area",
      "Landscaped rooftop lounge",
    ],
    residenceTypes: ["1 bedroom", "2 bedrooms", "3 bedrooms", "Retail"],
    locationHighlights: [
      "7 minutes to Al Furjan Metro",
      "9 minutes to Expo City Dubai",
      "16 minutes to Palm Jumeirah",
    ],
    gallery: [
      {
        src: "/media/projects/orvessa-residences/01-overview.webp",
        alt: "Orvessa Residences architecture and interior overview",
      },
      {
        src: "/media/projects/orvessa-residences/02-residences.webp",
        alt: "Orvessa Residences rooftop pool and project details",
      },
    ],
  },
  {
    slug: "taj-wellington-mews",
    name: "Taj Wellington Mews",
    area: "Al Marjan Island, Ras Al Khaimah",
    kind: "Hotel apartments",
    price: "From AED 1.5M",
    completion: "Q1 2028",
    residences: "336 units",
    partner: "BNW Developments",
    brand: "Taj",
    tagline: "Heritage and wellness",
    image: "/media/projects/taj.png",
    heroImage: "/media/projects/taj.png",
    heroPosition: "center 48%",
    brochure: "/media/brochures/taj-brochure.pdf",
    description:
      "Taj-branded twin-tower hotel apartments shaped around ocean views, refined hospitality, wellness and a premium island lifestyle.",
    overview:
      "Taj Wellington Mews brings heritage and contemporary island living together through two interconnected towers curving above a circular podium. Ocean views, generous natural light, fully furnished apartments and private balconies establish a serene residential experience close to Ras Al Khaimah's emerging leisure destinations.",
    amenities: [
      "Open-air cinema",
      "Gym and fitness studio",
      "Swimming pool",
      "Signature dining restaurant",
      "Wellness spa",
      "Meditation pavilion",
      "Poolside lounge",
      "Private meeting lounge",
    ],
    residenceTypes: ["Studio", "1 bedroom", "2 bedrooms", "3 bedrooms", "Retail"],
    locationHighlights: [
      "Waterfront setting on Al Marjan Island",
      "Close to the Wynn growth corridor",
      "Direct access to Ras Al Khaimah's resort district",
    ],
    gallery: [
      {
        src: "/media/projects/taj-wellington-mews/01-amenities.webp",
        alt: "Taj Wellington Mews architecture, apartments and amenities",
      },
      {
        src: "/media/projects/taj-wellington-mews/02-facts.webp",
        alt: "Taj Wellington Mews pool and project information",
      },
    ],
  },
  {
    slug: "radisson-blu-dubai-central",
    name: "Radisson Blu Dubai Central",
    area: "RAK Central, Ras Al Khaimah",
    kind: "Hospitality-led residences",
    price: "From AED 1.12M",
    completion: "Q4 2029",
    residences: "222 apartments",
    partner: "BNW Developments",
    brand: "Radisson Blu",
    tagline: "Urban resort living",
    image: "/media/projects/radisson.png",
    heroImage: "/media/projects/radisson-blu-dubai-central/02-sunset-view.webp",
    heroPosition: "center 42%",
    brochure: "/media/brochures/radisson-brochure.pdf",
    description:
      "Hospitality-led residences in RAK Central, positioned for the emirate's growing business, leisure and live-work-play demand.",
    overview:
      "Radisson Blu Residences is conceived as an elevated address guided by comfort, composure and intelligent urban planning. Architecture, spatial openness and considered communal areas come together within RAK Central's evolving business and lifestyle district.",
    amenities: [
      "Spa and sauna",
      "Rooftop pool bar",
      "Children's club and play areas",
      "Gymnasium",
      "Swimming pool",
      "Outdoor cinema",
      "Outdoor bar",
      "Barbecue areas",
    ],
    residenceTypes: ["Studio", "Executive suite", "Presidential suite", "Retail"],
    locationHighlights: [
      "8 minutes to Al Marjan Island",
      "10 minutes to Wynn Resort",
      "15 minutes to RAK International Airport",
      "45 minutes to Dubai International Airport",
    ],
    gallery: [
      { src: "/media/projects/radisson-blu-dubai-central/01-facade.webp", alt: "Radisson Blu development facade" },
      { src: "/media/projects/radisson-blu-dubai-central/02-sunset-view.webp", alt: "Radisson Blu development at sunset" },
      { src: "/media/projects/radisson-blu-dubai-central/03-aerial-view.webp", alt: "Aerial view of Radisson Blu Residences" },
      { src: "/media/projects/radisson-blu-dubai-central/04-landmark.webp", alt: "Radisson Blu landmark architecture" },
      { src: "/media/projects/radisson-blu-dubai-central/05-amenities.webp", alt: "Radisson Blu pool deck and amenities" },
      { src: "/media/projects/radisson-blu-dubai-central/06-residence.webp", alt: "Radisson Blu residence interior" },
    ],
  },
  {
    slug: "tonino-lamborghini-residences",
    name: "Tonino Lamborghini Residences",
    area: "Al Marjan Island, Ras Al Khaimah",
    kind: "Waterfront residences",
    price: "From AED 1.69M",
    completion: "Q4 2028",
    residences: "378 units",
    partner: "BNW Developments",
    brand: "Tonino Lamborghini",
    tagline: "Italian craftsmanship",
    image: "/media/projects/tonino.png",
    heroImage: "/media/projects/tonino-lamborghini-residences/01-facade.webp",
    heroPosition: "center 48%",
    brochure: "/media/brochures/lamborghini-brochure.pdf",
    description:
      "Italian-inspired waterfront residences, penthouses, villas and mansions with an expressive design language and resort-style wellness.",
    overview:
      "Guided by the Tonino Lamborghini ethos of elegance, uncompromising style and innovation, the residences pair Italian sophistication with the sea and sand of Al Marjan Island. Cascading terraces and sky gardens give the development its distinctive coastal profile.",
    amenities: [
      "Swimming pool and children's pool",
      "Children's play area",
      "Parents' lounge",
      "Gymnasium and sauna",
      "Yoga area",
      "Outdoor cinema",
      "Barbecue area",
      "Zen garden and pool bar",
    ],
    residenceTypes: [
      "Studio",
      "1 bedroom",
      "2 bedrooms",
      "3 bedrooms",
      "Penthouses",
      "Villas",
      "Mansions",
    ],
    locationHighlights: [
      "5 minutes to Al Marjan Island Boulevard",
      "8 minutes to Wynn Resort",
      "10 minutes to RAK Central",
      "34 minutes to RAK International Airport",
    ],
    gallery: [
      { src: "/media/projects/tonino-lamborghini-residences/01-facade.webp", alt: "Tonino Lamborghini Residences facade" },
      { src: "/media/projects/tonino-lamborghini-residences/02-pool.webp", alt: "Tonino Lamborghini Residences pool" },
      { src: "/media/projects/tonino-lamborghini-residences/03-lobby.webp", alt: "Tonino Lamborghini Residences lobby" },
      { src: "/media/projects/tonino-lamborghini-residences/04-gym.webp", alt: "Tonino Lamborghini Residences gym" },
      { src: "/media/projects/tonino-lamborghini-residences/05-living-room.webp", alt: "Tonino Lamborghini Residences living room" },
      { src: "/media/projects/tonino-lamborghini-residences/06-bedroom.webp", alt: "Tonino Lamborghini Residences bedroom" },
    ],
  },
] as const;

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);

export const testimonials = [
  { quote: "FourPoints made the entire property search feel considered rather than complicated.", highlight: "considered rather than complicated", name: "Aarav Mehta", role: "Homebuyer", company: "Residential Advisory", rating: 5, background: "#f2e890", textColor: "#33321f", highlightColor: "#fff8cb" },
  { quote: "Their approach helped us understand the property beyond the brochure and make a confident decision.", highlight: "beyond the brochure", name: "Riya Shah", role: "Property Investor", company: "Investment Advisory", rating: 5, background: "#dcd5ef", textColor: "#352d48", highlightColor: "#f3ecff" },
  { quote: "Clear communication, thoughtful options and a very smooth experience from the first visit to closing.", highlight: "thoughtful options", name: "Kabir Deshmukh", role: "Landowner, Maharashtra", company: "Land Development", rating: 5, background: "#d6e3cb", textColor: "#293b26", highlightColor: "#eef6e5" },
  { quote: "The team understood what our business needed and found a commercial space that genuinely supports our next phase.", highlight: "genuinely supports our next phase", name: "Ananya Kulkarni", role: "Business Owner", company: "Commercial Leasing", rating: 5, background: "#f2d9cd", textColor: "#493128", highlightColor: "#fff0e8" },
  { quote: "We always knew where the process stood. That clarity made a complex development decision feel manageable.", highlight: "clarity", name: "Vikram Patil", role: "Developer, Maharashtra", company: "Development Advisory", rating: 5, background: "#cbddeb", textColor: "#263948", highlightColor: "#eaf5ff" },
];
