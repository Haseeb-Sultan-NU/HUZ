"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import ContactDrawer from "@/components/ContactDrawer";

const FacebookIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const InstagramIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const LinkedinIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const SERVICES_LINKS = [
  { name: "Web Development", href: "/services/web-development" },
  { name: "AI Automation", href: "/services/ai-automation" },
  { name: "Data & Analytics", href: "/services/data-analytics" },
  { name: "Software Integration", href: "/services/software-integration" },
  { name: "UI/UX Design", href: "/custom-builds#services" },
];

const AGENCY_LINKS = [
  { name: "Why HUZ", href: "/custom-builds#about" },
  { name: "Engineering Process", href: "/custom-builds#process" },
  { name: "Our work", href: "/custom-builds#work" },
  { name: "Contact", href: "#" }, // Managed by onClick handler now
];

const ACCESSIBILITY_LINKS = [
  { name: "Free 5-issue check", href: "/#free-check" },
  { name: "How it works", href: "/#how-it-works" },
  { name: "Pricing", href: "/#pricing" },
  { name: "Case study", href: "/case-study/accessible-online-store" },
];

const COMPLIANCE_LINKS = [
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Terms of Service", href: "/terms" },
  { name: "Cookie Preferences", href: "/cookie-policy" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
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
      <footer className="bg-[#0A0A0A] pt-16 pb-8 border-t border-white/10">
        <div className="container mx-auto px-4">
          {/* Main Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 lg:gap-8">
            
            {/* Column 1: Brand & Mission */}
            <div className="lg:col-span-2 flex flex-col gap-6">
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
              <p className="text-white/70 text-sm leading-relaxed max-w-sm">
                We find and fix accessibility issues in your website&apos;s code, then keep it fixed every month. We also build custom web apps and AI automations.
              </p>
              <a 
                href="mailto:info@huzsolutions.com" 
                className="block mt-6 mb-4 text-sm font-medium text-text-secondary hover:text-[#918BFF] transition-colors"
              >
                info@huzsolutions.com
              </a>
              <div className="flex items-center gap-4 mt-2">
                {[
                  { Icon: FacebookIcon, href: "https://www.facebook.com/share/19bo3ELKbV/", label: "Facebook" },
                  { Icon: InstagramIcon, href: "https://www.instagram.com/huzsolutions_?igsi=dXRxemR2a3Z4aWRh", label: "Instagram" },
                  { Icon: LinkedinIcon, href: "https://www.linkedin.com/company/huz-solutions/", label: "LinkedIn" }
                ].map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/60 hover:text-white transition-colors duration-300"
                    aria-label={label}
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            {/* Column: Accessibility (main offer) */}
            <div className="flex flex-col gap-4">
              <h2 className="text-white font-bold text-sm tracking-wide">Accessibility</h2>
              <ul className="flex flex-col gap-3">
                {ACCESSIBILITY_LINKS.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-sm text-white/70 hover:text-white transition-colors duration-300">{link.name}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Capabilities */}
            <div className="flex flex-col gap-4">
              <h2 className="text-white font-bold text-sm tracking-wide">Custom builds</h2>
              <ul className="flex flex-col gap-3">
                {SERVICES_LINKS.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-sm text-white/70 hover:text-white transition-colors duration-300">{link.name}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Company */}
            <div className="flex flex-col gap-4">
              <h2 className="text-white font-bold text-sm tracking-wide">Agency</h2>
              <ul className="flex flex-col gap-3">
                {AGENCY_LINKS.map((link) => (
                  <li key={link.name}>
                    {link.name === "Contact" ? (
                      <button onClick={openDrawer} className="text-sm text-white/70 hover:text-white transition-colors duration-300">{link.name}</button>
                    ) : (
                      <Link href={link.href} className="text-sm text-white/70 hover:text-white transition-colors duration-300">{link.name}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Legal & Resources */}
            <div className="flex flex-col gap-4">
              <h2 className="text-white font-bold text-sm tracking-wide">Compliance</h2>
              <ul className="flex flex-col gap-3">
                {COMPLIANCE_LINKS.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-sm text-white/70 hover:text-white transition-colors duration-300">{link.name}</Link>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Bottom Bar */}
          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/70">
              &copy; {currentYear} HUZ. All rights reserved.
            </p>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-sm text-white/70">All services online.</span>
            </div>
          </div>
        </div>
      </footer>
      <ContactDrawer isOpen={isDrawerOpen} onClose={closeDrawer} />
    </>
  );
}
