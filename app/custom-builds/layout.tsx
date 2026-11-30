import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Custom Web Apps & AI Automation | HUZ",
  description:
    "HUZ designs and builds custom web apps, AI automations, dashboards and integrations. Clean code, clear timelines, and full ownership of everything we build.",
  alternates: { canonical: "/custom-builds" },
};

export default function CustomBuildsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
