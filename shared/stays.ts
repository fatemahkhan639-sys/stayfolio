export type Stay = {
  id: number;
  slug: string;
  name: string;
  location: string;
  country: string;
  description: string;
  imageUrl: string;
  gallery: string[];
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  category: string;
  guests: number;
  bedrooms: number;
  beds: number;
  amenities: string[];
  hostName: string;
  hostInitials: string;
  isFeatured: boolean;
};

const img = (id: string, width = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;

export const featuredStays: Stay[] = [
  {
    id: 1,
    slug: "casa-lumina",
    name: "Casa Lumina",
    location: "Oia, Santorini",
    country: "Greece",
    description: "A sun-washed hideaway carved into the cliffside, with a private plunge pool and uninterrupted Aegean views.",
    imageUrl: img("photo-1570077188670-e3a8d69ac5ff"),
    gallery: [img("photo-1570077188670-e3a8d69ac5ff"), img("photo-1601918774946-25832a4be0d6"), img("photo-1564501049412-61c2a3083791")],
    pricePerNight: 420,
    rating: 4.94,
    reviewCount: 128,
    category: "Cliffside stays",
    guests: 2,
    bedrooms: 1,
    beds: 1,
    amenities: ["Infinity pool", "Sea view", "Breakfast included", "Air conditioning", "Wi-Fi"],
    hostName: "Eleni",
    hostInitials: "E",
    isFeatured: true,
  },
  {
    id: 2,
    slug: "the-cedar-house",
    name: "The Cedar House",
    location: "Ubud, Bali",
    country: "Indonesia",
    description: "A quiet jungle villa where warm timber, morning mist, and a river-stone pool make slowing down feel effortless.",
    imageUrl: img("photo-1539367628448-4bc5c9d171c8"),
    gallery: [img("photo-1539367628448-4bc5c9d171c8"), img("photo-1540541338287-41700207dee6"), img("photo-1544986581-efac024faf62")],
    pricePerNight: 185,
    rating: 4.88,
    reviewCount: 96,
    category: "Jungle retreats",
    guests: 4,
    bedrooms: 2,
    beds: 2,
    amenities: ["Private pool", "Garden", "Kitchen", "Outdoor shower", "Wi-Fi"],
    hostName: "Made",
    hostInitials: "M",
    isFeatured: true,
  },
  {
    id: 3,
    slug: "atelier-no-7",
    name: "Atelier No. 7",
    location: "Le Marais, Paris",
    country: "France",
    description: "An art-filled Parisian apartment with original beams, linen textures, and the best bakery on the block downstairs.",
    imageUrl: img("photo-1502602898657-3e91760cbb34"),
    gallery: [img("photo-1502602898657-3e91760cbb34"), img("photo-1499856871958-5b9627545d1a"), img("photo-1522093007474-d86e9bf7ba6f")],
    pricePerNight: 295,
    rating: 4.81,
    reviewCount: 74,
    category: "City apartments",
    guests: 2,
    bedrooms: 1,
    beds: 1,
    amenities: ["Workspace", "Elevator", "Kitchen", "Washer", "Wi-Fi"],
    hostName: "Julien",
    hostInitials: "J",
    isFeatured: true,
  },
  {
    id: 4,
    slug: "north-coast-cabin",
    name: "North Coast Cabin",
    location: "Húsavík, Iceland",
    country: "Iceland",
    description: "A minimal cedar cabin at the edge of the sea, designed for long walks, hot coffee, and big skies.",
    imageUrl: img("photo-1510798831971-661eb04b3739"),
    gallery: [img("photo-1510798831971-661eb04b3739"), img("photo-1500534623283-312aade485b7"), img("photo-1470770841072-f978cf4d019e")],
    pricePerNight: 245,
    rating: 4.97,
    reviewCount: 52,
    category: "Coastal cabins",
    guests: 3,
    bedrooms: 1,
    beds: 2,
    amenities: ["Hot tub", "Ocean view", "Fireplace", "Kitchen", "Free parking"],
    hostName: "Sigrún",
    hostInitials: "S",
    isFeatured: true,
  },
  {
    id: 5,
    slug: "olive-grove-house",
    name: "Olive Grove House",
    location: "Naxos, Greece",
    country: "Greece",
    description: "A restored stone home among ancient olive trees, with a shaded courtyard made for slow lunches.",
    imageUrl: img("photo-1564013799919-ab600027ffc6"),
    gallery: [img("photo-1564013799919-ab600027ffc6"), img("photo-1600607687939-ce8a6c25118c"), img("photo-1600566753190-17f0baa2a6c3")],
    pricePerNight: 210,
    rating: 4.9,
    reviewCount: 41,
    category: "Country homes",
    guests: 5,
    bedrooms: 2,
    beds: 3,
    amenities: ["Courtyard", "Pool", "Kitchen", "BBQ", "Wi-Fi"],
    hostName: "Theo",
    hostInitials: "T",
    isFeatured: false,
  },
  {
    id: 6,
    slug: "sierra-studio",
    name: "Sierra Studio",
    location: "Joshua Tree, California",
    country: "United States",
    description: "A design-forward desert studio with a record player, an outdoor soaking tub, and sunset views in every direction.",
    imageUrl: img("photo-1494526585095-c41746248156"),
    gallery: [img("photo-1494526585095-c41746248156"), img("photo-1510798831971-661eb04b3739"), img("photo-1600607687920-4e2a09cf159d")],
    pricePerNight: 160,
    rating: 4.86,
    reviewCount: 63,
    category: "Desert escapes",
    guests: 2,
    bedrooms: 1,
    beds: 1,
    amenities: ["Outdoor tub", "Record player", "Fire pit", "Kitchen", "Free parking"],
    hostName: "Nina",
    hostInitials: "N",
    isFeatured: false,
  },
];

export const categories = ["Cliffside stays", "Jungle retreats", "City apartments", "Coastal cabins", "Country homes", "Desert escapes"];

export const destinations = [
  { name: "Santorini", country: "Greece", image: img("photo-1570077188670-e3a8d69ac5ff", 900) },
  { name: "Bali", country: "Indonesia", image: img("photo-1539367628448-4bc5c9d171c8", 900) },
  { name: "Paris", country: "France", image: img("photo-1502602898657-3e91760cbb34", 900) },
  { name: "Iceland", country: "Nordic", image: img("photo-1470770841072-f978cf4d019e", 900) },
];

export type ReservationSummary = {
  id: number;
  propertyName: string;
  propertySlug: string;
  imageUrl: string;
  checkIn: string;
  checkOut: string;
  guestCount: number;
  totalAmount: number;
  status: "confirmed" | "pending" | "cancelled";
};

export const sampleReservations: ReservationSummary[] = [
  { id: 1001, propertyName: "Casa Lumina", propertySlug: "casa-lumina", imageUrl: featuredStays[0].imageUrl, checkIn: "2026-06-14", checkOut: "2026-06-18", guestCount: 2, totalAmount: 1680, status: "confirmed" },
];

export const hostPerks = ["Free, expert listing support", "Secure guest payments", "Protection for every stay"];
export const hostSteps = [
  { number: "01", title: "Tell us about your space", copy: "Share the details that make your home worth the journey." },
  { number: "02", title: "Set your rhythm", copy: "Choose your availability, house rules, and nightly rate." },
  { number: "03", title: "Welcome your first guest", copy: "We help with the details so you can focus on hosting well." },
];

export const dashboardMetrics = [
  { label: "Active stays", value: "24", change: "+3 this month" },
  { label: "Upcoming reservations", value: "86", change: "+12.4%" },
  { label: "Guest satisfaction", value: "4.92", change: "+0.08" },
  { label: "Gross booking value", value: "$48.2k", change: "+18.6%" },
];

export const recentReservations = [
  { guest: "Maya Chen", stay: "The Cedar House", dates: "May 18 – 22", status: "Confirmed", amount: "$740" },
  { guest: "Jon Bell", stay: "Atelier No. 7", dates: "May 22 – 25", status: "Pending", amount: "$885" },
  { guest: "Sofia Alvarez", stay: "North Coast Cabin", dates: "Jun 02 – 06", status: "Confirmed", amount: "$980" },
];

export const chartData = [42, 58, 48, 68, 62, 78, 74, 92, 86, 104, 98, 122];
export const chartLabels = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May"];
export const navLinks = [{ label: "Explore", href: "/explore" }, { label: "Collections", href: "/explore?category=Cliffside%20stays" }, { label: "Become a host", href: "/host" }];
export const footerColumns = { explore: ["Stays", "Collections", "Destinations", "Monthly stays"], company: ["About Stayfolio", "Journal", "Careers", "Press"], support: ["Help center", "Cancellation options", "Safety resources", "Contact us"] };
export const legalLinks = ["Privacy", "Terms", "Sitemap"];
export const socialLinks = ["Instagram", "Pinterest", "LinkedIn"];
export const userMenuItems = ["Trips", "Saved stays", "Account settings"];
export const hostNavItems = ["Overview", "Listings", "Reservations", "Payouts"];
export const adminNavItems = ["Overview", "Stays", "Reservations", "Guests", "Settings"];

export const brandName = "Stayfolio";
export const brandTagline = "Find your somewhere special.";
export const heroImage = img("photo-1539367628448-4bc5c9d171c8", 1800);
export const heroSecondaryImage = img("photo-1570077188670-e3a8d69ac5ff", 900);
export const placeholderImage = img("photo-1600607687939-ce8a6c25118c");
export const quote = "The places we remember are rarely the biggest. They are the ones that made us feel most at home.";
export const quoteAttribution = "— Stayfolio field notes";
export const seoTitle = "Stayfolio — Find your somewhere special";
export const seoDescription = "A curated collection of characterful places to stay, made for slow mornings and memorable weekends.";
export const currentYear = new Date().getFullYear();

export function filterStays(destination?: string, category?: string, minPrice?: number, maxPrice?: number) {
  const normalized = destination?.trim().toLowerCase();
  return featuredStays.filter((stay) => {
    const matchesDestination = !normalized || `${stay.name} ${stay.location} ${stay.country}`.toLowerCase().includes(normalized);
    const matchesCategory = !category || stay.category === category;
    const matchesMin = !minPrice || stay.pricePerNight >= minPrice;
    const matchesMax = !maxPrice || stay.pricePerNight <= maxPrice;
    return matchesDestination && matchesCategory && matchesMin && matchesMax;
  });
}

export function getStayBySlug(slug: string) {
  return featuredStays.find((stay) => stay.slug === slug);
}

export function formatMoney(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

export function formatDateRange(checkIn: string, checkOut: string) {
  const start = new Date(`${checkIn}T12:00:00`);
  const end = new Date(`${checkOut}T12:00:00`);
  const options: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" };
  return `${start.toLocaleDateString("en-US", options)} – ${end.toLocaleDateString("en-US", options)}`;
}

export function calculateNights(checkIn: string, checkOut: string) {
  const start = new Date(`${checkIn}T12:00:00`).getTime();
  const end = new Date(`${checkOut}T12:00:00`).getTime();
  return Math.max(1, Math.ceil((end - start) / 86400000));
}

export function isValidDateRange(checkIn: string, checkOut: string) {
  const start = new Date(`${checkIn}T12:00:00`).getTime();
  const end = new Date(`${checkOut}T12:00:00`).getTime();
  return Number.isFinite(start) && Number.isFinite(end) && end > start;
}

export function calculateBookingFees(nightlyRate: number, nights: number) {
  const subtotal = nightlyRate * nights;
  const cleaning = 42;
  const service = Math.round(subtotal * 0.1);
  const taxes = Math.round(subtotal * 0.12);
  return { subtotal, cleaning, service, taxes, total: subtotal + cleaning + service + taxes };
}

export function getBookingBreakdown(stay: Stay, checkIn: string, checkOut: string) {
  const nights = calculateNights(checkIn, checkOut);
  return { nights, ...calculateBookingFees(stay.pricePerNight, nights) };
}

export function getReservationSummary(stay: Stay, checkIn: string, checkOut: string, guests: number) {
  return { propertyName: stay.name, propertySlug: stay.slug, imageUrl: stay.imageUrl, checkIn, checkOut, guestCount: guests, totalAmount: getBookingBreakdown(stay, checkIn, checkOut).total, status: "confirmed" as const };
}

export function sortStays(stays: Stay[], sort: string) {
  return [...stays].sort((a, b) => sort === "Price: low to high" ? a.pricePerNight - b.pricePerNight : sort === "Highest rated" ? b.rating - a.rating : Number(b.isFeatured) - Number(a.isFeatured) || b.rating - a.rating);
}

export const getStay = getStayBySlug;
export const stayCategories = categories;
export const stayDestinations = destinations;
export const featuredCollection = featuredStays.filter((stay) => stay.isFeatured);
export const allStays = featuredStays;
export const defaultBookingDays = 3;
export const defaultBookingGuests = 2;
export const defaultCurrency = "USD";
export const defaultSearch = { destination: "", category: "", minPrice: 0, maxPrice: 0 };
export const defaultDates = { checkIn: "2026-06-14", checkOut: "2026-06-18" };
export const serviceFeeRate = 0.1;
export const taxRate = 0.12;
export const cleaningFee = 42;
export const isDemo = true;
export const demoModeMessage = "Showing curated demo stays while your catalog is empty.";
export const supportEmail = "hello@stayfolio.example";
export const contactPhone = "+1 (800) 555-0148";
export const addressLine = "27 Mercer Street, New York, NY";
export const statusColors = { Confirmed: "green", Pending: "amber", Cancelled: "red" } as const;
export const propertyStatus = ["Live", "Draft", "Paused"] as const;
export const reservationStatuses = ["Confirmed", "Pending", "Cancelled"] as const;
export const sortOptions = ["Recommended", "Price: low to high", "Highest rated"];
export const popularSearches = ["Santorini", "Bali", "Paris", "Iceland"];
export const stayFeatureHighlights = [{ title: "Book with confidence", copy: "Clear pricing, flexible options, and real reviews from real guests." }, { title: "Curated with care", copy: "Every space is selected for character, comfort, and a sense of place." }, { title: "Here when you need us", copy: "Thoughtful support before, during, and after every stay." }];
export const homeStats = [{ value: "300M+", label: "guest reviews" }, { value: "2M+", label: "stays worldwide" }, { value: "24/7", label: "guest support" }];
export const bookingSteps = ["Choose a stay", "Add your dates", "Confirm your trip"];
export const emptyState = { title: "Nothing here yet", copy: "As your Stayfolio story grows, your saved spaces and upcoming trips will show up here." };
export const loadingMessage = "Finding stays...";
export const noResultsMessage = "Try a different destination or clear your filters.";
export const bookingSuccessMessage = "Your stay is reserved.";
export const bookingErrorMessage = "We couldn't complete that reservation yet.";
export const loginPromptMessage = "Sign in to save trips and manage reservations.";
export const allStaysLabel = "All stays";
export const featuredLabel = "Featured";
export const relatedLabel = "You might also like";
export const detailBackLabel = "Back to all stays";
export const reserveLabel = "Reserve stay";
export const saveLabel = "Save";
export const shareLabel = "Share";
export const searchPlaceholder = "Where do you want to go?";
export const datePlaceholder = "Add dates";
export const guestPlaceholder = "2 guests";
export const stayTypeLabel = "Entire place";
export const freeCancellationLabel = "Free cancellation";
export const safeTripLabel = "Every stay is protected";
export const privacyNote = "By continuing, you agree to Stayfolio’s terms and privacy policy.";
export const appVersion = "1.0.0";
export const designSystem = { ink: "#152321", pine: "#1f4b42", mint: "#dcebe2", cream: "#f6f3ed", coral: "#e9785c", sand: "#ead4bd", line: "#dfe3dc" };

export default featuredStays;
