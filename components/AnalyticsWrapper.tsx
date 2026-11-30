"use client";

import { useState, useEffect } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";

export default function AnalyticsWrapper() {
  const [hasConsent, setHasConsent] = useState(false);

  useEffect(() => {
    const checkConsent = () => {
      const consent = localStorage.getItem("huz_cookie_consent");
      console.log("1. Storage check: The saved cookie value is ->", consent);

      // Checking for both "true" and "all" just in case!
      if (consent === "true" || consent === "all") {
        setHasConsent(true);
      } else {
        setHasConsent(false);
      }
    };

    checkConsent();
    window.addEventListener("storage", checkConsent);
    return () => window.removeEventListener("storage", checkConsent);
  }, []);

  console.log("2. Render check: Is GA allowed to load? ->", hasConsent);

  if (!hasConsent) return null;

  return <GoogleAnalytics gaId="G-LR2ER2TKKX" />;
}