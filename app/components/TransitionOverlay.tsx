"use client";

import { motion } from "framer-motion";

type Props = {
  active: boolean;
  onComplete?: () => void;
};

export default function TransitionOverlay({ active, onComplete }: Props) {
  if (!active) return null;

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-[110] bg-[#ffc300]"
      style={{
        backgroundImage:
          "url(https://www.adamhartwig.co.uk/images/bg/grain.png)",
        backgroundPosition: "center 0",
      }}
      initial={{ y: "0%" }}
      animate={{ y: "-100%" }}
      transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={onComplete}
    />
  );
}
