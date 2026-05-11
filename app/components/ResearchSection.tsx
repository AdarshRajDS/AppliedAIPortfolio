"use client";

import { useGSAP } from "@gsap/react";
import { BookOpen, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { fadeUp } from "@/app/lib/animations";
import { gsap } from "@/app/lib/gsap";
import { publication } from "@/app/lib/research";

export default function ResearchSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const card = root.current?.querySelector(".research-card");
      if (!card) return;
      gsap.from(card, {
        ...fadeUp,
        scrollTrigger: {
          trigger: root.current!,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id="research"
      className="section-screen border-t border-black/10"
    >
      <div className="mx-auto max-w-[880px] px-6 md:px-10">
        <div className="mb-12">
          <p className="text-[10px] tracking-[0.55em] text-[#605f5f] uppercase">
            Research
          </p>
          <h2 className="font-[family-name:var(--font-display)] mt-4 text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-tight text-[#222]">
            Publication &amp; themes
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#222]/85 md:text-base">
            Neuroimaging deep learning at ISI Kolkata — rigorous evaluation,
            transfer learning, and reproducible pipelines for clinical ML.
          </p>
        </div>

        <article className="research-card rounded-2xl border border-black/10 bg-white/95 p-8 shadow-md md:p-10">
          <div className="flex flex-wrap items-center gap-4">
            <BookOpen className="size-10 text-[#02c9c9]" />
            <span className="rounded-full border border-black/10 bg-[#ffc300]/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#605f5f]">
              Springer Nature · Co-authored
            </span>
          </div>
          <p className="mt-6 text-xs font-medium uppercase tracking-[0.2em] text-[#605f5f]">
            {publication.journal} · {publication.published}
          </p>
          <p className="mt-1 text-xs text-[#222]/75">{publication.volumePages}</p>
          <h3 className="font-[family-name:var(--font-display)] mt-6 text-xl font-bold leading-snug tracking-tight text-[#222] md:text-2xl">
            {publication.title}
          </h3>
          <p className="mt-4 text-sm font-medium text-[#02c9c9]">
            {publication.context}
          </p>
          <p className="mt-4 font-mono text-xs text-[#222]/80">
            DOI:{" "}
            <a
              href={`https://doi.org/${publication.doi}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#02c9c9] underline decoration-[#02c9c9]/40 underline-offset-2 hover:decoration-[#02c9c9]"
            >
              {publication.doi}
            </a>
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {publication.themes.map((t) => (
              <span
                key={t}
                className="rounded-md border border-black/10 bg-[#fff9e6] px-3 py-1.5 text-xs text-[#222]"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4 border-t border-black/10 pt-8">
            <Link
              href={publication.springerUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-[#ffc300]/50 px-5 py-2.5 text-sm font-semibold text-[#222] transition-colors hover:bg-[#ffc300]/80"
            >
              Read on Springer Link
              <ExternalLink className="size-4 opacity-70" aria-hidden />
            </Link>
            <Link
              href={`https://doi.org/${publication.doi}`}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="inline-flex items-center gap-2 rounded-full border border-[#02c9c9]/40 bg-[#02c9c9]/10 px-5 py-2.5 text-sm font-semibold text-[#0a7a82] transition-colors hover:bg-[#02c9c9]/20"
            >
              DOI resolver
              <ExternalLink className="size-4 opacity-70" aria-hidden />
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
