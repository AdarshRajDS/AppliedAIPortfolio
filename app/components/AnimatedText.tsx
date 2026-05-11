"use client";

import clsx from "clsx";

type Props = {
  text: string;
  className?: string;
  lineClassName?: string;
};

export default function AnimatedText({
  text,
  className,
  lineClassName,
}: Props) {
  const words = text.trim().split(/\s+/);

  return (
    <span className={className}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden align-top"
        >
          <span
            className={clsx(
              "hero-line inline-block will-change-transform",
              lineClassName
            )}
          >
            {word}
            {i < words.length - 1 ? "\u00a0" : ""}
          </span>
        </span>
      ))}
    </span>
  );
}
