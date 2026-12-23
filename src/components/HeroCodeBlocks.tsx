"use client";

import { useState } from "react";
import { siteContent } from "@/content/siteContent";

const blockColors = {
  yellow: "bg-[#F6C343] text-[#14566B] border-[#E0AD2B]",
  teal: "bg-[#14566B] text-white border-[#0E3F4F]",
  coral: "bg-[#F26B5B] text-white border-[#D95344]",
};

export function HeroCodeBlocks() {
  const { title, runLabel, resetLabel, blocks } = siteContent.hero.codeBlocksDemo;
  const [activeCount, setActiveCount] = useState<number>(blocks.length);
  const [isRunning, setIsRunning] = useState(false);

  const handleRun = () => {
    setActiveCount(blocks.length);
    setIsRunning(true);
  };

  const handleReset = () => {
    setIsRunning(false);
    setActiveCount(1);
  };

  const handleBlockClick = (index: number) => {
    setIsRunning(false);
    setActiveCount(index + 1);
  };

  return (
    <div className="rounded-3xl border-2 border-[#14566B]/15 bg-white p-5 shadow-lg">
      <div className="mb-4 flex items-center justify-between gap-2">
        <span className="text-sm font-bold text-[#14566B]">{title}</span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleRun}
            className="rounded-full bg-[#F26B5B] px-4 py-1.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#D95344] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14566B]"
          >
            {runLabel}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-full border border-[#14566B]/25 bg-[#FAF8F5] px-3 py-1.5 text-sm font-semibold text-[#14566B] transition hover:bg-[#14566B]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14566B]"
          >
            {resetLabel}
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {/* Snap-together blocks */}
        <div className="flex flex-col gap-1.5" role="group" aria-label="Code blocks">
          {blocks.map((block, index) => {
            const snapped = index < activeCount;
            return (
              <button
                key={block.id}
                type="button"
                onClick={() => handleBlockClick(index)}
                className={`relative flex items-center gap-2 rounded-xl border-b-4 px-3.5 py-2.5 text-left font-mono text-xs font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14566B] sm:text-sm ${
                  blockColors[block.color]
                } ${snapped ? "opacity-100 translate-y-0" : "opacity-45 translate-y-0.5"}`}
              >
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-white/60" aria-hidden="true" />
                <span>{block.label}</span>
              </button>
            );
          })}
        </div>

        {/* Mini animation stage */}
        <div
          className="relative flex min-h-[168px] flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-[#14566B]/20 bg-[#14566B] p-4 text-white"
          aria-live="polite"
        >
          {/* Stars */}
          <div
            className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
              isRunning ? "opacity-100" : "opacity-30"
            }`}
            aria-hidden="true"
          >
            <span className="absolute top-3 left-5 text-[#F6C343] text-sm">✦</span>
            <span className="absolute top-6 right-6 text-[#F6C343] text-lg">★</span>
            <span className="absolute bottom-5 left-8 text-[#F6C343] text-xs">✦</span>
            <span className="absolute bottom-7 right-8 text-[#F6C343] text-sm">✦</span>
          </div>

          <div
            className={`text-4xl transition-transform duration-500 ${
              isRunning ? "animate-rocket-float scale-110" : "scale-100"
            }`}
            aria-hidden="true"
          >
            🚀
          </div>

          <p className="mt-3 rounded-full bg-white/15 px-3 py-1 text-center text-xs font-bold tracking-wide text-[#F6C343]">
            {isRunning ? "Idea launched!" : "Click Run Idea to launch"}
          </p>
        </div>
      </div>
    </div>
  );
}
