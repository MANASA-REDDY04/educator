"use client";

import { useState } from "react";
import { siteContent } from "@/content/siteContent";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {siteContent.faq.items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className="rounded-2xl border-2 border-[#14566B]/15 bg-white transition"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-bold text-[#14566B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14566B]"
            >
              <span>{item.question}</span>
              <span className="shrink-0 text-lg text-[#F26B5B]" aria-hidden="true">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen && (
              <div className="border-t border-[#14566B]/10 px-5 py-3.5 text-sm leading-relaxed text-[#475569]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
