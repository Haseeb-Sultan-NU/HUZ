import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import SiteNav from "@/components/SiteNav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Case Study: Fixing an Online Store's Accessibility | HUZ",
  description:
    "How we took an open-source online store from 216 failing elements to 0 and a Lighthouse accessibility score of 91 to 100, without changing its design.",
  alternates: { canonical: "/case-study/accessible-online-store" },
};

const RESULTS = [
  { metric: "Elements failing automated checks (axe-core, WCAG 2.2 AA)", before: "216", after: "0" },
  { metric: "Types of automated failure", before: "5", after: "0" },
  { metric: "Lighthouse accessibility score", before: "91", after: "100" },
  { metric: "Keyboard and screen-reader checks passed", before: "0 of 7", after: "7 of 7" },
];

const FINDINGS = [
  {
    issue: "Text and buttons too faint to read",
    who: "People with low vision, anyone on a phone in sunlight",
    wcag: "1.4.3",
    fix: "Darkened three colour values in one stylesheet. 204 elements now pass, and the design looks the same.",
  },
  {
    issue: "Icon buttons announced as “heart outline” or “bag handle outline”",
    who: "Screen reader users",
    wcag: "4.1.2",
    fix: "Gave 73 buttons and links real names (“Add to wishlist”, “Shopping cart, 0 items”) and hid 195 decorative icons.",
  },
  {
    issue: "Newsletter popup traps nobody and can’t be closed with Escape",
    who: "Keyboard and screen reader users",
    wcag: "2.1.2, 2.4.3",
    fix: "Made it a proper dialog: focus moves in, Tab stays inside, Escape closes it, focus returns to where it was.",
  },
  {
    issue: "Product buttons only appear on mouse hover",
    who: "Keyboard users",
    wcag: "2.1.1",
    fix: "The same buttons now appear when a product is reached with the keyboard.",
  },
  {
    issue: "Search, email, currency and language fields have no labels",
    who: "Screen reader and voice control users",
    wcag: "1.3.1, 4.1.2",
    fix: "Added labels that are announced but don’t change the layout.",
  },
  {
    issue: "Star ratings read as five separate “star” icons",
    who: "Screen reader users",
    wcag: "1.1.1",
    fix: "Each rating now reads as one phrase, for example “Rated 4 out of 5”.",
  },
  {
    issue: "No skip link, no main heading, skipped heading levels",
    who: "Keyboard and screen reader users",
    wcag: "2.4.1, 1.3.1",
    fix: "Added a skip-to-content link, a page heading and a consistent heading order.",
  },
  {
    issue: "Menus don’t say whether they’re open or closed",
    who: "Screen reader users",
    wcag: "4.1.2",
    fix: "Menu buttons now announce their state, and Escape closes the mobile menu.",
  },
  {
    issue: "A “someone just bought” notification loops forever",
    who: "People with attention or vestibular conditions",
    wcag: "2.2.2",
    fix: "It stays still for visitors who ask for reduced motion, and its close button is named.",
  },
  {
    issue: "A “Shop now” button nested inside a link, and tap targets under 24px",
    who: "Screen reader and touch users",
    wcag: "4.1.2, 2.5.8",
    fix: "Removed the nested button and enlarged the small links.",
  },
];

const MANUAL = [
  "First Tab press reaches a skip-to-content link",
  "Focus moves into the newsletter popup when it opens",
  "Escape closes the popup",
  "Product buttons appear on keyboard focus",
  "Header icon buttons have meaningful names",
  "The page has a main heading",
  "Star ratings are read as one value",
];

export default function CaseStudy() {
  return (
    <>
      <SiteNav />

      <main id="main-content" className="pb-10 pt-36 md:pt-44">
        <article className="container max-w-4xl">
          <header>
            <p className="badge mb-6">Case study</p>
            <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-6xl" style={{ lineHeight: 1.08, letterSpacing: "-0.035em" }}>
              An online store, made accessible without changing its design
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-white/80">
              We took a popular open-source online store, audited it with tools and by hand, and fixed every issue in
              its existing code. Same layout, same content, same look. Here&apos;s exactly what we found and changed.
            </p>
          </header>

          {/* Results */}
          <section aria-labelledby="results" className="mt-14">
            <h2 id="results" className="text-2xl font-bold text-white md:text-3xl">The results</h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full text-left">
                <caption className="sr-only">Accessibility results before and after the fixes</caption>
                <thead className="bg-[#141414] text-sm text-text-secondary">
                  <tr>
                    <th scope="col" className="px-5 py-4 font-medium">Measure</th>
                    <th scope="col" className="px-5 py-4 font-medium">Before</th>
                    <th scope="col" className="px-5 py-4 font-medium">After</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {RESULTS.map((r) => (
                    <tr key={r.metric}>
                      <th scope="row" className="px-5 py-4 font-normal text-white/85">{r.metric}</th>
                      <td className="px-5 py-4 text-lg font-semibold text-[#fca5a5]">{r.before}</td>
                      <td className="px-5 py-4 text-lg font-semibold text-[#4ade80]">{r.after}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-text-secondary">
              Notice the Lighthouse score: 91 looks healthy, yet the page had 216 failing elements and a popup keyboard
              users couldn&apos;t escape. A score alone doesn&apos;t tell you whether real people can use your site.
            </p>
          </section>

          {/* Screenshots */}
          <section aria-labelledby="looks" className="mt-16">
            <h2 id="looks" className="text-2xl font-bold text-white md:text-3xl">What it looks like</h2>
            <p className="mt-3 text-text-secondary">
              The only visible changes are slightly darker pink and grey, so text is readable, plus a clear outline
              around whatever has keyboard focus.
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <figure className="overflow-hidden rounded-2xl border border-white/10 bg-[#141414]">
                <Image src="/case-study/anon-before.jpg" alt="Store homepage before: pale pink button and light grey text." width={1280} height={800} className="h-auto w-full" />
                <figcaption className="px-5 py-4 text-sm text-text-secondary">Before</figcaption>
              </figure>
              <figure className="overflow-hidden rounded-2xl border border-white/10 bg-[#141414]">
                <Image src="/case-study/anon-after.jpg" alt="Store homepage after: same layout with a darker pink button and readable text." width={1280} height={800} className="h-auto w-full" />
                <figcaption className="px-5 py-4 text-sm text-text-secondary">After</figcaption>
              </figure>
              <figure className="overflow-hidden rounded-2xl border border-white/10 bg-[#141414]">
                <Image src="/case-study/anon-before-products.jpg" alt="Product cards before: the focused wishlist button has a faint focus outline." width={900} height={420} className="h-auto w-full" />
                <figcaption className="px-5 py-4 text-sm text-text-secondary">Before: keyboard focus is hard to see</figcaption>
              </figure>
              <figure className="overflow-hidden rounded-2xl border border-white/10 bg-[#141414]">
                <Image src="/case-study/anon-after-products.jpg" alt="Product cards after: the focused wishlist button has a clear blue outline." width={900} height={420} className="h-auto w-full" />
                <figcaption className="px-5 py-4 text-sm text-text-secondary">After: a clear focus outline</figcaption>
              </figure>
            </div>
          </section>

          {/* Findings */}
          <section aria-labelledby="findings" className="mt-16">
            <h2 id="findings" className="text-2xl font-bold text-white md:text-3xl">What we found, and how we fixed it</h2>
            <ol className="mt-6 space-y-4">
              {FINDINGS.map((f, i) => (
                <li key={f.issue} className="rounded-2xl border border-white/10 bg-[#141414] p-6">
                  <h3 className="text-lg font-semibold text-white">
                    <span className="mr-2 text-[#918BFF]">{i + 1}.</span>
                    {f.issue}
                  </h3>
                  <dl className="mt-3 grid gap-2 text-sm md:grid-cols-[140px_1fr]">
                    <dt className="text-text-secondary">Affects</dt>
                    <dd className="text-white/85">{f.who}</dd>
                    <dt className="text-text-secondary">WCAG</dt>
                    <dd className="text-white/85">{f.wcag}</dd>
                    <dt className="text-text-secondary">Fix</dt>
                    <dd className="text-white/85">{f.fix}</dd>
                  </dl>
                </li>
              ))}
            </ol>
          </section>

          {/* Manual checks */}
          <section aria-labelledby="manual" className="mt-16">
            <h2 id="manual" className="text-2xl font-bold text-white md:text-3xl">The checks tools don&apos;t do</h2>
            <p className="mt-3 text-text-secondary">
              We ran the same keyboard and screen-reader checks on both versions in a real browser.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full text-left">
                <caption className="sr-only">Keyboard and screen-reader checks before and after</caption>
                <thead className="bg-[#141414] text-sm text-text-secondary">
                  <tr>
                    <th scope="col" className="px-5 py-4 font-medium">Check</th>
                    <th scope="col" className="px-5 py-4 font-medium">Before</th>
                    <th scope="col" className="px-5 py-4 font-medium">After</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {MANUAL.map((m) => (
                    <tr key={m}>
                      <th scope="row" className="px-5 py-4 font-normal text-white/85">{m}</th>
                      <td className="px-5 py-4 text-[#fca5a5]">
                        <span className="inline-flex items-center gap-2"><X size={16} aria-hidden="true" />Fails</span>
                      </td>
                      <td className="px-5 py-4 text-[#4ade80]">
                        <span className="inline-flex items-center gap-2"><Check size={16} aria-hidden="true" />Passes</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Scope of change */}
          <section aria-labelledby="change" className="mt-16">
            <h2 id="change" className="text-2xl font-bold text-white md:text-3xl">How much code changed</h2>
            <ul className="mt-5 space-y-3 text-white/85">
              <li className="flex gap-3"><Check size={18} className="mt-1 shrink-0 text-[#4ade80]" aria-hidden="true" />One new stylesheet of 89 lines, loaded after the original. The original stylesheet was not touched.</li>
              <li className="flex gap-3"><Check size={18} className="mt-1 shrink-0 text-[#4ade80]" aria-hidden="true" />84 lines of JavaScript added below the existing script for the popup, menus and accordions.</li>
              <li className="flex gap-3"><Check size={18} className="mt-1 shrink-0 text-[#4ade80]" aria-hidden="true" />Attribute edits in the HTML: labels, names and roles. No layout or content changes.</li>
            </ul>
          </section>

          {/* Method */}
          <section aria-labelledby="method" className="mt-16">
            <h2 id="method" className="text-2xl font-bold text-white md:text-3xl">How we tested</h2>
            <p className="mt-3 leading-relaxed text-text-secondary">
              The store is{" "}
              <a href="https://github.com/codewithsadee/anon-ecommerce-website" className="text-[#918BFF] underline underline-offset-4">
                Anon by codewithsadee
              </a>
              , a free, open-source HTML, CSS and JavaScript store template. It&apos;s a demo
              project, not a paying client. We scanned both versions with axe-core (WCAG 2.2 AA rules) and Lighthouse in
              headless Chrome under the same conditions, then ran scripted keyboard checks and inspected the names
              assistive technology receives. Automated tools find only part of the issues, which is why we also check by
              hand. We don&apos;t certify legal compliance; we fix issues and document every change.
            </p>
          </section>

          {/* CTA */}
          <section aria-labelledby="cta" className="footer-cta-card mt-16">
            <div className="footer-cta-glow" aria-hidden="true" />
            <div className="relative">
              <h2 id="cta" className="text-2xl font-bold text-white md:text-3xl">Want the same for your site?</h2>
              <p className="mt-3 text-white/80">
                Start with a free check. Within 48 hours you&apos;ll get five real issues from your own site, explained in
                plain English.
              </p>
              <Link href="/#free-check" className="btn-primary mt-6">
                Get my free 5-issue check
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </>
  );
}
