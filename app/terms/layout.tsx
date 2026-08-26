import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions — HUZ Solutions",
  description:
    "Read the terms and conditions that govern how HUZ Solutions operates. Written in plain English with honest expectations from day one.",
};

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
