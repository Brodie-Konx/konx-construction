"use client";

import { useState } from "react";

const types = ["Office", "Retail / Showroom", "Health / Consulting", "Hospitality", "Warehouse Office", "Refurbishment", "Other"];
const stages = ["Lease signed / keys soon", "Negotiating a lease", "Already in the space", "Just budgeting"];

export default function OpenDayForm() {
  const [type, setType] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!type) {
      setError("Pick what you're fitting out.");
      return;
    }
    setLoading(true);
    setError("");
    const form = e.currentTarget;
    const value = (n: string) => (form.elements.namedItem(n) as HTMLInputElement | HTMLSelectElement).value;
    const openDate = value("openDate");

    const data = {
      name: value("name"),
      phone: value("phone"),
      email: value("email"),
      suburb: value("suburb"),
      jobType: type,
      plans: value("stage"),
      timeframe: openDate ? `Wants to open by ${openDate}` : "No date yet",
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
      const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ event: "lead_form_submit", form_source: "fit-out-open-day" });
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send. Please call us instead.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="od-form od-done">
        <div className="od-done-mark">✓</div>
        <h3>Got it. We&apos;ll work back from your date.</h3>
        <p>
          Expect a call within one business day. Need us sooner? <a href="tel:0478530664">0478 530 664</a>
        </p>
      </div>
    );
  }

  return (
    <form className="od-form" onSubmit={handleSubmit}>
      <div className="od-form-head">
        <span className="od-step">Step 1</span>
        <h3>When do you want to open?</h3>
      </div>
      <input type="date" name="openDate" aria-label="Target opening date" className="od-date" />

      <div className="od-form-head">
        <span className="od-step">Step 2</span>
        <h3>What are you fitting out?</h3>
      </div>
      <div className="od-chips" role="radiogroup" aria-label="Fit-out type">
        {types.map((t) => (
          <button
            type="button"
            key={t}
            role="radio"
            aria-checked={type === t}
            className={`od-chip${type === t ? " on" : ""}`}
            onClick={() => setType(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="od-form-head">
        <span className="od-step">Step 3</span>
        <h3>Where should we send your programme?</h3>
      </div>
      <div className="od-grid">
        <input name="name" placeholder="Name" required aria-label="Name" />
        <input name="phone" type="tel" placeholder="Mobile" required aria-label="Mobile" />
        <input name="email" type="email" placeholder="Email" aria-label="Email" />
        <input name="suburb" placeholder="Suburb of the tenancy" required aria-label="Suburb" />
      </div>
      <select name="stage" aria-label="Where are you at?" defaultValue={stages[0]}>
        {stages.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>

      {error && <p className="od-error">{error}</p>}
      <button type="submit" className="od-submit" disabled={loading}>
        {loading ? "Sending..." : "Plan my fit-out →"}
      </button>
      <p className="od-note">Free, no obligation. Reply within one business day.</p>
    </form>
  );
}
