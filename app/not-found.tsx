import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const RECOVERY_LINKS = [
  { href: "/plans-and-pricing", label: "Plans & live pricing" },
  { href: "/facilities", label: "Facilities & cabin specs" },
  { href: "/guides", label: "Trivandrum study guides" },
];

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#161513] text-[#efe9de] flex flex-col justify-between p-6 sm:p-12">
      <header className="mx-auto w-full max-w-6xl">
        <Link href="/" className="inline-flex items-center gap-3 group">
          <div className="relative h-8 w-8 shrink-0">
            <Image
              src="/showcase/resilience-logo-96.webp"
              alt="Resilience Reading Room"
              fill
              unoptimized
              sizes="32px"
              className="object-contain"
            />
          </div>
          <div>
            <span className="block text-sm font-medium tracking-tight text-[#efe9de]">
              {siteConfig.brand.name}
            </span>
            <span className="block text-[12px] font-mono text-[#8f877b] tabular-nums">
              Kuravankonam, Kowdiar · 695003
            </span>
          </div>
        </Link>
      </header>

      <main className="mx-auto w-full max-w-lg py-16 space-y-6">
        <div className="space-y-3 text-center">
          <p className="text-[12px] font-mono text-[#72be59] tabular-nums">
            404 · Page not found
          </p>
          <h1 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-[#efe9de]">
            We couldn&apos;t find that page
          </h1>
          <p className="text-sm text-[#b4ac9f] leading-relaxed">
            The study guide or route you opened may have moved. Head back to the homepage or jump directly to plans, facilities, or Trivandrum guides.
          </p>
        </div>

        <div className="flex justify-center">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#efe9de] px-5 text-sm font-medium text-[#161513] hover:bg-[#e2dacb] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            <span>Back to homepage</span>
          </Link>
        </div>

        <nav
          aria-label="Helpful pages"
          className="rounded-2xl border border-[#efe9de]/[0.08] bg-[#1c1a18] divide-y divide-[#efe9de]/[0.08]"
        >
          {RECOVERY_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center justify-between gap-4 px-5 py-3.5 text-sm text-[#efe9de] hover:bg-[#25221e] transition-colors"
            >
              <span>{item.label}</span>
              <ArrowRight
                className="h-4 w-4 text-[#8f877b] group-hover:text-[#72be59] transition-colors"
                strokeWidth={1.5}
              />
            </Link>
          ))}
        </nav>
      </main>

      <footer className="text-center text-[12px] text-[#8f877b]">
        &copy; {new Date().getFullYear()} {siteConfig.brand.name} ·{" "}
        {siteConfig.location.fullAddressDisplay}
      </footer>
    </div>
  );
}
