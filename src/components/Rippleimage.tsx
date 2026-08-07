"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

interface RippleImageProps {
  src: string;
  alt: string;
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function RippleImage({ src, alt }: RippleImageProps) {
  const scaleRef = useRef<SVGFEDisplacementMapElement>(null);
  const rafRef = useRef<number | undefined>(undefined);

  const animateScaleTo = (target: number, duration: number) => {
    const el = scaleRef.current;
    if (!el || prefersReducedMotion()) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    const from = Number(el.getAttribute("scale")) || 0;
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
      const value = from + (target - from) * eased;
      el.setAttribute("scale", value.toFixed(2));
      if (t < 1) rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      className="relative h-full w-full"
      style={{ filter: "url(#water-ripple)" }}
      onMouseEnter={() => animateScaleTo(30, 550)}
      onMouseLeave={() => animateScaleTo(0, 750)}
    >
      <div onContextMenu={(e) => e.preventDefault()}>
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover object-top select-none"
          draggable={false}
          priority
        />
      </div>

      {/* Filter definition only — renders nothing visible itself */}
      <svg className="absolute h-0 w-0" aria-hidden>
        <defs>
          <filter
            id="water-ripple"
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.009 0.03"
              numOctaves="2"
              seed="7"
              result="noise"
            >
              <animate
                attributeName="baseFrequency"
                dur="7s"
                values="0.009 0.03;0.013 0.04;0.009 0.03"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feDisplacementMap
              ref={scaleRef}
              in="SourceGraphic"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
    </div>
  );
}
