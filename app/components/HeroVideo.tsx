"use client";

import { useEffect, useRef } from "react";

/**
 * Hero background: the poster is a plain image everywhere; the video is only
 * attached on wider screens (and never with reduced motion), so phones don't
 * spend seconds of CPU decoding it.
 */
export function HeroVideo({ src, poster, className = "" }: { src: string; poster: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const wide = window.matchMedia("(min-width: 768px)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!wide || calm) return;
    v.src = src;
    v.play().catch(() => {});
  }, [src]);
  return (
    <video
      ref={ref}
      poster={poster}
      loop
      muted
      playsInline
      preload="none"
      aria-hidden
      className={className}
    />
  );
}
