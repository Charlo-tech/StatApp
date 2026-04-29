"use client";

import { useEffect, useState } from "react";

type TypewriterHeadlineProps = {
  text: string;
  speedMs?: number;
};

export default function TypewriterHeadline({
  text,
  speedMs = 45,
}: TypewriterHeadlineProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index >= text.length) return;
    const timer = window.setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, speedMs);
    return () => window.clearTimeout(timer);
  }, [index, speedMs, text.length]);

  return (
    <span>
      {text.slice(0, index)}
      <span className="ml-1 inline-block h-[1em] w-[0.08em] animate-pulse bg-cyan-200 align-[-0.12em]" />
    </span>
  );
}
