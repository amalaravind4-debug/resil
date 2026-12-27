export interface Facility {
  id: string;
  title: string;
  detail: string;
  iconName: "wind" | "clock" | "wifi" | "droplets" | "users" | "heart";
}

export interface PricingPlan {
  id: string;
  name: string;
  badge?: string;
  price: number;
  cycle: string;
  billing: string;
  deposit: number;
  highlight: string;
  ctaText: string;
  isPopular?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ReadingRoomComparison {
  name: string;
  pinLabel: string;
  hoursAndAc: string;
  hasLiveMap: boolean;
  liveMapLabel: string;
  hygieneAndAir: string;
  flexiPass: string;
  isResilience?: boolean;
}

export interface TransitHub {
  area: string;
  time: string;
}

export const siteConfig = {
  brand: {
    name: "Resilience Reading Room",
    legalName: "Resilience Reading Room",
    tagline: "FOCUS. DISCIPLINE. SUCCESS.",
    subtagline:
      "24/7 quiet study space in Kuravankonam, Kowdiar, Thiruvananthapuram with 13-hour daily AC (8:30 AM – 9:30 PM).",
  },

  urls: {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://resiliencereadingroom.in",
    bookMyCabin: {
      baseUrl: "https://bookmycabin.in",
      branchUrl: "https://bookmycabin.in/rooms/resilience-reading-room-kuravankonam",
      roomId: "resilience-reading-room-kuravankonam",
    },
    google: {
      businessProfileUrl:
        "https://maps.google.com/?q=Resilience+Reading+Room+Kuravankonam+Thiruvananthapuram",
      mapsDirectionUrl:
        "https://www.google.com/maps/dir/?api=1&destination=Resilience+Reading+Room+Kuravankonam+Thiruvananthapuram",
    },
    whatsapp: {
      number: "+918281208267",
      display: "+91 82812 08267",
      chatUrl:
        "https://wa.me/918281208267?text=Hi%20Resilience%20Reading%20Room%2C%20I%20would%20like%20to%20inquire%20about%20cabin%20availability%20and%20plans",
    },
  },

  location: {
    branchName: "Resilience Reading Room — Kuravankonam",
    addressLine1: "TC 24/1816-4, Market Road, Kuravankonam",
    streetAddress: "TC 24/1816-4, Market Road, Kuravankonam",
    landmark: "~320m from Kuravankonam Junction, Kowdiar P.O.",
    locality: "Kuravankonam",
    postalZone: "Kowdiar P.O.",
    city: "Thiruvananthapuram",
    state: "Kerala",
    postalCode: "695003",
    country: "IN",
    fullAddressDisplay:
      "TC 24/1816-4, Market Road, Kuravankonam, Kowdiar P.O., Thiruvananthapuram, Kerala 695003",
    coordinates: {
      latitude: 8.525861,
      longitude: 76.954972,
    },
    phone: "+918281208267",
    displayPhone: "+91 82812 08267",
    email: "resiliencereadingroom@gmail.com",
    operatingHours: {
      display: "Open 24/7 · AC: 8:30 AM – 9:30 PM (13 hrs)",
      acWindow: "8:30 AM – 9:30 PM",
      is24Hours: true,
    },
    telemetry: {
      totalSeats: 130,
      rating: "4.9",
      reviewCount: 38,
      featuredReview:
        "The best study cabin space in Trivandrum. Complete silence, reliable AC, and personal power sockets.",
    },
    feederLocalities: [
      "Kuravankonam",
      "Kowdiar",
      "Parambikonam",
      "Marappalam",
      "Plammoodu",
      "Pattom",
      "Ambalamukku",
      "Peroorkada",
      "Murinjapalam",
      "Medical College",
      "Kumarapuram",
      "Akkulam",
      "Vazhuthacaud",
      "Vellayambalam",
      "Nanthankode",
      "Muttada",
      "Kesavadasapuram",
      "Ulloor",
      "PMG",
      "Palayam",
      "Statue",
      "Thampanoor",
      "Sasthamangalam",
    ],
  },

  transitHubs: [
    { area: "Kuravankonam Junction & Market Road", time: "~320m walk" },
    { area: "Ambalamukku & Muttada", time: "4 min" },
    { area: "Pattom & Plammoodu", time: "5 min" },
    { area: "PMG & Nanthankode", time: "6 min" },
    { area: "Kesavadasapuram & Ulloor", time: "7 min" },
    { area: "Vellayambalam & Sasthamangalam", time: "8 min" },
  ] as TransitHub[],

  extendedCorridors: [
    {
      area: "Parambikonam (Parambukonam)",
      distance: "~1–1.5 km",
      route: "Adjacent Kuravankonam–Vayalikada–Kowdiar residential sector",
      fit: "Walk or short ride directly to Market Road without main-junction traffic",
    },
    {
      area: "Marappalam",
      distance: "~1.5–2 km",
      route: "Via Marappalam–Pattom / Plammoodu–Kuravankonam link (~5 min)",
      fit: "Ideal for aspirants living near Marappalam seeking 24/7 quiet cabins & AC",
    },
    {
      area: "Peroorkada",
      distance: "~3 km",
      route: "Via Ambalamukku–Peroorkada Road (~7–10 min)",
      fit: "North Trivandrum students commuting past Ambalamukku with 2-wheeler parking",
    },
    {
      area: "Murinjapalam",
      distance: "~3 km",
      route: "Via Pattom / Kumarapuram–Murinjapalam corridor (~8–10 min)",
      fit: "NEET-PG, medical, and library aspirants needing late-night 24/7 cabin access",
    },
    {
      area: "Palayam & Statue",
      distance: "~4.5–5 km",
      route: "Via Nanthankode & Museum / LMS (~10–12 min)",
      fit: "Secretariat, KAS, UPSC & KPSC aspirants moving from busy halls to fixed cabins",
    },
    {
      area: "Thampanoor (Central Station & KSRTC)",
      distance: "~6 km",
      route: "Via Palayam, Statue & Ayurveda College (~15 min)",
      fit: "Outstation aspirants arriving by rail or KSRTC looking for a dedicated study desk",
    },
  ],

  attributes: [
    "24/7 Access",
    "13-Hour AC (8:30 AM – 9:30 PM)",
    "Free Dual-Band Fiber Wi-Fi",
    "Separate Discussion, Dining & Prayer Rooms",
    "RO Purified Drinking Water",
    "Exhaust-Ventilated Washrooms",
    "On-Site Printing & Scanning",
    "Two-Wheeler Parking",
    "Back & Spine Ergonomic Chairs (Recline-Friendly, No Headrest)",
    "Spacious Cabins for Brief Study Naps",
    "Above-Ground Hall (Fewer Outside Breaks)",
    "50–150 Seat Distraction-Free Standard (130 Cabins)",
  ],

  facilities: [
    {
      id: "ac",
      title: "13-Hour AC",
      detail: "8:30 AM – 9:30 PM daily across all 130 cabins",
      iconName: "wind",
    },
    {
      id: "access",
      title: "24/7 Open & Backup",
      detail: "Open all days with silent inverter backup",
      iconName: "clock",
    },
    {
      id: "tech",
      title: "Fiber Wi-Fi & Desk Socket",
      detail: "Dual-band Wi-Fi, 4000K LED bar, surge socket",
      iconName: "wifi",
    },
    {
      id: "hygiene",
      title: "RO Water & Washrooms",
      detail: "Multi-stage RO and exhaust-ventilated restrooms",
      iconName: "droplets",
    },
    {
      id: "prayer",
      title: "Prayer Room & Parking",
      detail: "Separate quiet prayer room and 2-wheeler parking",
      iconName: "heart",
    },
    {
      id: "cabins",
      title: "Spacious Ergonomic Cabins",
      detail: "Capped at 130 seats (50–150 max) above ground; lean back & nap in spine-focused chairs",
      iconName: "users",
    },
  ] as Facility[],

  pricing: [
    {
      id: "monthly-seat",
      name: "Monthly Seat",
      badge: "Dedicated Cabin",
      price: 1800,
      cycle: "/mo",
      billing: "Billed monthly · ₹500 deposit",
      deposit: 500,
      highlight: "Fixed cabin · Lockable locker",
      ctaText: "Book Monthly",
    },
    {
      id: "super-saver",
      name: "Super Saver",
      badge: "Save ₹600 · Quarterly",
      price: 1600,
      cycle: "/mo",
      billing: "₹4,800 / 3 mo · ₹500 deposit",
      deposit: 500,
      highlight: "90-day lock · Best monthly value",
      ctaText: "Book Super Saver",
      isPopular: true,
    },
    {
      id: "monthly-temporary-pass",
      name: "Monthly Temporary Pass",
      badge: "Full Day Flexible",
      price: 1200,
      cycle: "/mo",
      billing: "24h full-day · No deposit · ₹250 admission fee",
      deposit: 0,
      highlight: "Full-day entry · Flexible desk",
      ctaText: "View on BookMyCabin",
    },
    {
      id: "four-hour-daily-pass",
      name: "4-Hour Daily Pass",
      badge: "Daily Shift Pass",
      price: 800,
      cycle: "/mo",
      billing: "4 hrs/day · ₹250 deposit",
      deposit: 250,
      highlight: "4-hour daily AC & Wi-Fi access",
      ctaText: "View on BookMyCabin",
    },
  ] as PricingPlan[],

  flexiPlan: {
    name: "4-Hour Daily Pass",
    price: 800,
    cycle: "/mo",
    detail: "4 hours a day for a month · ₹250 refundable deposit · AC & Wi-Fi included",
    ctaText: "Select 4-Hr Pass",
  },

  readingRoomComparison: [
    {
      name: "Resilience Reading Room",
      pinLabel: "Kowdiar · 695003",
      hoursAndAc: "24/7 · 13h AC (8:30 AM–9:30 PM)",
      hasLiveMap: true,
      liveMapLabel: "130 seats (BookMyCabin)",
      hygieneAndAir: "Exhaust-ventilated",
      flexiPass: "₹800/mo (4h)",
      isResilience: true,
    },
    {
      name: "Reading Room A",
      pinLabel: "PIN 695003",
      hoursAndAc: "5 AM–10 PM · Partial AC",
      hasLiveMap: false,
      liveMapLabel: "None",
      hygieneAndAir: "Standard fixtures",
      flexiPass: "Monthly only",
    },
    {
      name: "Reading Room B",
      pinLabel: "PIN 695004",
      hoursAndAc: "7 AM–10 PM · Daytime",
      hasLiveMap: false,
      liveMapLabel: "None",
      hygieneAndAir: "Minimal ventilation",
      flexiPass: "Fixed slots",
    },
    {
      name: "Reading Room C",
      pinLabel: "PIN 695003",
      hoursAndAc: "24/7 · 9h AC (9 AM–6 PM)",
      hasLiveMap: false,
      liveMapLabel: "None",
      hygieneAndAir: "Standard fixtures",
      flexiPass: "Fixed monthly",
    },
    {
      name: "Reading Room D",
      pinLabel: "PIN 695033 · Outside Kowdiar",
      hoursAndAc: "Daytime only",
      hasLiveMap: false,
      liveMapLabel: "None",
      hygieneAndAir: "Standard fixtures",
      flexiPass: "Fixed fee",
    },
  ] as ReadingRoomComparison[],

  faqs: [
    {
      question: "Why just 130 cabins?",
      answer:
        "We needed to ensure that students will not get distracted, and our study spaces—affiliated or future ones we plan—will have only a range of 50–150 seats, which we feel is ideal for a distraction-free environment.",
    },
    {
      question: "What chair should students choose for long hours—back & spine support or a headrest?",
      answer:
        "For long 10–14 hour daily study sessions, choose an ergonomic chair focused on lumbar back and spine support rather than a headrest, keeping posture aligned while reading and writing upright. Combined with spacious cabins, you can still lean back comfortably for a quick nap—which is why all 130 cabins at Resilience Reading Room follow this spine-focused ergonomic standard.",
    },
    {
      question: "How much cabin spacing and depth should a good reading room provide?",
      answer:
        "Cramped desks force upright stiffness when the chair hits the aisle partition. Ideal cabins give enough clearance behind each ergonomic chair so you can lean back comfortably and take a brief nap between sessions—a spacing standard built into every one of our 130 cabins at Resilience Reading Room, Kuravankonam.",
    },
    {
      question: "Should aspirants choose a ground-floor or above-ground study hall? Why not ground floor?",
      answer:
        "Aspirants on a ground floor often lose deep momentum due to the tendency to go outside again and again. An above-ground study floor—as used at Resilience Reading Room—naturally reduces frequent walk-outs so longer study sessions stay unbroken.",
    },
    {
      question: "What are the opening and AC hours?",
      answer:
        "Open 24/7 all year. Air conditioning runs 13 hours daily from 8:30 AM to 9:30 PM.",
    },
    {
      question: "What plans and prices are available?",
      answer:
        "Synced live with BookMyCabin: 4-Hour Daily Pass (₹800/mo, ₹250 deposit), Monthly Temporary Pass (₹1,200/mo, no deposit · ₹250 admission fee), Monthly Seat (₹1,800/mo, ₹500 deposit), and Super Saver Quarterly (₹4,800 for 3 months / ₹1,600 per mo, ₹500 deposit).",
    },
    {
      question: "How far is Resilience Reading Room from Kuravankonam Junction and Kowdiar?",
      answer:
        "Located at TC 24/1816-4, Market Road, Kuravankonam, Resilience sits approximately 320m from Kuravankonam Junction and within walking distance of student hostels and exam coaching clusters in Kowdiar 695003.",
    },
    {
      question: "How do I book a seat or join the waitlist?",
      answer:
        "Pick an open seat directly on the live BookMyCabin seat map, join the online waitlist, or message +91 82812 08267 on WhatsApp.",
    },
    {
      question: "Where is Resilience Reading Room located?",
      answer:
        "TC 24/1816-4, Market Road, Kuravankonam, Kowdiar P.O., Thiruvananthapuram, Kerala 695003 (~320m from Kuravankonam Junction).",
    },
    {
      question: "What comes with each cabin, and are laptops supported?",
      answer:
        "Yes, laptops and online lectures are fully supported. Each cabin includes acoustic side wings, lockable overhead storage, a 4000K LED task light, personal power socket, dual-band fiber Wi-Fi, RO water, exhaust-ventilated washrooms, and 2-wheeler parking.",
    },
    {
      question: "How does self-service QR printing work?",
      answer:
        "Connect to Resilience Wi-Fi, scan the QR at the Konica Minolta bizhub 195 station, upload PDF/JPEG files, and pay via UPI. Rates start at ₹0.85/page (most affordable in the region).",
    },
    {
      question: "Are discussion, dining, and prayer spaces separate?",
      answer:
        "Yes. The discussion room (with dedicated router Wi-Fi and table plugs), closed-door dining space, and quiet prayer room are partitioned outside the silent study hall.",
    },
    {
      question: "കുറവൻകോണം റെസിലിയൻസ് റീഡിംഗ് റൂമിലെ ഫീസും സമയവും എന്താണ്? (Timings & fees in Malayalam)",
      answer:
        "Resilience Reading Room Market Road Kuravankonam 24/7 തുറന്നിരിക്കുന്നു. രാവിലെ 8:30 മുതൽ രാത്രി 9:30 വരെ (13 മണിക്കൂർ) AC സൗകര്യമുണ്ട്. 4-Hour Daily Pass ₹800/മാസം, Monthly Temporary Pass ₹1,200/മാസം, Monthly Dedicated Cabin ₹1,800/മാസം, Super Saver (3 മാസം) ₹4,800 എന്നിങ്ങനെയാണ് നിരക്കുകൾ.",
    },
  ] as FAQItem[],
};
