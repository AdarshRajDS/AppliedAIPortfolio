"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { fadeUp } from "@/app/lib/animations";
import { gsap } from "@/app/lib/gsap";
import { skillCategories } from "@/app/lib/skills-data";

export default function SkillsSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cols = root.current?.querySelectorAll(".skill-col");
      if (!cols?.length) return;
      gsap.from(cols, {
        ...fadeUp,
        stagger: 0.08,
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
      id="skills"
      className="section-screen border-t border-black/10"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="mb-16 max-w-2xl">
          <p className="text-[10px] tracking-[0.55em] text-[#605f5f] uppercase">
            Expertise
          </p>
          <h2 className="font-[family-name:var(--font-display)] mt-4 text-[clamp(1.75rem,4vw,2.75rem)] font-bold tracking-tight text-[#222]">
            Engineering domains
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-[#222]/85 md:text-base">
            Data platforms, agent stacks (LangChain / LangGraph / LangSmith), MCPs,
            FastAPI services, and production-minded evaluation.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {skillCategories.map((cat) => (
            <div
              key={cat.title}
              className="skill-col flex flex-col rounded-xl border border-black/10 bg-white/95 p-6 shadow-sm"
            >
              <h3 className="font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-[0.2em] text-[#02c9c9]">
                {cat.title}
              </h3>
              <ul className="mt-6 space-y-3">
                {cat.items.map((item) => (
                  <li
                    key={item}
                    className="border-l border-black/10 pl-4 text-sm leading-snug text-[#222]/88"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
