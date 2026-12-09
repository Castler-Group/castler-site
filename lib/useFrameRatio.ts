"use client";

import { useEffect, useRef, useState } from "react";

/** The live width ÷ height of an element, so an image can be matched to the
 *  frame it actually fills (a frame sized in vh/vw changes shape with the
 *  screen). `undefined` until the first measurement. */
export function useFrameRatio<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [ratio, setRatio] = useState<number>();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(() => {
      if (el.clientHeight > 0) setRatio(el.clientWidth / el.clientHeight);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, ratio] as const;
}
