"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, List, X } from "lucide-react";

// ─── TOC Data ──────────────────────────────────────────────────────────────────
const TOC_ITEMS = [
  { id: "who-we-are", number: "01", title: "Who We Are" },
  { id: "what-we-collect", number: "02", title: "What We Collect" },
  { id: "how-we-use-it", number: "03", title: "How We Use It" },
  { id: "ai-data-processing", number: "04", title: "AI Data Processing" },
  { id: "who-we-share-with", number: "05", title: "Who We Share With" },
  { id: "security-your-rights", number: "06", title: "Security & Your Rights" },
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
export default function PrivacyPage() {
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const sectionRefs = useRef<Map<string, IntersectionObserverEntry>>(new Map());

  // Intersection Observer for active TOC highlighting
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
            {/* Mobile TOC toggle */}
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
              Privacy{" "}
              <span style={{ color: "var(--accent-text)" }}>Policy</span>
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-gray-400 max-w-2xl">
              <span className="text-white font-medium">
                What we collect, why we collect it, and how we look after it.
              </span>{" "}
              We wrote this policy the way we&apos;d explain it to you on a call,
              not buried in legal boilerplate. We only describe what we actually
              do.
            </p>
          </motion.div>

          {/* Two-Column Layout */}
          <div className="flex gap-12 lg:gap-16 xl:gap-20">
            {/* Main Content Column */}
            <div className="flex-1 min-w-0 max-w-3xl space-y-16">
              {/* Section 1 */}
              <Section
                id="who-we-are"
                number="01"
                title="Who We Are"
                delay={0.1}
              >
                <p>
                  HUZ Solutions is a custom web development and AI automation
                  agency. Throughout this policy, &ldquo;HUZ,&rdquo;
                  &ldquo;we,&rdquo; &ldquo;us,&rdquo; and &ldquo;our&rdquo; mean
                  this business. This policy covers our website at huzsolutions.com
                  and the people we interact with through it—visitors, prospective
                  clients, and the businesses we build for.
                </p>
                <Callout>
                  If you ever want to know exactly what data we hold about you,
                  just email us at{" "}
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

              {/* Section 2 */}
              <Section
                id="what-we-collect"
                number="02"
                title="What We Collect"
                delay={0.1}
              >
                <p>
                  We only collect information in a few specific situations:
                </p>
                <ul className="space-y-3 mt-2">
                  <BulletItem>
                    <strong className="text-white">When you contact us:</strong>{" "}
                    If you use our website&apos;s contact drawer or email us
                    directly, we collect your name, email address, and any project
                    details you choose to share with us.
                  </BulletItem>
                  <BulletItem>
                    <strong className="text-white">When you browse:</strong> Like
                    most modern websites, ours records basic technical data (like
                    browser type and general location) through cookies and
                    analytics to help us understand how the site performs.
                  </BulletItem>
                  <BulletItem>
                    <strong className="text-white">When we build for you:</strong>{" "}
                    To engineer your systems, we may require access to your hosting
                    environments, API keys, or existing databases.
                  </BulletItem>
                </ul>
              </Section>

              {/* Section 3 */}
              <Section
                id="how-we-use-it"
                number="03"
                title="How We Use It"
                delay={0.1}
              >
                <p>
                  We use your information strictly to do the work. We use it to:
                </p>
                <ul className="space-y-3 mt-2">
                  <BulletItem>
                    Reply to your inquiries and scope your project (the first reply
                    always comes from a real person).
                  </BulletItem>
                  <BulletItem>
                    Engineer, deploy, and manage your custom software and AI
                    systems.
                  </BulletItem>
                  <BulletItem>
                    Understand how our website is used so we can make it faster and
                    clearer.
                  </BulletItem>
                </ul>
                <Callout>
                  We do not profile you, and we will never add your email to a
                  marketing or newsletter list without your explicit, separate
                  consent.
                </Callout>
              </Section>

              {/* Section 4 */}
              <Section
                id="ai-data-processing"
                number="04"
                title="AI Data Processing (Client Projects)"
                delay={0.1}
              >
                <p>
                  Because we build AI automation workflows, we often connect your
                  systems to third-party Large Language Models (like OpenAI&apos;s
                  API). We operate on a strict pass-through basis.
                </p>
                <Callout>
                  When your systems process data through the AI tools we build for
                  you, that data is sent strictly to execute the task. HUZ
                  Solutions does not store your proprietary business data or your
                  customers&apos; data to train our own internal agency AI models.
                </Callout>
              </Section>

              {/* Section 5 */}
              <Section
                id="who-we-share-with"
                number="05"
                title="Who We Share With"
                delay={0.1}
              >
                <p>
                  We do not sell your data. We share it only with trusted
                  infrastructure providers who help us run the agency and build
                  your tools. This includes:
                </p>
                <ul className="space-y-3 mt-2">
                  <BulletItem>
                    <strong className="text-white">Hosting & Compute:</strong>{" "}
                    Providers like Vercel and AWS where our code and your projects
                    live.
                  </BulletItem>
                  <BulletItem>
                    <strong className="text-white">AI Providers:</strong> APIs like
                    OpenAI or Anthropic, necessary for powering the automation
                    features we build.
                  </BulletItem>
                  <BulletItem>
                    <strong className="text-white">Analytics:</strong> Standard
                    tools like Google Analytics for aggregate website usage insight.
                  </BulletItem>
                </ul>
              </Section>

              {/* Section 6 */}
              <Section
                id="security-your-rights"
                number="06"
                title="Security & Your Rights"
                delay={0.1}
              >
                <p>
                  We take sensible, proportionate steps to protect your information
                  by limiting who can see what and utilizing secure,
                  industry-standard providers. However, no internet transmission is
                  ever 100% secure.
                </p>
                <p>
                  Wherever you are located, you have the right to:
                </p>
                <ul className="space-y-3 mt-2">
                  <BulletItem>
                    Ask to see what personal data we hold about you.
                  </BulletItem>
                  <BulletItem>
                    Ask us to correct anything that is wrong.
                  </BulletItem>
                  <BulletItem>
                    Ask us to completely delete your data.
                  </BulletItem>
                </ul>
                <Callout>
                  To exercise any of these rights, simply email{" "}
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
                  . We will handle it promptly and without charge.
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
                    Questions about this policy?{" "}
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

                {/* Decorative accent below TOC */}
                <div className="mt-6 px-5">
                  <div
                    className="h-px w-full mb-4"
                    style={{ background: "var(--border)" }}
                  />
                  <p className="text-[11px] leading-relaxed text-gray-400">
                    Written in plain English.
                    <br />
                    No legal jargon, no hidden clauses.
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
