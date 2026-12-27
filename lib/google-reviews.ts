import { cache } from "react";
import { siteConfig } from "@/lib/site-config";

export interface GoogleReviewItem {
  authorName: string;
  rating: number;
  relativeTime: string;
  text: string;
}

export interface GoogleReviewsLivePayload {
  source: "google_places" | "fallback";
  syncedAt: string;
  rating: string;
  reviewCount: number;
  googleMapsUrl: string;
  featuredReview: string;
  reviews: GoogleReviewItem[];
}

const DEFAULT_TEXT_QUERY =
  "Resilience Reading Room Kuravankonam Thiruvananthapuram";

/**
 * Verified public Google Maps reviews snapshot for Resilience Reading Room
 * (Kuravankonam, Thiruvananthapuram). Used when GOOGLE_PLACES_API_KEY is not
 * configured or if the Places API is temporarily unreachable.
 */
const VERIFIED_FALLBACK_REVIEWS: GoogleReviewItem[] = [
  {
    authorName: "Salma AL",
    rating: 5,
    relativeTime: "Verified Google Review",
    text: "A really nice place to sit, study and focus. The atmosphere is peaceful, the space is comfortable, and it’s a great environment for anyone looking for a distraction-free study space. Great chairs, high speed wifi, discussion rooms, spacious lockers, and the list goes on. Absolutely Best in Trivandrum. Definitely recommend!",
  },
  {
    authorName: "Venky Kg",
    rating: 5,
    relativeTime: "Verified Google Review",
    text: "I have been here for 3 months, Good infrastructure for serious aspirants!! 24 hour access, very friendly admin, saving a lot of time as self printing facility is available here. I was able to book my seat easily through bookmycabin",
  },
  {
    authorName: "Krishna M Nair",
    rating: 5,
    relativeTime: "Verified Google Review",
    text: "Great setup for serious aspirants, a peaceful atmosphere, spacious individual cabins for uninterrupted study, and 24 hour access. Highly recommended for aspirants.",
  },
];

interface PlacesApiReview {
  rating?: number;
  relativePublishTimeDescription?: string;
  text?: { text?: string };
  originalText?: { text?: string };
  authorAttribution?: { displayName?: string };
}

interface PlacesApiPlace {
  id?: string;
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: PlacesApiReview[];
}

function buildFallbackPayload(): GoogleReviewsLivePayload {
  return {
    source: "fallback",
    syncedAt: new Date().toISOString(),
    rating: siteConfig.location.telemetry.rating,
    reviewCount: siteConfig.location.telemetry.reviewCount,
    googleMapsUrl: siteConfig.urls.google.businessProfileUrl,
    featuredReview: siteConfig.location.telemetry.featuredReview,
    reviews: VERIFIED_FALLBACK_REVIEWS,
  };
}

function mapPlaceToPayload(place: PlacesApiPlace): GoogleReviewsLivePayload {
  const numericRating = Number(place.rating);
  const numericCount = Number(place.userRatingCount);

  if (
    Number.isNaN(numericRating) ||
    numericRating <= 0 ||
    Number.isNaN(numericCount) ||
    numericCount <= 0
  ) {
    return buildFallbackPayload();
  }

  const parsedReviews: GoogleReviewItem[] = Array.isArray(place.reviews)
    ? place.reviews
        .map((r) => ({
          authorName: r.authorAttribution?.displayName?.trim() || "Google Reviewer",
          rating: Math.round(Number(r.rating) || 5),
          relativeTime:
            r.relativePublishTimeDescription?.trim() || "Google Review",
          text: (r.text?.text || r.originalText?.text || "").trim(),
        }))
        .filter((r) => r.text.length > 0)
        .slice(0, 5)
    : [];

  const topFiveStar = parsedReviews.find((r) => r.rating >= 5);

  return {
    source: "google_places",
    syncedAt: new Date().toISOString(),
    rating: numericRating.toFixed(1),
    reviewCount: Math.round(numericCount),
    googleMapsUrl:
      place.googleMapsUri || siteConfig.urls.google.businessProfileUrl,
    featuredReview:
      topFiveStar?.text || siteConfig.location.telemetry.featuredReview,
    reviews:
      parsedReviews.length > 0 ? parsedReviews : VERIFIED_FALLBACK_REVIEWS,
  };
}

async function fetchGoogleReviewsLiveUncached(): Promise<GoogleReviewsLivePayload> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
  const placeId = process.env.GOOGLE_PLACE_ID?.trim();

  if (!apiKey) {
    return buildFallbackPayload();
  }

  try {
    let place: PlacesApiPlace | undefined;

    if (placeId) {
      const res = await fetch(
        `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
        {
          headers: {
            Accept: "application/json",
            "X-Goog-Api-Key": apiKey,
            "X-Goog-FieldMask": "id,rating,userRatingCount,reviews,googleMapsUri",
          },
          next: { revalidate: 3600 },
          signal: AbortSignal.timeout(2000),
        }
      );

      if (!res.ok) {
        throw new Error(`Google Places Details returned HTTP ${res.status}`);
      }

      place = (await res.json()) as PlacesApiPlace;
    } else {
      const res = await fetch(
        "https://places.googleapis.com/v1/places:searchText",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            "X-Goog-Api-Key": apiKey,
            "X-Goog-FieldMask":
              "places.id,places.rating,places.userRatingCount,places.reviews,places.googleMapsUri",
          },
          body: JSON.stringify({
            textQuery: DEFAULT_TEXT_QUERY,
            maxResultCount: 1,
          }),
          next: { revalidate: 3600 },
          signal: AbortSignal.timeout(2000),
        }
      );

      if (!res.ok) {
        throw new Error(`Google Places Text Search returned HTTP ${res.status}`);
      }

      const data = (await res.json()) as { places?: PlacesApiPlace[] };
      place = data.places?.[0];
    }

    if (!place) {
      return buildFallbackPayload();
    }

    return mapPlaceToPayload(place);
  } catch (err) {
    console.warn("[google-reviews] Places API fetch failed, using fallback:", err);
    return buildFallbackPayload();
  }
}

export const fetchGoogleReviewsLive = cache(fetchGoogleReviewsLiveUncached);
