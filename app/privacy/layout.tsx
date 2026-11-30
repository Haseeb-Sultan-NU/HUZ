import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — HUZ Solutions",
  description:
    "What we collect, why we collect it, and how we look after it. Our privacy policy written in plain English with no legal jargon.",
};

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
