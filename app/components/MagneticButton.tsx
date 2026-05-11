"use client";

import clsx from "clsx";
import { motion, useMotionValue, useSpring } from "framer-motion";
import type { ComponentProps } from "react";
import { useRef } from "react";

type Props = ComponentProps<typeof motion.a> & {
  strength?: number;
};

export default function MagneticButton({
  className,
  strength = 0.35,
  children,
  ...rest
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 320, damping: 28, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 320, damping: 28, mass: 0.4 });

  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      data-magnetic
      style={{ x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={clsx("inline-flex will-change-transform", className)}
      {...rest}
    >
      {children}
    </motion.a>
  );
}
