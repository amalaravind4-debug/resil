/**
 * Shared design & motion tokens for the Resilience Cabin Movement Template.
 *
 * Ramp derived from Resilience Reading Room's real physical materials:
 *   - Light studio paper: #eae8e3 (matched to the walnut cabin studio shoot)
 *   - Dark espresso hall: #161513 (quiet evening study hall shadow tone)
 *   - Accent leaf green: drawn from the Resilience book-tree brand mark
 *     (#2f6619 on light paper, #72be59 on dark espresso — both >= 5.5:1 AA)
 */

export const EASE_ARCHITECTURAL = [0.22, 1, 0.36, 1] as const;

export const MOTION_DURATIONS = {
  feedback: 0.16,
  overlay: 0.22,
  enter: 0.42,
  scene: 0.65,
} as const;

export const SHOWCASE_MEDIA = {
  logo: "/showcase/resilience-logo-96.webp",
  bookieAi: "/showcase/bookie-ai-mascot-256.webp",
  bookiementor: "/showcase/bookiementor-288.webp",
  assembled: "/showcase/cabin-hero-assembled.jpg",
  exploded: "/showcase/cabin-hero-exploded.jpg",
  rear: "/showcase/cabin-rear-view.jpg",
  detail: "/showcase/cabin-detail-desk.jpg",
  evening: "/showcase/cabin-hall-evening.webp",
  /**
   * Optional Gemini Omni 1.2 Flash videos generated via:
   *   python scripts/generate-cabin-videos.py
   * Leave unset (or set to null) until the MP4 files are generated locally.
   */
  videos: {
    explodeTransition: null as string | null,
    detailPush: null as string | null,
    eveningGlide: null as string | null,
  },
} as const;

export const ORIGINAL_SEQUENCE = {
  totalFrames: 80,
  getFrameUrl: (index: number) =>
    `/resil-animation/ezgif-frame-${String(index + 1).padStart(3, "0")}.jpg`,
} as const;
