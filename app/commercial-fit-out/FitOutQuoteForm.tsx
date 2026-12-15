"use client";

import { useState } from "react";

const fitOutTypes = [
  "Office",
  "Retail / Showroom",
  "Health / Consulting Rooms",
  "Warehouse Office / Amenities",
  "Refurbishment",
  "Make-Good",
  "Other",
];

const planOptions = [
  "Yes, plans are ready",
  "Plans in progress",
  "No plans yet",
];

export default function FitOutQuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = e.currentTarget;
    const value = (name: string) =>
      (form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement).value;

    const data = {
      name: value("name"),
      phone: value("phone"),
      email: value("email"),
      jobType: value("jobType"),
      plans: value("plans"),
      suburb: value("suburb"),
      message: value("message"),
      formSource: "commercial-fit-out",
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const result = await res.json();
        throw new Error(result.error || "Something went wrong.");
      }

      // Lets Google Tag Manager / Google Ads count the enquiry as a conversion
      const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ event: "lead_form_submit", form_source: "commercial-fit-out" });

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send. Please call us instead.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="fo-form fo-form-done">
        <h3>Thanks, Brodie has your details.</h3>
        <p>
          You&apos;ll hear back within one business day. If it&apos;s urgent, call{" "}
          <a href="tel:0478530664">0478 530 664</a>.
        </p>
      </div>
    );
  }

  return (
    <form className="fo-form" onSubmit={handleSubmit}>
      <h3>Get a fast, fixed-scope quote</h3>
      <p className="fo-form-sub">Talk directly with Brodie, not a sales rep.</p>

      <label htmlFor="jobType">What are you fitting out?</label>
      <select id="jobType" name="jobType" required defaultValue="">
        <option value="" disabled>
          Select a fit-out type
        </option>
        {fitOutTypes.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>

      <label htmlFor="plans">Do you have plans or a design?</label>
      <select id="plans" name="plans" required defaultValue="">
        <option value="" disabled>
          Select an option
        </option>
        {planOptions.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>

      <label htmlFor="name">Name</label>
      <input type="text" id="name" name="name" placeholder="Your full name" required />

      <div className="fo-form-row">
        <div>
          <label htmlFor="phone">Mobile</label>
          <input type="tel" id="phone" name="phone" placeholder="Mobile number" required />
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" placeholder="Email address" />
        </div>
      </div>

      <label htmlFor="suburb">Tenancy location</label>
      <input type="text" id="suburb" name="suburb" placeholder="Suburb or address" required />

      <label htmlFor="message">Anything else? (optional)</label>
      <textarea id="message" name="message" placeholder="Size, lease or opening date, what you need." />

      {error && <p className="fo-form-error">{error}</p>}

      <button type="submit" className="fo-btn fo-btn-primary fo-btn-block" disabled={loading}>
        {loading ? "Sending..." : "Get my quote from Brodie →"}
      </button>
      <p className="fo-form-note">No spam, no sales reps. Brodie replies within 1 business day.</p>
    </form>
  );
}
