"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

const INTERACTIVE =
  "a, button, [data-magnetic], [data-cursor-hover], input, textarea";

export default function CursorFollower() {
  const [finePointer, setFinePointer] = useState(false);
  const [hovering, setHovering] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const sx = useSpring(mx, { stiffness: 300, damping: 30, mass: 0.5 });
  const sy = useSpring(my, { stiffness: 300, damping: 30, mass: 0.5 });

  const t1x = useSpring(mx, { stiffness: 180, damping: 26, mass: 0.45 });
  const t1y = useSpring(my, { stiffness: 180, damping: 26, mass: 0.45 });
  const t2x = useSpring(mx, { stiffness: 120, damping: 22, mass: 0.4 });
  const t2y = useSpring(my, { stiffness: 120, damping: 22, mass: 0.4 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const apply = () => setFinePointer(mq.matches);
    apply();
    mq.addEventListener("change", apply);

    const move = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      const el = document.elementFromPoint(e.clientX, e.clientY);
      setHovering(!!el?.closest(INTERACTIVE));
    };

    window.addEventListener("mousemove", move, { passive: true });

    return () => {
      mq.removeEventListener("change", apply);
      window.removeEventListener("mousemove", move);
    };
  }, [mx, my]);

  if (!finePointer) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[84] size-2 rounded-full bg-[#222]/20 will-change-transform"
        style={{
          x: t2x,
          y: t2y,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[85] size-2 rounded-full bg-[#222]/35 will-change-transform"
        style={{
          x: t1x,
          y: t1y,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[88] will-change-transform"
        style={{
          x: sx,
          y: sy,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          animate={{
            width: hovering ? 52 : 12,
            height: hovering ? 52 : 12,
            opacity: hovering ? 0.92 : 0.35,
          }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="rounded-full border-2 border-[#222]/55 bg-[#222]/5"
        />
      </motion.div>
    </>
  );
}
