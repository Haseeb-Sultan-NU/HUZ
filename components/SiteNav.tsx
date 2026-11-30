"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";

// Shared navigation for the accessibility pages (homepage + case study).
// Plain links, a real disclosure menu on mobile, no motion tied to the cursor.
const LINKS = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Case study", href: "/case-study/accessible-online-store" },
  { label: "FAQ", href: "/#faq" },
  { label: "Custom builds", href: "/custom-builds" },
];

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed top-0 left-0 right-0 z-[90]">
      <div className="mx-auto max-w-[1200px] px-4 md:px-6" style={{ paddingTop: scrolled ? 10 : 16, transition: "padding 0.3s ease" }}>
        <nav
          aria-label="Main navigation"
          className="flex items-center justify-between rounded-2xl border px-4 py-3 md:px-5"
          style={{
            background: scrolled ? "rgba(10,10,10,0.9)" : "rgba(10,10,10,0.6)",
            borderColor: scrolled ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.07)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
          }}
        >
          <Link href="/" className="inline-flex items-center gap-3 rounded-lg">
            <Image src="/logo.png" alt="" width={32} height={32} className="h-7 w-auto" priority />
            <span className="text-xl font-bold tracking-widest text-white">
              HUZ<span className="text-[#918BFF]">.</span>
            </span>
            <span className="sr-only">HUZ home</span>
          </Link>

          <ul className="hidden lg:flex items-center gap-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="nav-link">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Link href="/#free-check" className="btn-primary !px-4 !py-2.5 text-sm">
              Free check
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <button
              ref={buttonRef}
              type="button"
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            </button>
          </div>
        </nav>

        <div
          id="mobile-menu"
          hidden={!open}
          className="lg:hidden mt-2 rounded-2xl border border-white/10 bg-[#111111] p-3"
        >
          <ul className="flex flex-col">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-lg px-3 py-3 text-base text-white/90 hover:bg-white/5"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
