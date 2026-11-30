import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ShoppingBag,
  CalendarCheck,
  Building2,
  Search,
  Wrench,
  RefreshCw,
} from "lucide-react";
import SiteNav from "@/components/SiteNav";
import FreeCheckForm from "@/components/FreeCheckForm";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Website Accessibility Audits & Fixes | HUZ",
  description:
    "We find and fix accessibility issues in your website's code. Any platform, no rebuild, no overlay widgets, and monthly re-checks to keep it fixed. Get a free 5-issue check.",
  keywords: [
    "website accessibility audit",
    "accessibility fixes",
    "WCAG 2.2",
    "European Accessibility Act",
    "EAA compliance",
    "Shopify accessibility",
    "WooCommerce accessibility",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Website Accessibility Audits & Fixes | HUZ",
    description:
      "Accessibility issues found, fixed in your code and kept fixed. Any platform, no rebuild, no overlay widgets.",
    type: "website",
    locale: "en_US",
    url: "https://huzsolutions.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Accessibility Audits & Fixes | HUZ",
    description:
      "Accessibility issues found, fixed in your code and kept fixed. Any platform, no rebuild, no overlay widgets.",
  },
};

// ─── Content ───────────────────────────────────────────────────────────────────
const TRUST = [
  "Tested against WCAG 2.2 AA",
  "Aligned with EN 301 549, the EU standard",
  "Checked with axe, Lighthouse and the NVDA screen reader",
  "Real code fixes, never overlays",
];

const AUDIENCES = [
  {
    Icon: ShoppingBag,
    title: "Online stores",
    body: "Shoppers who use a screen reader or keyboard should be able to browse, add to cart and pay. We make sure they can.",
  },
  {
    Icon: CalendarCheck,
    title: "Booking and ticketing sites",
    body: "Search, pick a date, book, pay. Every step works for every visitor.",
  },
  {
    Icon: Building2,
    title: "Web agencies",
    body: "Offer accessibility to your clients under your own brand. We do the work quietly in the background.",
  },
];

const STEPS = [
  {
    Icon: Search,
    title: "Free check",
    body: "We scan your site and explain five real issues we found, in plain English. One page, no jargon, no obligation.",
  },
  {
    Icon: Wrench,
    title: "Audit + fix sprint",
    body: "We test your key pages by hand and with tools, then fix every issue directly in your code. You get a before-and-after report showing each fix.",
  },
  {
    Icon: RefreshCw,
    title: "Monthly care",
    body: "Sites change, and new issues creep in. Every month we re-check your key pages, fix anything new and send you a short report.",
  },
];

const RESULTS = [
  { value: "216 → 0", label: "elements failing automated checks (axe)" },
  { value: "91 → 100", label: "Lighthouse accessibility score" },
  { value: "7 of 7", label: "keyboard and screen-reader checks now pass" },
];

const PLANS = [
  {
    name: "Audit + Fix Sprint",
    price: "$390",
    suffix: "one-off, from",
    features: [
      "Full audit of your key pages",
      "Code fixes for every issue we find",
      "Before-and-after report",
      "Delivered in 5–10 working days",
    ],
    featured: false,
  },
  {
    name: "Monthly Care",
    price: "$149",
    suffix: "per month",
    features: [
      "Monthly re-check of your key pages",
      "Fixes for new issues (up to 2 hours)",
      "Short monthly report",
      "Cancel anytime",
    ],
    featured: true,
  },
];

const FAQS = [
  {
    q: "Will this make my site legally compliant?",
    a: "No one can honestly promise that, so be careful of anyone who does. Laws are enforced country by country, and tools catch only part of the issues. We fix what we find against WCAG 2.2 AA, the standard the EU uses, and document every fix so you can show the work.",
  },
  {
    q: "Which platforms do you work with?",
    a: "All of them: Shopify, WooCommerce, WordPress, React, Next.js and custom code. On hosted builders like Wix or Squarespace some fixes aren't possible, and we'll tell you which before you pay.",
  },
  {
    q: "Will you rebuild my website?",
    a: "No. We fix your existing site. Your design, content and setup stay exactly as they are.",
  },
  {
    q: "What access do you need?",
    a: "Theme or code access, or a staging copy. We never need payment or customer data.",
  },
  {
    q: "Is my business covered by the EU law?",
    a: "If you sell to EU consumers online, probably yes. Microenterprises (under 10 staff and under €2 million turnover) are largely exempt. Not sure? Ask in your free check.",
  },
  {
    q: "What if my site changes after the fix?",
    a: "That's what Monthly Care is for. We catch new issues before they pile up.",
  },
  {
    q: "Can I cancel Monthly Care?",
    a: "Yes, anytime. No contracts.",
  },
];

// ─── Small building blocks ─────────────────────────────────────────────────────
function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="badge mb-5">{eyebrow}</p>
      <h2 id={id} className="text-3xl font-bold tracking-tight text-white md:text-5xl" style={{ letterSpacing: "-0.03em" }}>
        {title}
      </h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-text-secondary">{intro}</p>}
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      <SiteNav />

      <main id="main-content">
        {/* 1. Hero */}
        <section aria-labelledby="hero-headline" className="relative overflow-hidden pb-20 pt-40 md:pb-28 md:pt-48">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(ellipse 70% 50% at 50% 30%, rgba(99,91,255,0.16), transparent 70%)" }}
          />
          <div className="container relative text-center">
            <p className="badge mb-6">Website accessibility, done properly</p>
            <h1
              id="hero-headline"
              className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight text-white md:text-6xl lg:text-7xl"
              style={{ lineHeight: 1.08, letterSpacing: "-0.035em" }}
            >
              Website accessibility, fixed in your code{" "}
              <span className="text-[#918BFF]">and kept fixed.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl">
              We find what stops people with disabilities from using your site, fix it in your existing code, and
              re-check it every month. Any platform. No rebuild. No overlay widgets.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="#free-check" className="btn-primary">
                Get my free 5-issue check
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link href="/case-study/accessible-online-store" className="btn-secondary">
                See a real before and after
              </Link>
            </div>
            <p className="mt-6 text-sm text-text-secondary">
              Free check in 48 hours · No card needed · Fixes from $390
            </p>
          </div>
        </section>

        {/* 2. Trust strip */}
        <section aria-label="How we test" className="border-y border-white/10 bg-[#0d0d0d]">
          <ul className="container flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-6 text-sm text-white/80">
            {TRUST.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check size={16} className="text-[#4ade80]" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* 3. Why now */}
        <section aria-labelledby="why-now" className="section">
          <div className="container grid items-start gap-12 md:grid-cols-2">
            <div>
              <p className="badge mb-5">Why now</p>
              <h2 id="why-now" className="text-3xl font-bold tracking-tight text-white md:text-5xl" style={{ letterSpacing: "-0.03em" }}>
                The EU accessibility law already covers online sales
              </h2>
            </div>
            <div className="space-y-5 text-lg leading-relaxed text-white/80">
              <p>
                Since 28 June 2025, the European Accessibility Act has required online stores, booking sites, banking
                and transport services to be usable by people with disabilities. It applies to businesses outside the
                EU too, if they sell to EU customers.
              </p>
              <p>
                Most sites still fail the basics: images with no description, text too faint to read, and checkout
                forms a screen reader can&apos;t use.
              </p>
              <p>
                <strong className="text-white">Widgets won&apos;t fix it.</strong> They sit on top of the problem. In
                2025 the US FTC fined accessiBe $1 million for claiming its widget made websites compliant. Real fixes
                happen in the code, and that&apos;s the only kind we do.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Who we help */}
        <section aria-labelledby="who-we-help" className="section pt-0">
          <div className="container">
            <SectionHeading id="who-we-help" eyebrow="Who we help" title="Built for sites that sell, book and serve" />
            <ul className="grid gap-6 md:grid-cols-3">
              {AUDIENCES.map(({ Icon, title, body }) => (
                <li key={title} className="rounded-2xl border border-white/10 bg-[#141414] p-7">
                  <Icon size={28} className="text-[#918BFF]" aria-hidden="true" />
                  <h3 className="mt-5 text-xl font-semibold text-white">{title}</h3>
                  <p className="mt-3 leading-relaxed text-text-secondary">{body}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-center text-text-secondary">
              Not selling online? The EU law may not cover you. Ask, and we&apos;ll give you a straight answer.
            </p>
          </div>
        </section>

        {/* 5. How it works */}
        <section id="how-it-works" aria-labelledby="how-heading" className="section bg-[#0d0d0d]">
          <div className="container">
            <SectionHeading id="how-heading" eyebrow="How it works" title="Three steps to an accessible website" />
            <ol className="grid gap-6 md:grid-cols-3">
              {STEPS.map(({ Icon, title, body }, i) => (
                <li key={title} className="rounded-2xl border border-white/10 bg-[#141414] p-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#635BFF] text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <Icon size={22} className="text-[#918BFF]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-white">{title}</h3>
                  <p className="mt-3 leading-relaxed text-text-secondary">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 6. Proof */}
        <section id="proof" aria-labelledby="proof-heading" className="section">
          <div className="container">
            <SectionHeading
              id="proof-heading"
              eyebrow="Case study"
              title="Before and after: a real online store, fixed"
              intro="We took a popular open-source online store and put it through our full process. Same design, same content. Here's what changed."
            />
            <dl className="grid gap-6 md:grid-cols-3">
              {RESULTS.map((r) => (
                <div key={r.label} className="flex flex-col rounded-2xl border border-white/10 bg-[#141414] p-7 text-center">
                  <dt className="order-2 mt-2 text-text-secondary">{r.label}</dt>
                  <dd className="text-4xl font-bold tracking-tight text-white">{r.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <figure className="overflow-hidden rounded-2xl border border-white/10 bg-[#141414]">
                <Image
                  src="/case-study/anon-before.jpg"
                  alt="The store before the fixes: pale pink buttons and grey text with low contrast."
                  width={1280}
                  height={800}
                  className="h-auto w-full"
                />
                <figcaption className="px-5 py-4 text-sm text-text-secondary">Before: 216 failing elements</figcaption>
              </figure>
              <figure className="overflow-hidden rounded-2xl border border-white/10 bg-[#141414]">
                <Image
                  src="/case-study/anon-after.jpg"
                  alt="The same store after the fixes: identical layout, with darker pink buttons and readable text."
                  width={1280}
                  height={800}
                  className="h-auto w-full"
                />
                <figcaption className="px-5 py-4 text-sm text-text-secondary">After: 0 failing elements, same design</figcaption>
              </figure>
            </div>
            <div className="mt-10 text-center">
              <Link href="/case-study/accessible-online-store" className="btn-secondary">
                Read the full case study
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* 7. Pricing */}
        <section id="pricing" aria-labelledby="pricing-heading" className="section bg-[#0d0d0d]">
          <div className="container">
            <SectionHeading id="pricing-heading" eyebrow="Pricing" title="Simple, fixed pricing. No surprises." />
            <ul className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
              {PLANS.map((plan) => (
                <li
                  key={plan.name}
                  className={`flex flex-col rounded-2xl border p-8 ${
                    plan.featured ? "border-[#918BFF]/60 bg-[#131320]" : "border-white/10 bg-[#141414]"
                  }`}
                >
                  <h3 className="text-xl font-semibold text-white">{plan.name}</h3>
                  <p className="mt-4 flex items-baseline gap-2">
                    <span className="text-5xl font-bold tracking-tight text-white">{plan.price}</span>
                    <span className="text-text-secondary">{plan.suffix}</span>
                  </p>
                  <ul className="mt-6 flex-1 space-y-3">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-white/85">
                        <Check size={18} className="mt-0.5 shrink-0 text-[#4ade80]" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href="#free-check" className={`mt-8 justify-center ${plan.featured ? "btn-primary" : "btn-secondary"}`}>
                    Start with a free check
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-center text-text-secondary">
              Bigger site or custom app? We&apos;ll quote after your free check. Agencies get partner pricing.
            </p>
          </div>
        </section>

        {/* 8. FAQ */}
        <section id="faq" aria-labelledby="faq-heading" className="section">
          <div className="container">
            <SectionHeading id="faq-heading" eyebrow="FAQ" title="Straight answers" />
            <div className="mx-auto max-w-3xl divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#141414]">
              {FAQS.map((item) => (
                <details key={item.q} className="group px-6 py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium text-white">
                    {item.q}
                    <span aria-hidden="true" className="text-2xl text-[#918BFF] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-text-secondary">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Who you'll work with */}
        <section aria-labelledby="who-heading" className="section pt-0">
          <div className="container">
            <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 rounded-2xl border border-white/10 bg-[#141414] p-8 text-center md:flex-row md:text-left">
              <div
                aria-hidden="true"
                className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-[#635BFF] text-3xl font-bold text-white"
              >
                H
              </div>
              <div>
                <h2 id="who-heading" className="text-2xl font-bold text-white">
                  You talk to the person fixing your site
                </h2>
                <p className="mt-3 leading-relaxed text-text-secondary">
                  I&apos;m Haseeb, the developer behind HUZ. I&apos;m a computer science graduate and have built websites
                  and web apps for clients since 2023. No account managers and no handoffs: you deal with me from the
                  first check to the last fix.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 10. Final call to action + form */}
        <section id="free-check" aria-labelledby="free-check-heading" className="section bg-[#0d0d0d]">
          <div className="container grid items-start gap-12 md:grid-cols-2">
            <div>
              <p className="badge mb-5">Free check</p>
              <h2 id="free-check-heading" className="text-3xl font-bold tracking-tight text-white md:text-5xl" style={{ letterSpacing: "-0.03em" }}>
                Find out what&apos;s broken on your site, free
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-white/80">
                Send us your website address. Within 48 hours you&apos;ll get five real issues, explained in plain
                English, and what it would take to fix them.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#111111] p-6 md:p-8">
              <FreeCheckForm />
            </div>
          </div>
        </section>

        {/* 11. Footer line */}
        <section aria-label="Other services" className="border-t border-white/10">
          <p className="container py-10 text-center text-white/80">
            Need something built? HUZ also designs and builds custom web apps, AI automations and dashboards.{" "}
            <Link href="/custom-builds" className="font-semibold text-[#918BFF] underline underline-offset-4">
              See custom builds
            </Link>
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
}
