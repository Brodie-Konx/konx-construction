"use client";

import { useState } from "react";

type Props = {
  formSource: "tilt-panel-construction" | "commercial-fit-out";
  heading: string;
  projectTypes: string[];
  sizeLabel: string;
  sizeOptions: string[];
  submitLabel: string;
};

const timeframes = [
  "As soon as possible",
  "Within 3 months",
  "3 – 6 months",
  "6 – 12 months",
  "Just planning / budgeting",
];

export default function ProjectEnquiryForm({
  formSource,
  heading,
  projectTypes,
  sizeLabel,
  sizeOptions,
  submitLabel,
}: Props) {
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
      company: value("company"),
      phone: value("phone"),
      email: value("email"),
      suburb: value("suburb"),
      jobType: value("jobType"),
      size: value("size"),
      timeframe: value("timeframe"),
      message: value("message"),
      formSource,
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
      w.dataLayer.push({ event: "lead_form_submit", form_source: formSource });

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send. Please call us instead.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="lp-form" style={{ textAlign: "center", padding: "40px 24px" }}>
        <h3 style={{ marginBottom: "12px" }}>Enquiry Received</h3>
        <p style={{ color: "#A0A0A0" }}>
          Thanks, we&apos;ll be in touch within one business day to talk through your project. If it&apos;s urgent,
          call us on{" "}
          <a href="tel:0478530664" style={{ color: "#fff" }}>
            0478 530 664
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form className="lp-form" onSubmit={handleSubmit}>
      <h3>{heading}</h3>
      <div className="lp-form-row">
        <div className="lp-form-group">
          <label htmlFor="name">Your Name</label>
          <input type="text" id="name" name="name" placeholder="Full name" required />
        </div>
        <div className="lp-form-group">
          <label htmlFor="company">Company</label>
          <input type="text" id="company" name="company" placeholder="Business name (optional)" />
        </div>
      </div>
      <div className="lp-form-row">
        <div className="lp-form-group">
          <label htmlFor="phone">Phone Number</label>
          <input type="tel" id="phone" name="phone" placeholder="0400 000 000" required />
        </div>
        <div className="lp-form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" placeholder="you@company.com.au" />
        </div>
      </div>
      <div className="lp-form-group">
        <label htmlFor="suburb">Project Location</label>
        <input type="text" id="suburb" name="suburb" placeholder="Suburb or address" required />
      </div>
      <div className="lp-form-row">
        <div className="lp-form-group">
          <label htmlFor="jobType">Project Type</label>
          <select id="jobType" name="jobType">
            {projectTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div className="lp-form-group">
          <label htmlFor="size">{sizeLabel}</label>
          <select id="size" name="size">
            {sizeOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="lp-form-group">
        <label htmlFor="timeframe">When Do You Want to Start?</label>
        <select id="timeframe" name="timeframe">
          {timeframes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <div className="lp-form-group">
        <label htmlFor="message">Tell Us About the Project</label>
        <textarea
          id="message"
          name="message"
          placeholder="Do you have plans or approvals yet? Anything else we should know?"
        />
      </div>
      {error && (
        <p style={{ color: "#ef4444", fontSize: "14px", textAlign: "center", marginBottom: "12px" }}>{error}</p>
      )}
      <button type="submit" className="lp-btn-submit" disabled={loading}>
        {loading ? "Sending..." : submitLabel}
      </button>
      <p style={{ textAlign: "center", fontSize: "13px", color: "#A0A0A0", marginTop: "12px" }}>
        No obligation. We reply within one business day.
      </p>
    </form>
  );
}
