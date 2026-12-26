"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const NAV_LINKS = [
  { label: "Cabin", href: "/#cabin" },
  { label: "AI", href: "/#ai" },
  { label: "Facilities", href: "/facilities" },
  { label: "Plans", href: "/plans-and-pricing" },
  { label: "Reviews", href: "/reviews" },
  { label: "Guides", href: "/guides" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 z-40 w-full border-b border-white/[0.08] bg-[#090a0d]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="relative h-8 w-8 shrink-0">
            <Image
              src="/images/resilience-logo.png"
              alt="Resilience Reading Room"
              fill
              sizes="32px"
              className="object-contain"
              priority
            />
          </div>
          <div className="leading-tight min-w-0">
            <span className="block text-[13px] sm:text-sm font-semibold tracking-tight text-white/95 group-hover:text-white transition-colors whitespace-nowrap">
              Resilience Reading Room
            </span>
            <span className="block text-[10px] sm:text-[11px] text-white/50 whitespace-nowrap">
              Kuravankonam · 695003
            </span>
          </div>
        </Link>

        <nav
          className="hidden md:flex items-center gap-6 text-xs font-medium text-white/65"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a
            href={siteConfig.urls.whatsapp.chatUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-emerald-400 hover:bg-white/[0.04] transition-colors"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp</span>
          </a>

          <a
            href={siteConfig.urls.bookMyCabin.branchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-black hover:bg-neutral-200 transition-colors"
          >
            <span>Book Seat</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-white/[0.1] p-1.5 text-white/80 hover:text-white"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#0d0f13] px-4 py-3">
          <nav
            className="grid grid-cols-3 gap-2 text-xs font-medium text-white/80"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-2.5 py-2 hover:bg-white/[0.05] hover:text-white transition-colors"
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
            className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-300 hover:bg-emerald-500/20 transition-colors"
          >
            <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
            <span>WhatsApp {siteConfig.location.displayPhone}</span>
          </a>
        </div>
      )}
    </header>
  );
}
