"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, List, X } from "lucide-react";

// ─── TOC Data ──────────────────────────────────────────────────────────────────
const TOC_ITEMS = [
  { id: "what-cookies-are", number: "01", title: "What Cookies Are" },
  { id: "cookies-we-use", number: "02", title: "The Cookies We Use" },
  { id: "no-advertising-trackers", number: "03", title: "No Advertising Trackers" },
  { id: "manage-cookies", number: "04", title: "How to Manage Your Cookies" },
  { id: "changes-contact", number: "05", title: "Changes & Contact" },
];

// ─── Animated Background ───────────────────────────────────────────────────────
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
          x: [0, 40, -20, 0],
          y: [0, -30, 20, 0],
          scale: [1, 1.08, 0.96, 1],
          opacity: [0.35, 0.55, 0.3, 0.35],
        }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99,91,255,0.18) 0%, transparent 70%)",
          top: "-10%",
          left: "5%",
          filter: "blur(80px)",
        }}
      />
      <motion.div
        animate={{
          x: [0, -35, 25, 0],
          y: [0, 25, -15, 0],
          scale: [1, 0.95, 1.05, 1],
          opacity: [0.2, 0.4, 0.18, 0.2],
        }}
        transition={{ duration: 34, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          width: 450,
          height: 450,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(167,139,250,0.12) 0%, transparent 70%)",
          bottom: "10%",
          right: "5%",
          filter: "blur(70px)",
        }}
      />
    </div>
  );
}

// ─── Section Component ─────────────────────────────────────────────────────────
function Section({
  id,
  number,
  title,
  children,
  delay = 0,
}: {
  id: string;
  number: string;
  title: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="scroll-mt-28"
    >
      <div className="flex items-baseline gap-4 mb-5">
        <span
          className="font-mono text-sm font-bold tracking-wider"
          style={{ color: "var(--accent-text)" }}
        >
          {number}
        </span>
        <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
          {title}
        </h2>
      </div>
      <div className="space-y-4 text-[15px] md:text-base leading-[1.8] text-gray-300">
        {children}
      </div>
    </motion.section>
  );
}

// ─── Callout Box ───────────────────────────────────────────────────────────────
function Callout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="relative rounded-lg px-5 py-4 my-4 text-sm md:text-[15px] leading-relaxed text-gray-200"
      style={{
        background: "rgba(99, 91, 255, 0.06)",
        border: "1px solid rgba(99, 91, 255, 0.18)",
      }}
    >
      <div
        className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-lg"
        style={{ background: "var(--accent)" }}
      />
      {children}
    </div>
  );
}

// ─── Bullet List ───────────────────────────────────────────────────────────────
function BulletItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span
        className="mt-[10px] h-1.5 w-1.5 rounded-full flex-shrink-0"
        style={{ background: "var(--accent)" }}
      />
      <span>{children}</span>
    </li>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function CookiePolicyPage() {
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const sectionRefs = useRef<Map<string, IntersectionObserverEntry>>(new Map());

  useEffect(() => {
    const callback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        sectionRefs.current.set(entry.target.id, entry);
      });

      const visibleSections = Array.from(sectionRefs.current.values())
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

      if (visibleSections.length > 0) {
        setActiveSection(visibleSections[0].target.id);
      }
    };

    const observer = new IntersectionObserver(callback, {
      rootMargin: "-100px 0px -60% 0px",
      threshold: 0,
    });

    TOC_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleTocClick = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <PageBackground />

      {/* ── Top Navigation Bar ─────────────────────────────────────────── */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl"
        style={{
          background: "rgba(10, 10, 10, 0.75)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-3 group focus:outline-none"
          >
            <Image
              alt="HUZ Logo"
              className="h-6 w-auto object-contain transition-transform group-hover:scale-105"
              height={28}
              width={28}
              priority
              src="/logo.png"
            />
            <span className="text-lg font-bold tracking-widest text-white select-none">
              HUZ<span style={{ color: "var(--accent-text)" }}>.</span>
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-400 hover:text-white transition-colors"
              style={{ background: "rgba(255,255,255,0.05)" }}
              aria-label="Table of contents"
            >
              {mobileMenuOpen ? <X size={18} /> : <List size={18} />}
            </button>

            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium transition-colors duration-200 px-3 py-1.5 rounded-full"
              style={{
                color: "var(--text-muted)",
                border: "1px solid var(--border)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "var(--text-secondary)";
                e.currentTarget.style.borderColor = "var(--border-accent)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "var(--text-muted)";
                e.currentTarget.style.borderColor = "var(--border)";
              }}
            >
              <ChevronLeft size={12} />
              Back to Home
            </Link>
          </div>
        </div>
      </motion.header>

      {/* ── Mobile TOC Drawer ──────────────────────────────────────────── */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="fixed top-16 left-0 right-0 z-40 lg:hidden backdrop-blur-xl p-4"
          style={{
            background: "rgba(10, 10, 10, 0.95)",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <p
            className="text-[10px] font-bold tracking-[0.2em] uppercase mb-3"
            style={{ color: "var(--text-muted)" }}
          >
            On this page
          </p>
          <nav className="flex flex-col gap-1">
            {TOC_ITEMS.map(({ id, number, title }) => (
              <button
                key={id}
                onClick={() => handleTocClick(id)}
                className={`text-left text-sm px-3 py-2 rounded-md transition-all duration-200 ${
                  activeSection === id
                    ? "text-white"
                    : "text-gray-400 hover:text-gray-300"
                }`}
                style={
                  activeSection === id
                    ? {
                        background: "rgba(99, 91, 255, 0.1)",
                        borderLeft: "2px solid var(--accent)",
                      }
                    : {}
                }
              >
                <span
                  className="font-mono text-xs mr-2"
                  style={{
                    color:
                      activeSection === id
                        ? "var(--accent-text)"
                        : "var(--text-muted)",
                  }}
                >
                  {number}
                </span>
                {title}
              </button>
            ))}
          </nav>
        </motion.div>
      )}

      {/* ── Main Content ───────────────────────────────────────────────── */}
      <main id="main-content" className="relative z-10 pt-28 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="max-w-3xl mb-16"
          >
            <div className="flex items-center gap-3 mb-6">
              <span
                className="inline-block px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase"
                style={{
                  color: "var(--accent-text)",
                  background: "var(--accent-subtle)",
                  border: "1px solid rgba(99, 91, 255, 0.2)",
                }}
              >
                Legal
              </span>
              <span className="text-xs text-gray-400">
                Last updated — August 2026
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1] mb-6">
              Cookie{" "}
              <span style={{ color: "var(--accent-text)" }}>Policy</span>
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-gray-400 max-w-2xl">
              <span className="text-white font-medium">
                What We Use & How to Switch It Off.
              </span>{" "}
              The small files that make a site work, and the few we use to
              understand how ours is performing. Here is exactly what each one
              does and how you can control them.
            </p>
          </motion.div>

          {/* Two-Column Layout */}
          <div className="flex gap-12 lg:gap-16 xl:gap-20">
            {/* Main Content Column */}
            <div className="flex-1 min-w-0 max-w-3xl space-y-16">
              {/* Section 1 */}
              <Section
                id="what-cookies-are"
                number="01"
                title="What Cookies Are"
                delay={0.1}
              >
                <p>
                  Cookies are tiny text files that a website stores on your
                  device. They let a site remember things between pages and
                  visits. Some are essential to make the site work properly;
                  others are optional and simply help us understand how our
                  content is being read so we can improve it. We keep our cookie
                  use to an absolute minimum.
                </p>
                <Callout>
                  <strong className="text-white">In plain English:</strong> We
                  use the few cookies needed to run the site, plus optional
                  analytics that stay off until you allow them. We do not use
                  cookies to follow you around the web or sell your data.
                </Callout>
              </Section>

              {/* Section 2 */}
              <Section
                id="cookies-we-use"
                number="02"
                title="The Cookies We Use"
                delay={0.1}
              >
                <p>
                  We divide our cookies into two simple categories:
                </p>
                <ul className="space-y-3 mt-2">
                  <BulletItem>
                    <strong className="text-white">
                      Essential (Always On):
                    </strong>{" "}
                    These keep the site working safely. They handle page loading,
                    security routing, and remembering whether you accepted or
                    declined this cookie policy. Because the site cannot function
                    without them, they cannot be turned off.
                  </BulletItem>
                  <BulletItem>
                    <strong className="text-white">
                      Analytics (Off Until Allowed):
                    </strong>{" "}
                    We use Google Analytics to see aggregate, anonymized
                    usage—like which case studies are read the most, where
                    visitors are coming from, and if any pages are loading slowly.
                    We only turn these on if you click &ldquo;Accept&rdquo; on our
                    cookie banner.
                  </BulletItem>
                </ul>
              </Section>

              {/* Section 3 */}
              <Section
                id="no-advertising-trackers"
                number="03"
                title="No Advertising Trackers"
                delay={0.1}
              >
                <p>
                  We build custom software and AI workflows; we do not sell ads.
                  Therefore, we do not run third-party advertising or cross-site
                  marketing trackers (like Meta Pixels) on this site.
                </p>
                <Callout>
                  If that ever changes, we will update this page and ask for your
                  consent first.
                </Callout>
              </Section>

              {/* Section 4 */}
              <Section
                id="manage-cookies"
                number="04"
                title="How to Manage Your Cookies"
                delay={0.1}
              >
                <p>You are in control of your data. You can:</p>
                <ul className="space-y-3 mt-2">
                  <BulletItem>
                    Change your mind at any time by updating your preferences in
                    our Cookie Settings banner.
                  </BulletItem>
                  <BulletItem>
                    Block or delete cookies entirely in your browser settings
                    (Chrome, Safari, Firefox, and Edge all allow this).
                  </BulletItem>
                  <BulletItem>
                    Opt out of Google Analytics across the entire web using
                    Google&apos;s official browser add-on.
                  </BulletItem>
                </ul>
                <Callout>
                  <strong className="text-white">Please note:</strong> Blocking
                  essential cookies in your browser may cause parts of our website
                  to break or display incorrectly, but blocking analytics will not
                  affect your browsing experience.
                </Callout>
              </Section>

              {/* Section 5 */}
              <Section
                id="changes-contact"
                number="05"
                title="Changes & Contact"
                delay={0.1}
              >
                <p>
                  If our use of cookies changes, we will update this page. For the
                  bigger picture on how we handle data (especially regarding
                  client AI projects), read our{" "}
                  <Link
                    href="/privacy"
                    className="font-medium transition-colors duration-200"
                    style={{ color: "var(--accent-text)" }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "#8b85ff")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "var(--accent-text)")
                    }
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
                <Callout>
                  If you have any questions, email us at{" "}
                  <a
                    href="mailto:info@huzsolutions.com"
                    className="font-medium transition-colors duration-200"
                    style={{ color: "var(--accent-text)" }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "#8b85ff")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "var(--accent-text)")
                    }
                  >
                    info@huzsolutions.com
                  </a>
                  .
                </Callout>
              </Section>

              {/* Closing Divider */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="pt-12"
                style={{ borderTop: "1px solid var(--border)" }}
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <p className="text-sm text-gray-400">
                    Questions about cookies?{" "}
                    <a
                      href="mailto:info@huzsolutions.com"
                      className="transition-colors duration-200 font-medium"
                      style={{ color: "var(--accent-text)" }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.color = "#8b85ff")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.color = "var(--accent-text)")
                      }
                    >
                      info@huzsolutions.com
                    </a>
                  </p>
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-200"
                    style={{ color: "var(--text-muted)" }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "var(--text-secondary)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "var(--text-muted)")
                    }
                  >
                    <ArrowUpRight size={14} />
                    Back to Home
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* Sticky TOC Column (Desktop) */}
            <motion.aside
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="hidden lg:block w-64 xl:w-72 flex-shrink-0"
            >
              <div className="sticky top-28">
                <div
                  className="rounded-xl p-5"
                  style={{
                    background: "rgba(26, 26, 26, 0.6)",
                    border: "1px solid var(--border)",
                    backdropFilter: "blur(12px)",
                  }}
                >
                  <p
                    className="text-[10px] font-bold tracking-[0.2em] uppercase mb-4"
                    style={{ color: "var(--text-muted)" }}
                  >
                    On this page
                  </p>
                  <nav className="flex flex-col gap-0.5">
                    {TOC_ITEMS.map(({ id, number, title }) => {
                      const isActive = activeSection === id;
                      return (
                        <button
                          key={id}
                          onClick={() => handleTocClick(id)}
                          className="text-left text-[13px] px-3 py-2 rounded-lg transition-all duration-300 group"
                          style={{
                            color: isActive ? "#fff" : "var(--text-muted)",
                            background: isActive
                              ? "rgba(99, 91, 255, 0.1)"
                              : "transparent",
                            borderLeft: isActive
                              ? "2px solid var(--accent)"
                              : "2px solid transparent",
                          }}
                          onMouseEnter={(e) => {
                            if (!isActive) {
                              e.currentTarget.style.color =
                                "var(--text-secondary)";
                              e.currentTarget.style.background =
                                "rgba(255,255,255,0.03)";
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (!isActive) {
                              e.currentTarget.style.color =
                                "var(--text-muted)";
                              e.currentTarget.style.background = "transparent";
                            }
                          }}
                        >
                          <span
                            className="font-mono text-[10px] mr-1.5 transition-colors duration-300"
                            style={{
                              color: isActive
                                ? "var(--accent-text)"
                                : "var(--text-muted)",
                            }}
                          >
                            {number}
                          </span>
                          {title}
                        </button>
                      );
                    })}
                  </nav>
                </div>

                <div className="mt-6 px-5">
                  <div
                    className="h-px w-full mb-4"
                    style={{ background: "var(--border)" }}
                  />
                  <p className="text-[11px] leading-relaxed text-gray-400">
                    Minimal cookies. Maximum transparency.
                    <br />
                    No trackers, no profiling.
                  </p>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </main>

      {/* ── Footer ─────────────────────────────────────────────────────── */}
      <footer
        className="relative z-10"
        style={{
          borderTop: "1px solid var(--border)",
          background: "var(--bg-primary)",
        }}
      >
        <div className="container mx-auto px-4 md:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 group focus:outline-none"
            >
              <Image
                alt="HUZ Logo"
                className="h-5 w-auto object-contain transition-transform group-hover:scale-105"
                height={24}
                width={24}
                src="/logo.png"
              />
              <span className="text-base font-bold tracking-widest text-white select-none">
                HUZ<span style={{ color: "var(--accent-text)" }}>.</span>
              </span>
            </Link>
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>
              &copy; {new Date().getFullYear()} All rights reserved.
            </span>
          </div>
          <div className="flex items-center gap-5">
            <Link
              href="/privacy"
              className="text-xs transition-colors duration-200"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--text-secondary)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--text-muted)")
              }
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-xs transition-colors duration-200"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--text-secondary)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--text-muted)")
              }
            >
              Terms of Service
            </Link>
            <Link
              href="/"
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
              Back to Home
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
