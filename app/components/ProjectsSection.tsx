"use client";

import { useGSAP } from "@gsap/react";
import { Database, ExternalLink, Layers, Network, Workflow } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { fadeUp } from "@/app/lib/animations";
import { gsap } from "@/app/lib/gsap";
import { projects } from "@/app/lib/projects";

export default function ProjectsSection() {
  const root = useRef<HTMLElement>(null);
  const flagship = projects.find((p) => p.flagship);
  const others = projects.filter((p) => !p.flagship);

  useGSAP(
    () => {
      const blocks = root.current?.querySelectorAll(".project-block");
      if (!blocks?.length) return;
      gsap.from(blocks, {
        ...fadeUp,
        stagger: 0.1,
        scrollTrigger: {
          trigger: root.current!,
          start: "top 78%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id="projects"
      className="section-screen border-t border-black/10"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="mb-20 max-w-2xl">
          <p className="text-[10px] tracking-[0.55em] text-[#605f5f] uppercase">
            Projects
          </p>
          <h2 className="font-[family-name:var(--font-display)] mt-4 text-[clamp(1.75rem,4vw,2.75rem)] font-bold tracking-tight text-[#222]">
            Systems &amp; case studies
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-[#222]/85 md:text-base">
            Thesis-first: multimodal RAG, 3D anatomy grounding, and rigorous
            evaluation — plus data engineering and applied CV work.
          </p>
        </div>

        {flagship && (
          <article className="project-block relative mb-24 overflow-hidden rounded-2xl border border-black/10 bg-white/95 p-8 shadow-md md:p-12">
            <div className="pointer-events-none absolute right-0 top-0 opacity-[0.06]">
              <Network className="size-[min(40vw,320px)] text-[#02c9c9]" />
            </div>

            <div className="relative mb-10 lg:max-w-[85%]">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#02c9c9]/35 bg-[#02c9c9]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#02a8b0]">
                Thesis · Flagship
              </span>
              <h3 className="font-[family-name:var(--font-display)] mt-6 text-3xl font-bold tracking-tight text-[#222] md:text-[2.35rem] md:leading-[1.1]">
                {flagship.title}
              </h3>
              <p className="mt-3 text-sm font-semibold text-[#02c9c9]">
                {flagship.subtitle}
              </p>
              <p className="mt-8 text-base leading-relaxed text-[#222]/90 md:text-lg">
                {flagship.challenge}
              </p>
            </div>

            {flagship.thesis && (
              <div className="relative mb-12 rounded-xl border border-black/10 bg-[#fffdf8] p-6 md:p-8">
                <h4 className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#605f5f]">
                  What the system does
                </h4>
                <ul className="mt-5 space-y-4">
                  {flagship.thesis.capabilities.map((line) => (
                    <li
                      key={line}
                      className="flex gap-3 text-sm leading-relaxed text-[#222] md:text-[15px]"
                    >
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#02c9c9]" />
                      {line}
                    </li>
                  ))}
                </ul>

                <div className="mt-10 space-y-6 border-t border-black/10 pt-8">
                  <div>
                    <h4 className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#605f5f]">
                      Why this matters for research
                    </h4>
                    <p className="mt-4 text-sm leading-relaxed text-[#222]/88 md:text-[15px]">
                      {flagship.thesis.researchWhy}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#605f5f]">
                      Tech &amp; rigor
                    </h4>
                    <p className="mt-4 text-sm leading-relaxed text-[#222]/88 md:text-[15px]">
                      {flagship.thesis.rigor}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#605f5f]">
                      What I&apos;m taking away
                    </h4>
                    <p className="mt-4 text-sm leading-relaxed text-[#222]/88 md:text-[15px]">
                      {flagship.thesis.takeaway}
                    </p>
                  </div>
                  {flagship.thesis.connect && (
                    <p className="text-sm italic leading-relaxed text-[#222]/75">
                      {flagship.thesis.connect}
                    </p>
                  )}
                  {flagship.thesis.hashtags &&
                    flagship.thesis.hashtags.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-2">
                        {flagship.thesis.hashtags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-black/10 bg-[#ffc300]/35 px-2.5 py-1 text-[11px] font-medium text-[#333]"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                </div>
              </div>
            )}

            <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
              <div className="space-y-6 rounded-xl border border-black/10 bg-[#fff9e6]/90 p-6 md:p-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#605f5f]">
                  How it fits together (high level)
                </p>
                <ul className="space-y-5">
                  {flagship.architecture.map((step, i) => (
                    <li
                      key={step}
                      className="flex gap-4 text-sm leading-snug text-[#222] md:text-[15px]"
                    >
                      <span className="font-mono text-xs text-[#02c9c9]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {step}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-8">
                <div className="rounded-xl border border-black/10 bg-white p-6 md:p-8">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#605f5f]">
                    Evaluation &amp; engineering outcomes
                  </p>
                  <ul className="mt-5 space-y-4 text-sm leading-relaxed text-[#222]/88">
                    {flagship.outcomes.map((o) => (
                      <li key={o} className="flex gap-3">
                        <Workflow className="mt-0.5 size-4 shrink-0 text-[#02c9c9]" />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#605f5f]">
                    Stack highlights
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {flagship.technologies.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-black/10 bg-[#ffc300]/40 px-3 py-1 text-xs font-medium text-[#222]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        )}

        <div className="grid gap-8 md:grid-cols-2">
          {others.map((p) => (
            <article
              key={p.slug}
              className="project-block group flex flex-col rounded-xl border border-black/10 bg-white/95 p-8 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#222] md:text-2xl">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#02c9c9]">
                    {p.subtitle}
                  </p>
                </div>
                <Layers className="size-8 shrink-0 text-black/15 transition-colors group-hover:text-[#02c9c9]/60" />
              </div>
              <p className="mt-6 flex-1 text-sm leading-relaxed text-[#222]/85">
                {p.challenge}
              </p>
              <ul className="mt-6 space-y-2 border-t border-black/10 pt-6 text-xs text-[#222]/75">
                {p.architecture.slice(0, 3).map((a) => (
                  <li key={a} className="flex gap-2">
                    <Database className="size-3.5 shrink-0 text-[#02c9c9]" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-2">
                {p.technologies.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-black/10 bg-[#ffc300]/25 px-2 py-0.5 text-[11px] text-[#333]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              {p.externalLinks && p.externalLinks.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-3 border-t border-black/10 pt-6">
                  {p.externalLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor-hover
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0a7a82] underline decoration-[#02c9c9]/40 underline-offset-4 hover:decoration-[#02c9c9]"
                    >
                      {link.label}
                      <ExternalLink className="size-3.5 opacity-70" aria-hidden />
                    </Link>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
