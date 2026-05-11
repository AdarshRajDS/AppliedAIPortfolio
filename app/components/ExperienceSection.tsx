"use client";

import { useGSAP } from "@gsap/react";
import clsx from "clsx";
import { useRef } from "react";
import { fadeUp } from "@/app/lib/animations";
import { experiences } from "@/app/lib/experience";
import { gsap } from "@/app/lib/gsap";

export default function ExperienceSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const rows = root.current?.querySelectorAll(".exp-row");
      if (!rows?.length) return;
      gsap.from(rows, {
        ...fadeUp,
        stagger: 0.12,
        scrollTrigger: {
          trigger: root.current!,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id="experience"
      className="section-screen border-t border-black/10"
    >
      <div className="mx-auto max-w-[900px] px-6 md:px-10">
        <div className="mb-16">
          <p className="text-[10px] tracking-[0.55em] text-[#605f5f] uppercase">
            Experience
          </p>
          <h2 className="font-[family-name:var(--font-display)] mt-4 text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-tight text-[#222]">
            Timeline
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#222]/85 md:text-base">
            Newest first — industrial AI, university assistantship, freelance
            mobile ML, Cognizant full-time (Mar 2022 — Mar 2025), and research.
          </p>
        </div>

        <div className="relative border-l border-black/15 pl-8 md:pl-12">
          {experiences.map((job) => (
            <article
              key={job.id}
              className={clsx(
                "exp-row relative pb-16 last:pb-0",
                "before:absolute before:left-[-33px] before:top-2 before:z-[1] before:size-3 before:rounded-full before:border before:border-[#02c9c9] before:bg-[#ffc300] md:before:left-[-41px]"
              )}
            >
              <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#222] md:text-2xl">
                    {job.company}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#02c9c9]">
                    {job.role}
                  </p>
                </div>
                <div className="text-[11px] tracking-[0.18em] text-[#605f5f] uppercase">
                  <span>{job.period}</span>
                  <span className="mx-2 text-black/25">·</span>
                  <span>{job.location}</span>
                </div>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-[#222]/88 md:text-base">
                {job.summary}
              </p>
              <ul className="mt-6 space-y-3">
                {job.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex gap-3 text-sm leading-relaxed text-[#222]/92 md:text-[15px]"
                  >
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-[#333]" />
                    {h}
                  </li>
                ))}
              </ul>
              {job.techNote && (
                <p className="mt-6 rounded-lg border border-black/10 bg-white/70 px-4 py-3 text-xs leading-relaxed text-[#333]">
                  <span className="font-semibold text-[#605f5f]">Tech: </span>
                  {job.techNote}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
