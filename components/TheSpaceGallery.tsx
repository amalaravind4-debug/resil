"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: "Study Hall" | "Cabins" | "Amenities" | "Location";
  caption: string;
  specs: string[];
}

export const REAL_INTERIOR_PHOTOS: GalleryItem[] = [
  {
    id: "study-hall-aisle",
    src: "/gallery/resilience-study-hall-aisle.jpg",
    title: "Central Study Hall",
    category: "Study Hall",
    caption: "130 numbered cabins with split AC, ceiling fans, and mesh chairs.",
    specs: ["130 Cabins", "Split AC", "LED Lighting"],
  },
  {
    id: "cabin-storage-locker",
    src: "/gallery/resilience-cabin-storage-locker.jpg",
    title: "Overhead Locker & Desk",
    category: "Cabins",
    caption: "Lockable dual-shelf locker, book ledge, 4000K LED bar, and socket.",
    specs: ["Lockable Storage", "4000K LED", "Power Socket"],
  },
  {
    id: "cabins-side-perspective",
    src: "/gallery/resilience-cabins-side-perspective.jpg",
    title: "Acoustic Privacy Wings",
    category: "Cabins",
    caption: "Side partitions block peripheral movement during long study runs.",
    specs: ["Acoustic Wings", "Numbered Grid", "CCTV"],
  },
  {
    id: "exterior-signboard",
    src: "/gallery/resilience-exterior-signboard.jpg",
    title: "Market Road Entrance",
    category: "Location",
    caption: "TC 24/1816-4, Market Road entrance (~320m from Kuravankonam Junction, Kowdiar 695003).",
    specs: ["Market Road", "PIN 695003", "2-Wheeler Parking"],
  },
  {
    id: "ro-water-purifier",
    src: "/gallery/resilience-ro-water-purifier.jpg",
    title: "RO Water & Washrooms",
    category: "Amenities",
    caption: "Filtered RO drinking water and exhaust-ventilated washrooms.",
    specs: ["RO Water", "Exhaust Fans", "Daily Cleaning"],
  },
  {
    id: "printing-scanning-station",
    src: "/gallery/resilience-printing-scanning-station.jpg",
    title: "Print & Scan Hub",
    category: "Amenities",
    caption: "Konica Minolta bizhub 195 self-service print station from ₹0.85/pg.",
    specs: ["QR Self-Print", "From ₹0.85/pg", "Copy & Scan"],
  },
];

const CATEGORIES = ["All", "Study Hall", "Cabins", "Amenities", "Location"] as const;

export default function TheSpaceGallery() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? REAL_INTERIOR_PHOTOS
      : REAL_INTERIOR_PHOTOS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="gallery"
      className="scroll-mt-16 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 border-t border-white/[0.08]"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-medium text-white/50">The Space</span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-white/95">
            Inside Resilience
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-white/60">
            On-site photos from Market Road, Kuravankonam.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg border border-white/[0.08] bg-[#111318] p-1 w-fit">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                activeCategory === cat
                  ? "bg-white/[0.12] text-white"
                  : "text-white/50 hover:text-white/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredItems.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: idx * 0.04 }}
            onClick={() => setSelectedImage(item)}
            className="group text-left flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#111318] hover:border-white/20 transition-colors"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/40">
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-center transition-opacity duration-200 group-hover:opacity-90"
              />
              <div className="absolute top-3 right-3 rounded-md bg-black/60 border border-white/[0.1] p-1.5 text-white/80 opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="h-3.5 w-3.5" />
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-mono text-emerald-400">
                  {item.category}
                </span>
                <h3 className="mt-0.5 text-sm font-semibold text-white/95">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-white/60 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedImage.title}
          >
            <motion.div
              initial={{ scale: 0.97, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="relative max-w-3xl w-full overflow-hidden rounded-xl border border-white/[0.12] bg-[#111318]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
                <div>
                  <span className="text-[11px] font-mono text-emerald-400">
                    {selectedImage.category}
                  </span>
                  <h3 className="text-base font-semibold text-white/95">
                    {selectedImage.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  className="rounded-lg border border-white/[0.1] bg-white/[0.05] p-1.5 text-white/80 hover:bg-white/[0.1]"
                  aria-label="Close photo"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative h-[50vh] sm:h-[58vh] w-full bg-black/80">
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-contain"
                />
              </div>

              <div className="border-t border-white/[0.08] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-white/70">{selectedImage.caption}</p>
                <div className="flex flex-wrap gap-1.5 shrink-0">
                  {selectedImage.specs.map((sp) => (
                    <span
                      key={sp}
                      className="rounded border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 text-[11px] font-mono text-white/70"
                    >
                      {sp}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
