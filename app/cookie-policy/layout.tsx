import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy — HUZ Solutions",
  description:
    "What cookies we use, how to switch them off, and why we keep our cookie use to an absolute minimum. No advertising trackers, no profiling.",
};

export default function CookiePolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
