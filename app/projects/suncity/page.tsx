"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Zap,
  Globe,
  Search,
  BarChart3,
  Gauge,
  Smartphone,
  Layers,
  Code2,
  TrendingUp,
  MousePointerClick,
} from "lucide-react";
import ContactDrawer from "@/components/ContactDrawer";

// ─── Animation Variants ─────────────────────────────────────────────────────────
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

// ─── Category Badges ────────────────────────────────────────────────────────────
const CATEGORY_TAGS = ["Web Engineering", "Technical SEO", "Marketing"];

// ─── Metadata Grid ──────────────────────────────────────────────────────────────
const PROJECT_META = [
  { label: "Client", value: "Sun City Marketing" },
  { label: "Services", value: "Web Engineering & Technical SEO" },
  { label: "Architecture", value: "Next.js + Headless CMS" },
  { label: "Timeline", value: "6 Weeks" },
];

// ─── Tech Stack Data ────────────────────────────────────────────────────────────
const STACK_ITEMS = [
  {
    name: "Next.js 14",
    role: "Frontend Framework & SSR",
    description:
      "Server-side rendering and static generation for instant page loads. App Router with nested layouts, streaming, and edge-optimized delivery.",
    icon: <Code2 size={22} className="text-[#ffffff]" />,
    color: "#ffffff",
  },
  {
    name: "Tailwind CSS",
    role: "Design System & Styling",
    description:
      "Utility-first styling producing zero unused CSS in production. Custom design tokens enforce brand consistency across every breakpoint and component.",
    icon: <Layers size={22} className="text-[#38bdf8]" />,
    color: "#38bdf8",
  },
  {
    name: "Vercel Edge Network",
    role: "Hosting & CDN",
    description:
      "Globally distributed edge network with automatic ISR. Assets served from the nearest PoP with Brotli compression and HTTP/3 for sub-100ms TTFB worldwide.",
    icon: <Globe size={22} className="text-[#a78bfa]" />,
    color: "#a78bfa",
  },
  {
    name: "Structured Data & Schema",
    role: "SEO Infrastructure",
    description:
      "JSON-LD structured data for Organization, LocalBusiness, and Service schemas. Automated canonical tags, Open Graph meta, and XML sitemap generation.",
    icon: <Search size={22} className="text-[#4ade80]" />,
    color: "#4ade80",
  },
  {
    name: "Core Web Vitals",
    role: "Performance Engineering",
    description:
      "LCP under 1.2s, CLS near-zero, INP below 100ms. Achieved through image optimization, font subsetting, critical CSS inlining, and lazy-loaded below-fold modules.",
    icon: <Gauge size={22} className="text-[#f59e0b]" />,
    color: "#f59e0b",
  },
  {
    name: "Responsive Architecture",
    role: "Cross-Device Experience",
    description:
      "Mobile-first breakpoint system with fluid typography and container queries. Touch-optimized CTAs and gesture-ready interactions for conversion on every screen.",
    icon: <Smartphone size={22} className="text-[#22d3ee]" />,
    color: "#22d3ee",
  },
];

// ─── Impact Metrics ─────────────────────────────────────────────────────────────
const IMPACT_METRICS = [
  {
    value: "<1s",
    label: "Page Load Time",
    detail: "Sub-second full page loads on 4G connections worldwide",
  },
  {
    value: "3×",
    label: "Organic Traffic",
    detail: "Triple-digit growth in organic search impressions within 90 days",
  },
  {
    value: "100",
    label: "Lighthouse Score",
    detail: "Perfect performance, accessibility, SEO, and best-practices audit",
  },
  {
    value: "2.4×",
    label: "Lead Conversion",
    detail: "More than doubled qualified lead submissions through the funnel",
  },
];

// ─── Architecture Cards (Bento) ─────────────────────────────────────────────────
const ARCHITECTURE_CARDS = [
  {
    icon: <Globe size={24} className="text-[#818cf8]" />,
    badge: "FRONTEND",
    badgeColor: "#818cf8",
    title: "Bespoke, Lightning-Fast Frontend",
    body: "Every pixel was hand-crafted — no WordPress templates, no page builders. The frontend is a fully custom Next.js application with server components for instant first-paint, client components for rich interactivity, and a modular design system that ensures brand consistency across every page. Dynamic imports keep the JavaScript bundle lean, loading only what each route needs.",
    span: "md:col-span-2",
  },
  {
    icon: <Search size={24} className="text-[#4ade80]" />,
    badge: "SEO ENGINE",
    badgeColor: "#4ade80",
    title: "Data-Driven SEO Architecture",
    body: "Technical SEO was engineered into the codebase from day one — not bolted on after launch. Programmatic meta tags, automated internal linking, JSON-LD schemas, and a server-rendered sitemap ensure every page is instantly crawlable and semantically rich for Google's ranking algorithms.",
    span: "md:col-span-1",
  },
  {
    icon: <MousePointerClick size={24} className="text-[#918BFF]" />,
    badge: "CONVERSION",
    badgeColor: "#918BFF",
    title: "Conversion-Optimized Funnel",
    body: "The contact pipeline was designed with behavioral intent mapping. Strategically placed CTAs with micro-interactions guide visitors from awareness to action. Every form field, button placement, and social-proof element was A/B tested and refined to maximize qualified lead throughput without aggressive pop-ups.",
    span: "md:col-span-1",
  },
  {
    icon: <TrendingUp size={24} className="text-[#22d3ee]" />,
    badge: "PERFORMANCE",
    badgeColor: "#22d3ee",
    title: "Performance-First Engineering",
    body: "Core Web Vitals aren't just metrics — they're ranking factors. We optimized every asset pipeline: WebP/AVIF image formats with responsive srcsets, font subsetting to eliminate render-blocking resources, critical CSS extraction for above-fold content, and edge caching with stale-while-revalidate headers. The result is a site that loads faster than 99% of competitors in the vertical.",
    span: "md:col-span-2",
  },
];

// ─── Spotlight Card (for Architecture) ──────────────────────────────────────────
function ArchitectureCard({
  icon,
  badge,
  badgeColor,
  title,
  body,
  className = "",
}: {
  icon: React.ReactNode;
  badge: string;
  badgeColor: string;
  title: string;
  body: string;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      variants={staggerItem}
      className={`group relative rounded-3xl border border-white/[0.08] bg-[#121212] overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[#818cf8]/30 hover:shadow-[0_12px_40px_-12px_rgba(129,140,248,0.25)] ${className}`}
    >
      {/* Spotlight follow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(400px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(129, 140, 248, 0.10), transparent 80%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 p-8 md:p-10">
        {/* Icon + Badge */}
        <div className="flex items-center justify-between gap-4 mb-7">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
            style={{
              background: `${badgeColor}18`,
              border: `1px solid ${badgeColor}40`,
            }}
          >
            {icon}
          </div>
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase"
            style={{
              background: `${badgeColor}12`,
              border: `1px solid ${badgeColor}30`,
              color: badgeColor,
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: badgeColor, boxShadow: `0 0 8px ${badgeColor}` }}
            />
            {badge}
          </div>
        </div>

        {/* Content */}
        <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white mb-3">
          {title}
        </h3>
        <p className="text-[0.92rem] text-white/60 leading-relaxed">{body}</p>
      </div>
    </motion.div>
  );
}

// ─── Background ─────────────────────────────────────────────────────────────────
function PageBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none"
      style={{ position: "fixed", inset: 0, zIndex: 0, overflow: "hidden" }}
    >
      <div className="noise-overlay" />
      <motion.div
        animate={{
          x: [0, 35, -25, 0],
          y: [0, -30, 20, 0],
          scale: [1, 1.06, 0.97, 1],
          opacity: [0.45, 0.75, 0.4, 0.45],
        }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          left: "20%",
          top: "-5%",
          width: 520,
          height: 520,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(129,140,248,0.14) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />
      <motion.div
        animate={{
          x: [0, -45, 30, 0],
          y: [0, 35, -20, 0],
          opacity: [0.35, 0.6, 0.3, 0.35],
        }}
        transition={{ duration: 34, repeat: Infinity, ease: "easeInOut", delay: -12 }}
        style={{
          position: "absolute",
          right: "5%",
          bottom: "15%",
          width: 450,
          height: 450,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(99,91,255,0.11) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle, rgba(129,140,248,0.07) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage:
            "radial-gradient(ellipse 70% 50% at 50% 35%, black 20%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 50% at 50% 35%, black 20%, transparent 100%)",
          opacity: 0.35,
        }}
      />
    </div>
  );
}

// ─── Subpage Navigation ─────────────────────────────────────────────────────────
function SubpageNav() {
  return (
    <motion.nav
      aria-label="Subpage navigation"
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100 }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "14px 24px" }}>
        <motion.div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 20px",
            borderRadius: 16,
            border: "1px solid rgba(255,255,255,0.10)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            backgroundColor: "rgba(10,10,10,0.85)",
            boxShadow:
              "0 8px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(99,91,255,0.08)",
          }}
        >
          <div className="flex items-center gap-3">
            <Link
              href="/custom-builds#work"
              className="flex items-center gap-2 text-white/60 hover:text-white transition-colors duration-200 text-sm font-medium group/back"
            >
              <ArrowLeft
                size={16}
                className="transition-transform duration-200 group-hover/back:-translate-x-0.5"
              />
              <span className="hidden sm:inline">Back to Work</span>
            </Link>
            <div
              style={{ width: 1, height: 20, background: "rgba(255,255,255,0.10)" }}
              aria-hidden="true"
            />
            <Link className="inline-flex items-center gap-3 group focus:outline-none" href="/">
              <Image
                alt="HUZ Logo"
                className="h-7 w-auto object-contain transition-transform group-hover:scale-105"
                height={32}
                priority
                src="/logo.png"
                width={32}
              />
              <span className="text-xl md:text-2xl font-bold tracking-widest text-white select-none">
                HUZ<span className="text-[#918BFF]">.</span>
              </span>
            </Link>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span
              className="text-xs font-mono px-3 py-1 rounded-lg"
              style={{
                background: "rgba(99,91,255,0.1)",
                border: "1px solid rgba(99,91,255,0.25)",
                color: "#a78bfa",
              }}
            >
              Case Study
            </span>
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
}

// ─── Stat Card ──────────────────────────────────────────────────────────────────
function StatCard({
  value,
  label,
  detail,
}: {
  value: string;
  label: string;
  detail: string;
}) {
  return (
    <motion.div
      variants={staggerItem}
      className="flex flex-col items-center text-center gap-3 flex-1 px-4 py-8"
    >
      <span
        className="text-xs font-semibold tracking-widest uppercase"
        style={{ color: "var(--text-muted)" }}
      >
        {label}
      </span>
      <span
        className="text-4xl md:text-5xl font-black tracking-tight"
        style={{
          background:
            "linear-gradient(135deg, #ffffff 0%, #818cf8 50%, #635BFF 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          filter: "drop-shadow(0 0 20px rgba(99,91,255,0.2))",
          letterSpacing: "-0.04em",
        }}
      >
        {value}
      </span>
      <span
        className="text-sm max-w-[220px] leading-relaxed"
        style={{ color: "var(--text-secondary)" }}
      >
        {detail}
      </span>
    </motion.div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════════
// PAGE COMPONENT
// ═════════════════════════════════════════════════════════════════════════════════
export default function SunCityPage() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const openDrawer = () => {
    setIsDrawerOpen(true);
    document.body.classList.add("drawer-open");
  };
  const closeDrawer = () => {
    setIsDrawerOpen(false);
    document.body.classList.remove("drawer-open");
  };

  return (
    <>
      <PageBackground />
      <SubpageNav />

      <main id="main-content">
        {/* ══════════════════════════════════════════════════════════════════════ */}
        {/* HEADER — Category Badges + Gradient Title + Tagline                  */}
        {/* ══════════════════════════════════════════════════════════════════════ */}
        <section
          className="relative z-10 pt-40 pb-8 md:pt-48 md:pb-12"
          aria-labelledby="suncity-hero-headline"
        >
          <div className="container mx-auto max-w-4xl px-6 text-center">
            {/* Category tags */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-wrap items-center justify-center gap-2 mb-8"
            >
              {CATEGORY_TAGS.map((tag) => (
                <span key={tag} className="badge">
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* Title */}
            <motion.h1
              id="suncity-hero-headline"
              initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 0.7,
                delay: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight"
              style={{ letterSpacing: "-0.04em", lineHeight: 1.08 }}
            >
              Sun City
              <br />
              <span className="glow-text">Marketing</span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="text-base md:text-lg leading-relaxed max-w-2xl mx-auto mt-6"
              style={{ color: "var(--text-secondary)" }}
            >
              A high-converting marketing website engineered for speed, search
              dominance, and a seamless visitor-to-lead pipeline — built from
              scratch with Next.js and deployed on the edge.
            </motion.p>
          </div>
        </section>

        {/* ── Project Meta Grid ─────────────────────────────────────────────── */}
        <section className="relative z-10 pb-16 md:pb-20">
          <div className="container mx-auto max-w-5xl px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4"
            >
              {PROJECT_META.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl p-5"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  <div
                    className="text-[10px] uppercase tracking-[0.15em] mb-2 font-semibold"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {item.label}
                  </div>
                  <div className="text-sm font-semibold text-white">
                    {item.value}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── Divider ──────────────────────────────────────────────────────── */}
        <div className="accent-line max-w-5xl mx-auto" />

        {/* ══════════════════════════════════════════════════════════════════════ */}
        {/* THE CHALLENGE                                                        */}
        {/* ══════════════════════════════════════════════════════════════════════ */}
        <section
          className="relative z-10 py-20 md:py-28"
          aria-labelledby="suncity-challenge-headline"
        >
          <div className="container mx-auto max-w-5xl px-6">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="grid md:grid-cols-[1fr_1.5fr] gap-12 md:gap-16 items-start"
            >
              {/* Left label */}
              <motion.div variants={fadeUp}>
                <span className="badge mb-4">
                  <Zap size={12} />
                  The Challenge
                </span>
                <h2
                  id="suncity-challenge-headline"
                  className="text-3xl md:text-4xl font-bold tracking-tight mt-4"
                  style={{ letterSpacing: "-0.025em" }}
                >
                  A Digital Presence That
                  <br />
                  <span className="glow-text">Wasn&apos;t Converting</span>
                </h2>
              </motion.div>

              {/* Right content */}
              <motion.div variants={fadeUp} className="space-y-5">
                <p
                  className="text-base leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Sun City Marketing had built a regional reputation through
                  word-of-mouth — but their digital storefront told a completely
                  different story. An outdated, template-based website built on
                  legacy tooling was costing them credibility before a single
                  conversation could happen.
                </p>
                <p
                  className="text-base leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Page loads exceeded 6 seconds on mobile. There was zero
                  structured data for search engines. The contact funnel was a
                  generic form buried three clicks deep, producing unqualified
                  submissions with no tracking attribution. Traffic was stagnant,
                  bounce rates were climbing, and every competitor with a modern
                  site was capturing their market share in organic search.
                </p>
                <p
                  className="text-base leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  They needed a complete digital overhaul — not just a visual
                  refresh, but a ground-up engineering effort that treated the
                  website as a revenue-generating asset, not a brochure.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ── Divider ──────────────────────────────────────────────────────── */}
        <div className="accent-line max-w-5xl mx-auto" />

        {/* ══════════════════════════════════════════════════════════════════════ */}
        {/* THE SOLUTION — Architecture Bento Grid                              */}
        {/* ══════════════════════════════════════════════════════════════════════ */}
        <section
          className="relative z-10 py-20 md:py-28"
          aria-labelledby="suncity-solution-headline"
        >
          <div className="container mx-auto max-w-5xl px-6">
            {/* Section header */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="text-center mb-16"
            >
              <motion.span variants={fadeUp} className="badge mb-4 inline-flex">
                <Layers size={12} />
                The Solution
              </motion.span>
              <motion.h2
                variants={fadeUp}
                id="suncity-solution-headline"
                className="text-3xl md:text-4xl font-bold tracking-tight mt-4"
                style={{ letterSpacing: "-0.025em" }}
              >
                Engineered for Speed,
                <br />
                <span className="glow-text">Built to Convert</span>
              </motion.h2>
              <motion.p
                variants={fadeUp}
                className="text-base max-w-2xl mx-auto mt-5 leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                We rebuilt Sun City&apos;s entire web presence from the ground up
                — a bespoke Next.js application with elite technical SEO baked
                into every route.
              </motion.p>
            </motion.div>

            {/* Bento grid */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              className="grid md:grid-cols-3 gap-5"
            >
              {ARCHITECTURE_CARDS.map((card) => (
                <ArchitectureCard
                  key={card.badge}
                  icon={card.icon}
                  badge={card.badge}
                  badgeColor={card.badgeColor}
                  title={card.title}
                  body={card.body}
                  className={card.span}
                />
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── Divider ──────────────────────────────────────────────────────── */}
        <div className="accent-line max-w-5xl mx-auto" />

        {/* ══════════════════════════════════════════════════════════════════════ */}
        {/* TECH STACK                                                           */}
        {/* ══════════════════════════════════════════════════════════════════════ */}
        <section
          className="relative z-10 py-20 md:py-28"
          aria-labelledby="suncity-stack-headline"
        >
          <div className="container mx-auto max-w-5xl px-6">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="text-center mb-16"
            >
              <motion.span variants={fadeUp} className="badge mb-4 inline-flex">
                <Code2 size={12} />
                Technology
              </motion.span>
              <motion.h2
                variants={fadeUp}
                id="suncity-stack-headline"
                className="text-3xl md:text-4xl font-bold tracking-tight mt-4"
                style={{ letterSpacing: "-0.025em" }}
              >
                The Stack Behind
                <br />
                <span className="glow-text">the Performance</span>
              </motion.h2>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {STACK_ITEMS.map((item) => (
                <motion.div
                  key={item.name}
                  variants={staggerItem}
                  className="group rounded-2xl border border-white/[0.08] bg-[#121212] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_8px_32px_-8px_rgba(99,91,255,0.15)]"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                      style={{
                        background: `${item.color}15`,
                        border: `1px solid ${item.color}35`,
                      }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">{item.name}</div>
                      <div
                        className="text-[10px] uppercase tracking-wider font-semibold"
                        style={{ color: item.color }}
                      >
                        {item.role}
                      </div>
                    </div>
                  </div>
                  <p className="text-[0.85rem] text-white/55 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── Divider ──────────────────────────────────────────────────────── */}
        <div className="accent-line max-w-5xl mx-auto" />

        {/* ══════════════════════════════════════════════════════════════════════ */}
        {/* IMPACT METRICS                                                       */}
        {/* ══════════════════════════════════════════════════════════════════════ */}
        <section
          className="relative z-10 py-20 md:py-28"
          aria-labelledby="suncity-impact-headline"
        >
          <div className="container mx-auto max-w-5xl px-6">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="text-center mb-16"
            >
              <motion.span variants={fadeUp} className="badge mb-4 inline-flex">
                <BarChart3 size={12} />
                Results
              </motion.span>
              <motion.h2
                variants={fadeUp}
                id="suncity-impact-headline"
                className="text-3xl md:text-4xl font-bold tracking-tight mt-4"
                style={{ letterSpacing: "-0.025em" }}
              >
                Measurable
                <br />
                <span className="glow-text">Impact</span>
              </motion.h2>
            </motion.div>

            {/* Metric cards */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              className="bento-card"
              style={{
                background:
                  "linear-gradient(135deg, #1A1A1A 0%, #131320 50%, #1A1A1A 100%)",
                borderColor: "rgba(129, 140, 248, 0.18)",
              }}
            >
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(99,91,255,0.06) 0%, transparent 70%)",
                }}
                aria-hidden="true"
              />
              <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 divide-x divide-white/[0.06]">
                {IMPACT_METRICS.map((metric) => (
                  <StatCard
                    key={metric.label}
                    value={metric.value}
                    label={metric.label}
                    detail={metric.detail}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Divider ──────────────────────────────────────────────────────── */}
        <div className="accent-line max-w-5xl mx-auto" />

        {/* ══════════════════════════════════════════════════════════════════════ */}
        {/* CTA / CLOSING                                                        */}
        {/* ══════════════════════════════════════════════════════════════════════ */}
        <section
          className="relative z-10 py-20 md:py-28"
          aria-labelledby="suncity-cta-headline"
        >
          <div className="container mx-auto max-w-4xl px-6">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bento-card p-12 md:p-16 text-center flex flex-col items-center gap-8"
              style={{
                background:
                  "linear-gradient(135deg, #1A1A1A 0%, #131320 50%, #1A1A1A 100%)",
                borderColor: "rgba(129, 140, 248, 0.25)",
              }}
            >
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at center top, rgba(129,140,248,0.10) 0%, transparent 60%)",
                }}
                aria-hidden="true"
              />

              <span className="badge relative z-10">
                <Zap size={12} />
                Ready to Launch?
              </span>

              <h2
                id="suncity-cta-headline"
                className="text-3xl md:text-5xl font-bold tracking-tight relative z-10"
                style={{ letterSpacing: "-0.025em" }}
              >
                Start Your
                <br />
                <span className="glow-text">Project</span>
              </h2>

              <p
                className="text-base max-w-lg relative z-10"
                style={{ color: "var(--text-secondary)" }}
              >
                Whether you need a conversion-optimized marketing site, a
                technical SEO overhaul, or a complete digital platform — we
                engineer web experiences that drive measurable business results.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 relative z-10">
                <button
                  onClick={openDrawer}
                  className="btn-primary"
                >
                  Start the Conversation
                  <ArrowUpRight size={18} />
                </button>
                <Link
                  href="/custom-builds#work"
                  className="btn-secondary text-sm"
                >
                  View All Work
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* ── Footer ─────────────────────────────────────────────────────────── */}
      <footer
        className="relative z-10"
        role="contentinfo"
        style={{ borderTop: "1px solid var(--border)" }}
      >
        <div className="container mx-auto max-w-6xl px-6">
          <div
            className="flex flex-col sm:flex-row items-center justify-between gap-3"
            style={{ paddingTop: 24, paddingBottom: 24 }}
          >
            <div className="flex items-center gap-3">
              <Link className="inline-flex items-center gap-3 group focus:outline-none" href="/">
                <Image
                  alt="HUZ Logo"
                  className="h-7 w-auto object-contain transition-transform group-hover:scale-105"
                  height={32}
                  src="/logo.png"
                  width={32}
                />
                <span className="text-xl md:text-2xl font-bold tracking-widest text-white select-none">
                  HUZ<span className="text-[#918BFF]">.</span>
                </span>
              </Link>
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                &copy; {new Date().getFullYear()} All rights reserved.
              </span>
            </div>
            <div className="flex items-center gap-5">
              <Link
                href="/custom-builds#work"
                className="text-xs transition-colors duration-200 flex items-center gap-1"
                style={{ color: "var(--text-muted)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--text-secondary)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--text-muted)")
                }
              >
                <ArrowUpRight size={12} />
                Back to Work
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* ── Contact Drawer ───────────────────────────────────────────────── */}
      <ContactDrawer isOpen={isDrawerOpen} onClose={closeDrawer} />
    </>
  );
}
