import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import CookieBanner from "@/components/CookieBanner";
import AnalyticsWrapper from "@/components/AnalyticsWrapper";
import MotionProvider from "@/components/MotionProvider";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://huzsolutions.com"),
  title: "HUZ — Website Accessibility & Custom Web Development",
  description:
    "HUZ finds and fixes accessibility issues in your website's code, and builds custom web apps and AI automations. Clear prices, plain English, no overlays.",
  keywords: [
    "website accessibility",
    "accessibility audit",
    "WCAG 2.2",
    "European Accessibility Act",
    "web development",
    "AI automation",
    "HUZ",
  ],
  authors: [{ name: "HUZ" }],
  openGraph: {
    title: "HUZ — Website Accessibility & Custom Web Development",
    description:
      "Accessibility issues found, fixed in your code and kept fixed. Plus custom web apps and AI automation.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "HUZ — Website Accessibility & Custom Web Development",
    description:
      "Accessibility issues found, fixed in your code and kept fixed. Plus custom web apps and AI automation.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-bg-primary text-text-primary`}
      >
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionProvider>
          {children}
          <CookieBanner />
        </MotionProvider>
        <AnalyticsWrapper />
      </body>
    </html>
  );
}