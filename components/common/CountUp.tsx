"use client";

import { useEffect, useState } from "react";

export function CountUp({
  end,
  decimals = 0,
  suffix = "",
  durationMs = 1100,
}: {
  end: number;
  decimals?: number;
  suffix?: string;
  durationMs?: number;
}) {
  const [value, setValue] = useState<number>(0);

  useEffect(() => {
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(end * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [end, durationMs]);

  return (
    <>
      {decimals > 0 ? value.toFixed(decimals) : Math.round(value)}
      {suffix}
    </>
  );
}
