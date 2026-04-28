"use client";

import { useEffect, useState } from "react";

export function useCountUp(target: number, start: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let frame = 0;
    const totalFrames = 40;
    const timer = setInterval(() => {
      frame += 1;
      const progress = frame / totalFrames;
      setCount(Math.round(target * progress));
      if (frame >= totalFrames) clearInterval(timer);
    }, 25);
    return () => clearInterval(timer);
  }, [start, target]);

  return count;
}
