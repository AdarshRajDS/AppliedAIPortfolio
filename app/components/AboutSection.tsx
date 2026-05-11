"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { fadeUp } from "@/app/lib/animations";
import { gsap } from "@/app/lib/gsap";
import { PROFILE } from "@/app/lib/profile";

const EDUCATION = [
  {
    school: "Hochschule Furtwangen",
    degree: "MSc — AI & Data Science for Digital Business",
    years: "2025 — Present",
  },
  {
    school: "Heritage Institute of Technology",
    degree: "B.Tech — Computer Science",
    years: "2018 — 2022",
  },
];

const PHILOSOPHY = [
  {
    title: "Reproducibility",
    body: "Structured experiments, logging, and modular workflows — results you can trace and rebuild.",
    accent: "#02c9c9",
  },
  {
    title: "Practical AI",
    body: "Systems aligned with business and industrial constraints — deployable, not notebook-only.",
    accent: "#e9a1b9",
  },
  {
    title: "Scalability",
    body: "Pipeline thinking: reusable components, clear boundaries, and room to grow.",
    accent: "#c2d53f",
  },
  {
    title: "Research discipline",
    body: "Rigorous evaluation, explainability where it matters, and honest iteration.",
    accent: "#333333",
  },
];

export default function AboutSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const blocks = root.current?.querySelectorAll(".about-block");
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
      id="about"
      className="section-screen border-t border-black/10"
    >
      <div className="mx-auto max-w-[1100px] px-6 md:px-10">
        <div className="about-block mb-16 max-w-3xl rounded-xl border border-black/10 bg-white/90 p-8 shadow-sm md:p-10">
          <p className="text-[10px] tracking-[0.55em] text-[#605f5f] uppercase">
            About
          </p>
          <h2 className="font-[family-name:var(--font-display)] mt-5 text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-tight tracking-tight text-[#222]">
            Engineering intelligence at scale
          </h2>
          <p className="mt-8 text-base leading-relaxed text-[#222]/88 md:text-lg">
            {PROFILE.positioning}
          </p>
          <p className="mt-6 text-base leading-relaxed text-[#222]/85 md:text-lg">
            My background spans enterprise software development, industrial AI,
            ML research, and modern LLM applications — from manufacturing
            analytics and supply-chain workflows to multimodal retrieval and
            deep learning for neuroimaging. I care about clean boundaries between
            data, models, and products — so systems stay maintainable under real
            load.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {PHILOSOPHY.map((item) => (
            <div
              key={item.title}
              className="about-block rounded-xl border border-black/10 bg-white/90 p-6 shadow-sm md:p-8"
              style={{ borderLeftWidth: "4px", borderLeftColor: item.accent }}
            >
              <h3 className="font-[family-name:var(--font-display)] text-sm font-bold tracking-wide text-[#222]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#222]/85 md:text-base">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <div className="about-block mt-16 grid gap-8 rounded-xl border border-black/10 bg-white/90 p-8 shadow-sm md:grid-cols-2 md:p-10">
          <div>
            <p className="text-[10px] tracking-[0.55em] text-[#605f5f] uppercase">
              Education
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#222]/85">
              Practical, industry-aligned MSc work alongside a CS foundation from
              undergraduate engineering.
            </p>
          </div>
          <div className="space-y-8">
            {EDUCATION.map((e) => (
              <div key={e.school}>
                <p className="font-[family-name:var(--font-display)] text-lg font-bold text-[#222]">
                  {e.degree}
                </p>
                <p className="mt-1 text-sm text-[#605f5f]">{e.school}</p>
                <p className="mt-2 text-[11px] tracking-[0.25em] text-[#02c9c9] uppercase">
                  {e.years}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
