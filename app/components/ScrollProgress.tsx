"use client";

import type Lenis from "lenis";
import { useEffect, useState } from "react";
import { useLenis } from "@/app/components/SmoothScroll";

export default function ScrollProgress() {
  const lenis = useLenis();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!lenis) return;

    const onScroll = (instance: Lenis) => {
      setProgress(instance.progress);
    };

    lenis.on("scroll", onScroll);
    onScroll(lenis);

    return () => {
      lenis.off("scroll", onScroll);
    };
  }, [lenis]);

  return (
    <div
      className="fixed left-0 top-0 z-[90] h-[3px] w-full origin-left bg-transparent pointer-events-none"
      aria-hidden
    >
      <div
        className="h-full bg-[#222]/85 will-change-transform"
        style={{
          transform: `scaleX(${progress})`,
          transformOrigin: "left center",
        }}
      />
    </div>
  );
}
