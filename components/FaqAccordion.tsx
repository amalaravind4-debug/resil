"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FAQItem } from "@/lib/site-config";

export default function FaqAccordion({ items }: { items: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mt-6 divide-y divide-[#efe9de]/[0.08] border-y border-[#efe9de]/[0.08]">
      {items.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={faq.question}>
            <button
              type="button"
              onClick={() => setOpenIndex((prev) => (prev === index ? null : index))}
              className="flex w-full items-center justify-between rounded-lg px-2 -mx-2 py-4 text-left text-xs sm:text-sm font-medium text-white/90 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/30 transition-colors"
              aria-expanded={isOpen}
            >
              <span className="pr-4">{faq.question}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-white/40 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[#72be59]" : ""
                }`}
              />
            </button>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-4 text-xs sm:text-sm text-white/65 leading-relaxed pr-6">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
