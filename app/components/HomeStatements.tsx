"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { homeStatements, themeTitleColor } from "@/app/lib/statements";
import { PROFILE } from "@/app/lib/profile";

const INTERVAL_MS = 6500;

export default function HomeStatements() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = homeStatements.length;
  const current = homeStatements[index];
  const titleColor = themeTitleColor[current.theme];

  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + total) % total),
    [total]
  );

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(next, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused, next]);

  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] flex-col items-center justify-center px-5 pb-28 pt-28 md:px-10"
    >
      <div className="absolute left-6 top-24 md:left-10">
        <p className="text-[10px] tracking-[0.45em] text-[#222]/55 uppercase">
          {PROFILE.name}
        </p>
        <p className="mt-3 max-w-[min(90vw,22rem)] text-sm font-medium leading-snug text-[#222]/80 md:max-w-md md:text-base">
          {PROFILE.headline}
        </p>
      </div>

      <div className="relative mx-auto w-full max-w-3xl">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.title + index}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="rounded-lg border border-black/10 bg-white/95 px-8 py-10 shadow-[0_12px_40px_rgba(0,0,0,0.12)] md:px-12 md:py-12"
          >
            <h1
              className="text-[clamp(2rem,7vw,3.75rem)] font-bold leading-[1.05] tracking-tight"
              style={{ color: titleColor }}
            >
              {current.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[#222] md:text-xl">
              {current.description}
            </p>
            <div className="mt-10">
              {current.external ? (
                <a
                  href={current.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover
                  className="inline-flex items-center gap-2 border-b-2 border-[#222] pb-1 text-sm font-semibold uppercase tracking-[0.2em] text-[#222] transition-opacity hover:opacity-70"
                >
                  Learn more
                </a>
              ) : (
                <Link
                  href={current.href}
                  data-cursor-hover
                  className="inline-flex items-center gap-2 border-b-2 border-[#222] pb-1 text-sm font-semibold uppercase tracking-[0.2em] text-[#222] transition-opacity hover:opacity-70"
                >
                  Learn more
                </Link>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex items-center justify-between gap-4">
          <button
            type="button"
            aria-label="Previous statement"
            onClick={() => {
              prev();
              setPaused(true);
            }}
            className="flex size-11 items-center justify-center rounded-full border border-[#222]/20 bg-white/80 text-[#222] shadow-sm transition-colors hover:bg-white"
          >
            <ChevronLeft className="size-6" />
          </button>

          <div className="flex flex-wrap justify-center gap-2">
            {homeStatements.map((s, i) => (
              <button
                key={s.title + i}
                type="button"
                aria-label={`Statement ${i + 1}`}
                aria-current={i === index}
                onClick={() => {
                  setIndex(i);
                  setPaused(true);
                }}
                className="size-2.5 rounded-full transition-transform"
                style={{
                  backgroundColor:
                    i === index ? "#222" : "rgba(34,34,34,0.25)",
                  transform: i === index ? "scale(1.25)" : "scale(1)",
                }}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Next statement"
            onClick={() => {
              next();
              setPaused(true);
            }}
            className="flex size-11 items-center justify-center rounded-full border border-[#222]/20 bg-white/80 text-[#222] shadow-sm transition-colors hover:bg-white"
          >
            <ChevronRight className="size-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
