"use client";

import { useGSAP } from "@gsap/react";
import { ExternalLink, Github, Linkedin, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import MagneticButton from "@/app/components/MagneticButton";
import { gsap } from "@/app/lib/gsap";
import { PROFILE } from "@/app/lib/profile";

function KaggleMark(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12.004 13.51l3.816 5.641h3.092L13.342 11.5l4.984-7.629h-3.092L12.004 9.87 8.528 3.871H5.436l5.019 7.629-4.093 7.651h3.092z" />
    </svg>
  );
}

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".footer-line", {
        y: 40,
        opacity: 0,
        duration: 0.95,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root.current!,
          start: "top 88%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: root }
  );

  const external = [
    { label: "GitHub", href: PROFILE.links.github, Icon: Github },
    { label: "LinkedIn", href: PROFILE.links.linkedin, Icon: Linkedin },
    { label: "Hugging Face", href: PROFILE.links.huggingface, Icon: Sparkles },
    { label: "Kaggle", href: PROFILE.links.kaggle, Icon: KaggleMark },
  ];

  return (
    <footer
      ref={root}
      id="contact"
      className="section-screen border-t border-black/10 pb-24 pt-16"
    >
      <div className="mx-auto flex max-w-[1100px] flex-col gap-14 px-6 md:flex-row md:items-end md:justify-between md:px-10">
        <div>
          <p className="footer-line text-[10px] tracking-[0.55em] text-[#605f5f] uppercase">
            Contact
          </p>
          <h2 className="footer-line font-[family-name:var(--font-display)] mt-6 max-w-[20ch] text-[clamp(2rem,6vw,3.25rem)] font-bold leading-[1.05] tracking-tight text-[#222]">
            Let&apos;s build intelligent systems.
          </h2>
          <p className="footer-line mt-6 max-w-md text-sm leading-relaxed text-[#222]/85">
            Open to research collaborations, ML systems work, and teams who
            value reproducible pipelines and production discipline.
          </p>
        </div>

        <div className="flex flex-col items-start gap-10 md:items-end">
          <div className="footer-line flex flex-wrap items-center gap-4 md:justify-end">
            <MagneticButton
              href={PROFILE.email}
              className="rounded-full border border-black/15 bg-white/90 px-10 py-4 text-[11px] tracking-[0.35em] text-[#222] uppercase shadow-sm transition-colors hover:border-black/30"
              strength={0.22}
            >
              Email
            </MagneticButton>
            <MagneticButton
              href={PROFILE.cv.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#02c9c9]/40 bg-[#02c9c9]/10 px-10 py-4 text-[11px] font-semibold tracking-[0.25em] text-[#0a7a82] uppercase shadow-sm transition-colors hover:bg-[#02c9c9]/20"
              strength={0.2}
              data-cursor-hover
            >
              <ExternalLink className="size-4" aria-hidden />
              View CV
            </MagneticButton>
          </div>

          <div className="footer-line flex flex-wrap gap-6 md:justify-end">
            {external.map(({ label, href, Icon }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover
                aria-label={label}
                className="flex items-center gap-2 text-sm text-[#605f5f] transition-colors hover:text-[#222]"
              >
                <Icon className="size-5" />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            ))}
          </div>

          <p className="footer-line text-xs text-[#605f5f]">
            © {new Date().getFullYear()} {PROFILE.name}. Built with Next.js.
          </p>
        </div>
      </div>
    </footer>
  );
}
