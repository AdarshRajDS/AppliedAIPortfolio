"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { PROFILE } from "@/app/lib/profile";

type Props = {
  onLoaded: () => void;
};

export default function LoadingScreen({ onLoaded }: Props) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const minDelay = new Promise((r) => setTimeout(r, 900));
    const preloadGrain = new Promise<void>((resolve) => {
      const img = new window.Image();
      img.onload = () => resolve();
      img.onerror = () => resolve();
      img.src =
        "https://www.adamhartwig.co.uk/images/bg/grain.png";
    });

    Promise.all([minDelay, preloadGrain]).then(() => {
      onLoaded();
    });
  }, [mounted, onLoaded]);

  return (
    <motion.div
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#ffc300]"
      style={{
        backgroundImage:
          "url(https://www.adamhartwig.co.uk/images/bg/grain.png)",
        backgroundPosition: "center 0",
      }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center text-center"
      >
        <div className="font-bold tracking-[0.35em] text-[#222] uppercase">
          {PROFILE.name}
        </div>
        <p className="mt-4 max-w-[min(90vw,20rem)] text-sm font-medium leading-snug text-[#222]/80 md:max-w-lg md:text-base">
          {PROFILE.headline}
        </p>
      </motion.div>
      <motion.div
        className="mt-8 h-px w-28 overflow-hidden bg-black/15"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "left center" }}
      />
    </motion.div>
  );
}
