import { siteConfig, type FAQItem, type PricingPlan } from "@/lib/site-config";
import type { GoogleReviewItem } from "@/lib/google-reviews";
import type { BookMyCabinSeatSummary } from "@/lib/bookmycabin";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface ReviewStats {
  rating: string;
  reviewCount: number;
}

export function buildOrganizationSchemaNode(
  plans: PricingPlan[] = siteConfig.pricing,
  includeAggregateRating = false,
  reviewStats?: ReviewStats,
  reviews?: GoogleReviewItem[],
  seatSummary?: BookMyCabinSeatSummary
) {
  const { siteUrl, bookMyCabin, google } = siteConfig.urls;
  const cleanWhatsappUrl = `https://wa.me/${siteConfig.urls.whatsapp.number.replace(/[^\d]/g, "")}`;

  const prices = plans
    .map((plan) => plan.price)
    .filter((price) => Number.isFinite(price) && price > 0);
  const minPrice = prices.length > 0 ? Math.min(...prices) : 800;
  const maxPrice = prices.length > 0 ? Math.max(...prices) : 1800;
  const priceRange =
    minPrice === maxPrice
      ? `₹${minPrice.toLocaleString("en-IN")}/month`
      : `₹${minPrice.toLocaleString("en-IN")} - ₹${maxPrice.toLocaleString("en-IN")}/month`;

  const offerAvailability =
    seatSummary && typeof seatSummary.vacantCount === "number"
      ? seatSummary.vacantCount > 0
        ? "https://schema.org/InStock"
        : "https://schema.org/PreOrder"
      : "https://schema.org/InStock";

  const node: Record<string, unknown> = {
    "@type": ["Library", "LocalBusiness", "EducationalOrganization"],
    "@id": `${siteUrl}/#organization`,
    name: siteConfig.brand.name,
    legalName: siteConfig.brand.legalName,
    alternateName: [
      "Resilience Reading Room Kuravankonam",
      "Resilience Study Hall Kowdiar",
      "Resilience Study Space Thiruvananthapuram",
      "Resilience Reading Room Thiruvananthapuram",
      "Resilience Reading Room Kerala",
      "Resilience Self-Study Library Thiruvananthapuram",
      "India's First AI Integrated Reading Room",
    ],
    description:
      "Resilience Reading Room — India's first AI integrated reading room and benchmark private study-cabin model in Kerala and India, located at Market Road, Kuravankonam, Kowdiar, Thiruvananthapuram, Kerala (695003). Deliberately sized within a 50–150 seat range (130 wooden cabins) on an above-ground floor to curb repeated walk-outs, with spacious cabins allowing members to lean back and nap in back-and-spine ergonomic chairs (without headrests), Student Partnership Programme (50–70% seat revenue share opportunity), 24/7 access, 13h AC, Bookie AI (BMC), Bookiementor (TES), ₹0.85/pg QR self-printing, and live BookMyCabin booking.",
    url: siteUrl,
    mainEntityOfPage: siteUrl,
    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}/icon-512.png`,
      width: 512,
      height: 512,
    },
    image: [
      `${siteUrl}/gallery/resilience-study-hall-aisle.jpg`,
      `${siteUrl}/gallery/resilience-cabin-storage-locker.jpg`,
      `${siteUrl}/gallery/resilience-exterior-signboard.jpg`,
    ],
    telephone: siteConfig.location.phone,
    email: siteConfig.location.email,
    priceRange,
    currenciesAccepted: "INR",
    paymentAccepted: "UPI, Bank Transfer, Online via BookMyCabin",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.location.streetAddress,
      addressLocality: `${siteConfig.location.locality}, ${siteConfig.location.postalZone}, ${siteConfig.location.city}`,
      addressRegion: siteConfig.location.state,
      postalCode: siteConfig.location.postalCode,
      addressCountry: siteConfig.location.country,
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.location.phone,
      contactType: "customer service",
      areaServed: "IN-KL",
      availableLanguage: ["English", "Malayalam"],
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.location.coordinates.latitude,
      longitude: siteConfig.location.coordinates.longitude,
    },
    hasMap: google.businessProfileUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    sameAs: [
      bookMyCabin.branchUrl,
      google.businessProfileUrl,
      cleanWhatsappUrl,
    ],
    areaServed: siteConfig.location.feederLocalities.map((loc) => ({
      "@type": "AdministrativeArea",
      name: `${loc}, Thiruvananthapuram, Kerala`,
    })),
    amenityFeature: siteConfig.attributes.map((attr) => ({
      "@type": "LocationFeatureSpecification",
      name: attr,
      value: true,
    })),
    knowsAbout: [
      "Best reading room and AI integrated study-cabin standards in India",
      "24/7 AC study hall and reading room standards in Kerala",
      "Self-study library and quiet study library standards in Thiruvananthapuram",
      "Quiet study space in Thiruvananthapuram near Kowdiar, Pattom, Palayam, Statue, Thampanoor, and Peroorkada",
      "Student Partnership Programme with 50-70% seat revenue share opportunity",
      "UPSC Civil Services exam preparation study environment",
      "Kerala Administrative Service (KAS) study cabins",
      "NEET-PG, FMGE, KPSC, CA and GATE self-study workspace",
      "Remote work quiet desk setup in Kuravankonam Kowdiar",
      "Ergonomic spine-focused study seating with recline spacing",
      "Distraction-free 50-150 seat reading room capacity design",
    ],
    potentialAction: {
      "@type": "ReserveAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: bookMyCabin.branchUrl,
        inLanguage: "en-IN",
        actionPlatform: [
          "https://schema.org/DesktopWebPlatform",
          "https://schema.org/MobileWebPlatform",
        ],
      },
      result: {
        "@type": "Reservation",
        name: "Reserve a private study cabin on BookMyCabin",
      },
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Resilience Reading Room Plans (BookMyCabin Synced)",
      itemListElement: plans.map((plan) => ({
        "@type": "Offer",
        name: plan.name,
        description: `${plan.highlight} · ${plan.billing}`,
        itemOffered: {
          "@type": "Service",
          name: `${plan.name} — ${siteConfig.brand.name}`,
          description: `${plan.highlight} · ${plan.billing}`,
        },
        price: String(plan.price),
        priceCurrency: "INR",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: String(plan.price),
          priceCurrency: "INR",
          unitText: "MONTH",
        },
        url: bookMyCabin.branchUrl,
        availability: offerAvailability,
      })),
    },
  };

  if (includeAggregateRating) {
    const ratingValue = reviewStats?.rating ?? siteConfig.location.telemetry.rating;
    const reviewCount = reviewStats?.reviewCount ?? siteConfig.location.telemetry.reviewCount;
    node.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue,
      reviewCount: String(reviewCount),
      bestRating: "5",
      worstRating: "1",
    };

    if (reviews && reviews.length > 0) {
      node.review = reviews.map((r) => ({
        "@type": "Review",
        author: {
          "@type": "Person",
          name: r.authorName,
        },
        reviewRating: {
          "@type": "Rating",
          ratingValue: String(r.rating),
          bestRating: "5",
          worstRating: "1",
        },
        reviewBody: r.text,
      }));
    }
  }

  return node;
}

export function buildWebsiteNode() {
  const { siteUrl } = siteConfig.urls;
  return {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: siteConfig.brand.name,
    inLanguage: ["en", "ml"],
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  const { siteUrl } = siteConfig.urls;
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path.startsWith("http") ? item.path : `${siteUrl}${item.path}`,
    })),
  };
}

export function buildFaqSchema(faqs: FAQItem[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildWebPageNode(
  path: string,
  name?: string,
  description?: string
) {
  const { siteUrl } = siteConfig.urls;
  const normalizedPath = path === "/" ? "" : path;
  const url = `${siteUrl}${normalizedPath}`;
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: name ?? siteConfig.brand.name,
    description:
      description ??
      "Resilience Reading Room — 24/7 AC reading room and self-study library on Market Road, Kuravankonam, Kowdiar, Thiruvananthapuram.",
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${siteUrl}/images/og-resilience.jpg`,
    },
    inLanguage: ["en", "ml"],
    dateModified: "2026-12-28",
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#organization` },
  };
}

export function buildPageGraph({
  plans = siteConfig.pricing,
  includeAggregateRating = false,
  reviewStats,
  reviews,
  seatSummary,
  pagePath = "/",
  pageTitle,
  pageDescription,
  breadcrumbs,
  faqs,
}: {
  plans?: PricingPlan[];
  includeAggregateRating?: boolean;
  reviewStats?: ReviewStats;
  reviews?: GoogleReviewItem[];
  seatSummary?: BookMyCabinSeatSummary;
  pagePath?: string;
  pageTitle?: string;
  pageDescription?: string;
  breadcrumbs?: BreadcrumbItem[];
  faqs?: FAQItem[];
}) {
  const graph: Record<string, unknown>[] = [
    buildOrganizationSchemaNode(
      plans,
      includeAggregateRating,
      reviewStats,
      reviews,
      seatSummary
    ),
    buildWebsiteNode(),
    buildWebPageNode(pagePath, pageTitle, pageDescription),
  ];

  if (breadcrumbs && breadcrumbs.length > 0) {
    graph.push(buildBreadcrumbSchema(breadcrumbs));
  }

  if (faqs && faqs.length > 0) {
    graph.push(buildFaqSchema(faqs));
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
