"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { EASE_ARCHITECTURAL, SHOWCASE_MEDIA } from "@/components/showcase/tokens";

const NAV_LINKS = [
  { label: "Cabin", href: "#movement" },
  { label: "Standard", href: "#compare" },
  { label: "AI", href: "#ai" },
  { label: "Zones", href: "#walkthroughs" },
  { label: "Print", href: "#printing" },
  { label: "Plans", href: "#plans" },
];

export default function ShowcaseHeader() {
  const [isDark, setIsDark] = useState(false);
  const [activeHref, setActiveHref] = useState("#movement");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.slice(1));

    const updateToneAndActive = () => {
      // Query live DOM node every tick because #evening-threshold mounts via DeferredBand;
      // #movement never unmounts so checking its bottom edge is always exact!
      const hero = document.getElementById("movement");
      const nextDark = hero
        ? hero.getBoundingClientRect().bottom <= 72
        : (() => {
            const sentinel = document.getElementById("evening-threshold");
            return sentinel ? sentinel.getBoundingClientRect().top <= 72 : false;
          })();
      setIsDark((prev) => (prev === nextDark ? prev : nextDark));

      // Sync mobile/desktop browser chrome theme-color seamlessly across iOS, Android, macOS, Windows
      const targetColor = nextDark ? "#161513" : "#eae8e3";
      const themeMetas = document.querySelectorAll('meta[name="theme-color"]');
      themeMetas.forEach((meta) => {
        if (meta.getAttribute("content") !== targetColor) {
          meta.setAttribute("content", targetColor);
        }
      });

      // Track current section for subtle animated nav indicator
      let current = "#movement";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 140) {
          current = `#${id}`;
        }
      }
      setActiveHref((prev) => (prev === current ? prev : current));
    };

    updateToneAndActive();
    window.addEventListener("scroll", updateToneAndActive, { passive: true });
    window.addEventListener("resize", updateToneAndActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateToneAndActive);
      window.removeEventListener("resize", updateToneAndActive);
    };
  }, []);

  const surfaceClass = isDark
    ? "bg-[#161513]/[0.96] border-[#efe9de]/[0.08] text-[#efe9de]"
    : "bg-[#eae8e3]/[0.96] border-[#1f1b16]/[0.08] text-[#1f1b16]";

  const linkClass = isDark
    ? "text-[#b4ac9f] hover:text-[#efe9de]"
    : "text-[#564e44] hover:text-[#1f1b16]";

  const subtleClass = isDark ? "text-[#8f877b]" : "text-[#6b6257]";

  const buttonClass = isDark
    ? "bg-[#efe9de] text-[#161513] hover:bg-[#e2dacb]"
    : "bg-[#1f1b16] text-[#f2efe8] hover:bg-[#332c24]";

  const accentTextClass = isDark ? "text-[#72be59]" : "text-[#2f6619]";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 h-16 border-b transition-[background-color,border-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${surfaceClass}`}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          <div className="relative h-8 w-8 shrink-0">
            <Image
              src={SHOWCASE_MEDIA.logo}
              alt="Resilience Reading Room"
              fill
              unoptimized
              loading="eager"
              decoding="sync"
              sizes="32px"
              className="object-contain"
            />
          </div>
          <div className="leading-tight">
            <span className="block text-sm font-medium tracking-tight whitespace-nowrap">
              Resilience Reading Room
            </span>
            <span className={`block text-[12px] font-mono tabular-nums whitespace-nowrap ${subtleClass}`}>
              Kuravankonam · 695003
            </span>
          </div>
        </Link>

        <nav
          aria-label="Page navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-normal"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 transition-colors duration-150 whitespace-nowrap ${
                  isActive
                    ? isDark
                      ? "text-[#efe9de]"
                      : "text-[#1f1b16]"
                    : linkClass
                }`}
              >
                <span>{link.label}</span>
                <m.span
                  aria-hidden="true"
                  initial={false}
                  animate={{
                    scaleX: isActive ? 1 : 0,
                    opacity: isActive ? 1 : 0,
                  }}
                  transition={{ duration: 0.24, ease: EASE_ARCHITECTURAL }}
                  style={{ transformOrigin: "left center" }}
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full ${
                    isDark ? "bg-[#72be59]" : "bg-[#2f6619]"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={siteConfig.urls.whatsapp.chatUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden sm:inline-flex items-center gap-2 text-sm font-normal transition-colors duration-150 ${accentTextClass}`}
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
            <span>WhatsApp</span>
          </a>

          <a
            href={siteConfig.urls.bookMyCabin.branchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden sm:inline-flex h-9 items-center gap-1.5 rounded-lg px-4 text-sm font-medium transition-colors duration-150 active:scale-[0.98] ${buttonClass}`}
          >
            <span>Book seat</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
              isDark
                ? "border-[#efe9de]/[0.12] text-[#efe9de]"
                : "border-[#1f1b16]/[0.12] text-[#1f1b16]"
            }`}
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

      <AnimatePresence>
        {menuOpen && (
          <m.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
            className={`lg:hidden border-b px-4 py-4 ${
              isDark
                ? "bg-[#161513] border-[#efe9de]/[0.08] text-[#efe9de]"
                : "bg-[#eae8e3] border-[#1f1b16]/[0.08] text-[#1f1b16]"
            }`}
          >
            <nav className="grid grid-cols-3 gap-2 text-sm" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-lg px-3 py-2 transition-colors ${
                    isDark ? "hover:bg-[#25221e]" : "hover:bg-[#dfddd6]"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-3 pt-3 border-t border-current/10 flex items-center justify-end text-xs">
              <a
                href={siteConfig.urls.whatsapp.chatUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className={`font-medium ${accentTextClass}`}
              >
                {siteConfig.location.displayPhone}
              </a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
