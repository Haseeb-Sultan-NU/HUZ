"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// ─── macOS Window Dot ───────────────────────────────────────────────────────────
function WindowDot({ color }: { color: string }) {
  return (
    <span
      className="inline-block rounded-full"
      style={{
        width: 12,
        height: 12,
        backgroundColor: color,
        boxShadow: "inset 0 -1px 2px rgba(0,0,0,0.2)",
      }}
    />
  );
}

// ─── Browser Chrome / Title Bar ─────────────────────────────────────────────────
function BrowserChrome() {
  return (
    <div
      className="relative flex items-center gap-2 px-4 py-3 sm:px-5 sm:py-3.5"
      style={{
        background:
          "linear-gradient(180deg, rgba(40,40,46,1) 0%, rgba(32,32,38,1) 100%)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {/* Traffic lights */}
      <div className="flex items-center gap-[7px]">
        <WindowDot color="#FF5F57" />
        <WindowDot color="#FEBC2E" />
        <WindowDot color="#28C840" />
      </div>

      {/* Address bar */}
      <div
        className="mx-auto flex h-7 w-full max-w-[360px] items-center justify-center rounded-md text-[11px] font-medium tracking-wide sm:h-8 sm:max-w-[420px] sm:text-xs"
        style={{
          background: "rgba(0,0,0,0.35)",
          border: "1px solid rgba(255,255,255,0.08)",
          color: "rgba(255,255,255,0.4)",
        }}
      >
        <svg
          className="mr-1.5 opacity-40"
          width="10"
          height="10"
          viewBox="0 0 16 16"
          fill="none"
        >
          <path
            d="M8 1a5 5 0 00-5 5v1.5A3.5 3.5 0 006.5 11h3A3.5 3.5 0 0013 7.5V6a5 5 0 00-5-5z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="4"
            y="8"
            width="8"
            height="6"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
        suncity.com
      </div>

      {/* Invisible spacer to balance the traffic-light width */}
      <div className="w-[52px]" />
    </div>
  );
}

// ─── Main Showcase Component ────────────────────────────────────────────────────
export default function WebsiteShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // 3D entrance tilt — maps to the section scrolling into view, does NOT lock the page
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 0.4], [30, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.4], [0.92, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);
  const glowOpacity = useTransform(scrollYProgress, [0.1, 0.45], [0, 1]);

  return (
    <div ref={sectionRef} className="relative w-full py-20" style={{ perspective: 1200 }}>
      {/* ── Ambient glow behind the browser ── */}
      <motion.div
        className="pointer-events-none absolute inset-0 -z-10 mx-auto hidden sm:block"
        style={{
          opacity: glowOpacity,
          background:
            "radial-gradient(ellipse 70% 50% at 50% 45%, rgba(99,91,255,0.18) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* ── Context Headers ── */}
      <div className="text-center mb-10 px-4">
        <motion.span
          className="inline-block mb-4 px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em]"
          style={{
            opacity,
            background: "rgba(99,91,255,0.1)",
            border: "1px solid rgba(99,91,255,0.2)",
            color: "#a78bfa",
          }}
        >
          Featured Deployment
        </motion.span>

        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white"
          style={{ opacity, lineHeight: 1.15 }}
        >
          Sun City Marketing
        </motion.h2>

        <motion.p
          className="mt-4 max-w-xl mx-auto text-sm sm:text-base leading-relaxed"
          style={{
            opacity,
            color: "rgba(255,255,255,0.5)",
          }}
        >
          A high-converting marketing site with immersive visuals and
          a conversion-optimized funnel — built to dominate search and
          turn visitors into clients.
        </motion.p>
      </div>

      {/* ── Browser Mockup (3D entrance kept) ── */}
      <motion.div
        className="relative mx-auto w-full max-w-5xl px-4 sm:px-6"
        style={{
          rotateX,
          scale,
          opacity,
          transformStyle: "preserve-3d",
          transformOrigin: "center bottom",
        }}
      >
        <div
          className="relative w-full overflow-hidden rounded-xl border sm:rounded-2xl"
          style={{
            borderColor: "rgba(255,255,255,0.08)",
            background: "rgba(20,20,24,1)",
            boxShadow:
              "0 24px 80px -12px rgba(0,0,0,0.7), 0 0 40px rgba(99,91,255,0.08)",
          }}
        >
          <BrowserChrome />

          {/* ── Scrollable viewport — user scrolls inside on hover ── */}
          <div
            className="relative overflow-y-auto"
            style={{
              height: "60vh",
              maxHeight: 600,
              scrollbarWidth: "none",          /* Firefox */
              msOverflowStyle: "none" as React.CSSProperties["msOverflowStyle"],
            }}
          >
            {/* Hide scrollbar for Webkit (Chrome/Safari/Edge) */}
            <style>{`
              .showcase-scroll::-webkit-scrollbar {
                display: none;
              }
            `}</style>
            <div
              className="showcase-scroll overflow-y-auto h-full"
              tabIndex={0}
              role="region"
              aria-label="Scrollable preview of the Suncity website"
            >
              <img
                src="/suncity-full.png"
                alt="Sun City website preview"
                className="w-full h-auto object-top"
                draggable={false}
              />
            </div>

            {/* Subtle top-edge inner shadow for depth */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-8"
              style={{
                background:
                  "linear-gradient(180deg, rgba(20,20,24,0.5) 0%, transparent 100%)",
              }}
            />

            {/* Bottom fade for polish */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16"
              style={{
                background:
                  "linear-gradient(0deg, rgba(20,20,24,0.7) 0%, transparent 100%)",
              }}
            />
          </div>
        </div>
      </motion.div>

      {/* ── Reflection / surface glow beneath browser ── */}
      <motion.div
        className="pointer-events-none mx-auto mt-[-2px] hidden h-24 w-[80%] max-w-4xl sm:block"
        style={{
          opacity: glowOpacity,
          background:
            "radial-gradient(ellipse 80% 100% at 50% 0%, rgba(99,91,255,0.12) 0%, transparent 70%)",
          filter: "blur(24px)",
        }}
      />
    </div>
  );
}
