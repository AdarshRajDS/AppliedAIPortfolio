"use client";

import clsx from "clsx";
import Image, { type ImageProps } from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/app/lib/gsap";

type Props = Omit<ImageProps, "alt"> & {
  alt: string;
  containerClassName?: string;
  reveal?: boolean;
};

export default function ImageReveal({
  containerClassName,
  className,
  reveal = true,
  alt,
  ...imageProps
}: Props) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!reveal || !root.current) return;
      const inner = root.current.querySelector(".image-reveal-inner");
      if (!inner) return;

      gsap.fromTo(
        inner,
        { clipPath: "inset(10% 8% 10% 8%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.25,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    },
    { scope: root, dependencies: [reveal] }
  );

  return (
    <div
      ref={root}
      className={clsx("group relative overflow-hidden", containerClassName)}
    >
      <div className="image-reveal-inner absolute inset-0">
        <Image
          alt={alt}
          fill
          {...imageProps}
          className={clsx(
            "object-cover transition-[filter,transform] duration-700 ease-out group-hover:scale-[1.04] group-hover:contrast-[1.03]",
            className
          )}
        />
      </div>
    </div>
  );
}
