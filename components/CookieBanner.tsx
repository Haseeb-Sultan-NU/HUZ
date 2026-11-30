"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const STORAGE_KEY = "huz_cookie_consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Small delay so it doesn't flash on first paint
    const timer = setTimeout(() => {
      const consent = localStorage.getItem(STORAGE_KEY);
      if (!consent) {
        setVisible(true);
      }
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const handleAccept = () => {
    localStorage.setItem(STORAGE_KEY, "all");
    setVisible(false);
  };

  const handleEssential = () => {
    localStorage.setItem(STORAGE_KEY, "essential");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          role="region"
          aria-label="Cookie consent"
          className="fixed bottom-0 left-0 right-0 z-[60]"
          style={{
            background: "rgba(17, 17, 17, 0.95)",
            borderTop: "1px solid rgba(255, 255, 255, 0.08)",
            backdropFilter: "blur(16px)",
          }}
        >
          <div className="container mx-auto px-4 md:px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            {/* Text */}
            <p className="text-sm text-gray-400 max-w-2xl leading-relaxed">
              We use essential cookies to keep the site running and optional
              analytics to understand how it performs.{" "}
              <Link
                href="/cookie-policy"
                className="font-medium transition-colors duration-200 underline underline-offset-2"
                style={{ color: "var(--accent-text)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "#8b85ff")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--accent-text)")
                }
              >
                Read our Cookie Policy
              </Link>
            </p>

            {/* Buttons */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <button
                onClick={handleEssential}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 text-gray-300 hover:text-white"
                style={{
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  background: "transparent",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.25)";
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.04)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.12)";
                  e.currentTarget.style.background = "transparent";
                }}
              >
                Essential Only
              </button>
              <button
                onClick={handleAccept}
                className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-all duration-200"
                style={{
                  background: "var(--accent)",
                  boxShadow: "0 0 20px rgba(99, 91, 255, 0.25)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#7c75ff";
                  e.currentTarget.style.boxShadow = "0 0 28px rgba(99, 91, 255, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "var(--accent)";
                  e.currentTarget.style.boxShadow = "0 0 20px rgba(99, 91, 255, 0.25)";
                }}
              >
                Accept All
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
