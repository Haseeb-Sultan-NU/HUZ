"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

// Same Google Apps Script endpoint and payload keys as ContactDrawer, so
// free-check requests land in the existing sheet next to project enquiries.
const ENDPOINT =
  "https://script.google.com/macros/s/AKfycbzh2BTM6FJbm6Tzb0l1BZP8yJSUyv7QUyQHcJ8gtLh3dxR6-nRV5Rn8nJsWLTse8gDqFA/exec";

const PLATFORMS = ["Shopify", "WooCommerce", "WordPress", "Custom code", "Not sure"];

const fieldClass =
  "w-full rounded-xl border border-white/15 bg-[#141414] px-4 py-3 text-base text-white placeholder:text-text-muted focus:border-[#918BFF]";
const labelClass = "mb-2 block text-sm font-medium text-white";

type Status = "idle" | "sending" | "sent" | "error";

export default function FreeCheckForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [website, setWebsite] = useState("");
  const [email, setEmail] = useState("");
  const [platform, setPlatform] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    const payload = {
      name: "",
      email,
      phone: "",
      company: website,
      services: "Accessibility: free 5-issue check",
      budget: "",
      timeline: "",
      contactMethod: "email",
      preferredContact: "email",
      projectDetails: `Website: ${website}\nPlatform: ${platform || "Not given"}\nNotes: ${notes || "None"}`,
      referral: "Homepage free check",
      attachments: "None",
    };

    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      setStatus(result.status === "success" ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-[#918BFF]/40 bg-[#131320] p-8 text-center">
        <CheckCircle2 size={40} className="mx-auto text-[#4ade80]" aria-hidden="true" />
        <h3 className="mt-4 text-2xl font-bold text-white">Request received</h3>
        <p className="mt-2 text-text-secondary">
          We&apos;ll send your five issues to <strong className="text-white">{email}</strong> within 48 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5" noValidate={false}>
      <div>
        <label htmlFor="check-website" className={labelClass}>
          Website address <span aria-hidden="true">*</span>
        </label>
        <input
          id="check-website"
          name="website"
          type="url"
          inputMode="url"
          autoComplete="url"
          required
          placeholder="https://yourstore.com"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="check-email" className={labelClass}>
          Your email <span aria-hidden="true">*</span>
        </label>
        <input
          id="check-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="check-platform" className={labelClass}>
          Platform
        </label>
        <select
          id="check-platform"
          name="platform"
          value={platform}
          onChange={(e) => setPlatform(e.target.value)}
          className={fieldClass}
        >
          <option value="">Choose one (optional)</option>
          {PLATFORMS.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="check-notes" className={labelClass}>
          Anything we should know? <span className="font-normal text-text-secondary">(optional)</span>
        </label>
        <textarea
          id="check-notes"
          name="notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className={fieldClass}
        />
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-xl border border-[#f87171]/40 bg-[#2a1515] px-4 py-3 text-sm text-[#fca5a5]">
          Something went wrong sending your request. Please email{" "}
          <a href="mailto:info@huzsolutions.com" className="underline text-white">
            info@huzsolutions.com
          </a>{" "}
          with your website address and we&apos;ll reply the same way.
        </p>
      )}

      <div>
        <button type="submit" className="btn-primary w-full justify-center" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send me my free check"}
          {status !== "sending" && <ArrowRight size={18} aria-hidden="true" />}
        </button>
        <p className="mt-3 text-center text-sm text-text-secondary">
          We reply within one working day. No spam, and no sales calls unless you ask for one.
        </p>
      </div>
    </form>
  );
}
