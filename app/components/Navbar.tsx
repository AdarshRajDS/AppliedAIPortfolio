"use client";

import clsx from "clsx";
import {
  Briefcase,
  BookOpen,
  Home,
  Layers,
  Mail,
  Menu,
  Sparkles,
  User,
  X,
} from "lucide-react";
import type Lenis from "lenis";
import { useEffect, useState } from "react";
import MagneticButton from "@/app/components/MagneticButton";
import { useLenis } from "@/app/components/SmoothScroll";

const LINKS = [
  { label: "Home", id: "top", icon: Home },
  { label: "About", id: "about", icon: User },
  { label: "Experience", id: "experience", icon: Layers },
  { label: "Projects", id: "projects", icon: Briefcase },
  { label: "Research", id: "research", icon: BookOpen },
  { label: "Skills", id: "skills", icon: Sparkles },
  { label: "Contact", id: "contact", icon: Mail },
];

export default function Navbar() {
  const lenis = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!lenis) return;

    const onScroll = (instance: Lenis) => {
      setScrolled(instance.scroll > 48);
    };

    lenis.on("scroll", onScroll);
    onScroll(lenis);

    return () => {
      lenis.off("scroll", onScroll);
    };
  }, [lenis]);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, { offset: -88, duration: 1.35 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setOpen(false);
  };

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-[70] transition-[background-color,backdrop-filter,border-color] duration-300",
          scrolled
            ? "border-b border-black/10 bg-[#ffc300]/92 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 md:px-10">
          <MagneticButton
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("top");
            }}
            className="font-bold tracking-[0.25em] text-[#222] uppercase"
            strength={0.2}
          >
            AR
          </MagneticButton>

          <nav className="hidden items-center gap-1 xl:flex">
            {LINKS.map((l) => (
              <button
                key={l.id}
                type="button"
                data-cursor-hover
                onClick={() => scrollToId(l.id)}
                className="flex items-center gap-2 rounded-md px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#222]/85 transition-colors hover:bg-black/5 hover:text-[#222]"
              >
                <l.icon className="size-4 opacity-70" aria-hidden />
                {l.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            data-cursor-hover
            className="flex items-center justify-center text-[#222] xl:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </header>

      <div
        className={clsx(
          "fixed inset-0 z-[65] bg-[#ffc300]/98 backdrop-blur-lg transition-opacity duration-300 xl:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <div className="flex h-full flex-col items-center justify-center gap-8 px-8 pt-24">
          {LINKS.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => scrollToId(l.id)}
              className="flex items-center gap-3 text-2xl font-bold tracking-tight text-[#222]"
            >
              <l.icon className="size-7 opacity-80" />
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
