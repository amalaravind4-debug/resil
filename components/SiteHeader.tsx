"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { SHOWCASE_MEDIA } from "@/components/showcase/tokens";

const NAV_LINKS = [
  { label: "Cabin", href: "/#movement" },
  { label: "AI", href: "/#ai" },
  { label: "Facilities", href: "/facilities" },
  { label: "Plans", href: "/plans-and-pricing" },
  { label: "Reviews", href: "/reviews" },
  { label: "Guides", href: "/guides" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 z-40 w-full border-b border-[#efe9de]/[0.08] bg-[#161513]/[0.96] backdrop-blur-md text-[#efe9de]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="relative h-8 w-8 shrink-0">
            <Image
              src={SHOWCASE_MEDIA.logo}
              alt="Resilience Reading Room"
              fill
              unoptimized
              sizes="32px"
              className="object-contain"
            />
          </div>
          <div className="leading-tight min-w-0">
            <span className="block text-[13px] sm:text-sm font-medium tracking-tight text-[#efe9de] whitespace-nowrap">
              Resilience Reading Room
            </span>
            <span className="block text-[11px] font-mono text-[#8f877b] whitespace-nowrap">
              Kuravankonam · 695003
            </span>
          </div>
        </Link>

        <nav
          className="hidden md:flex items-center gap-6 text-sm font-normal text-[#b4ac9f]"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-[#efe9de] transition-colors whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={siteConfig.urls.whatsapp.chatUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-normal text-[#72be59] hover:text-[#8fd178] transition-colors"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
            <span>WhatsApp</span>
          </a>

          <a
            href={siteConfig.urls.bookMyCabin.branchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#efe9de] px-3.5 text-xs sm:text-sm font-medium text-[#161513] hover:bg-[#e2dacb] transition-colors active:scale-[0.98]"
          >
            <span>Book seat</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-lg border border-[#efe9de]/[0.12] text-[#efe9de]"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-[#efe9de]/[0.08] bg-[#161513] px-4 py-3">
          <nav
            className="grid grid-cols-3 gap-2 text-xs font-medium text-[#efe9de]/85"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2.5 py-2 hover:bg-[#25221e] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <a
            href={siteConfig.urls.whatsapp.chatUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#72be59]/30 bg-[#72be59]/10 px-3 py-2 text-xs font-medium text-[#8fd178] hover:bg-[#72be59]/15 transition-colors"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#72be59]" strokeWidth={1.5} />
            <span>WhatsApp {siteConfig.location.displayPhone}</span>
          </a>
        </div>
      )}
    </header>
  );
}
