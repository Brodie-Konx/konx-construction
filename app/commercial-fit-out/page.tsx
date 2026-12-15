import type { Metadata } from "next";
import ProjectEnquiryForm from "@/components/landing/ProjectEnquiryForm";
import { landingStyles } from "@/components/landing/landingStyles";

export const metadata: Metadata = {
  title: { absolute: "Commercial Fit Out Perth | Office, Retail & Clinic Fit-Outs | Konx Construction Group" },
  description:
    "Commercial fit-outs in Perth: offices, retail, showrooms and consulting rooms, from shell to handover. Fixed lump-sum pricing, licensed WA builder. Call 0478 530 664.",
  keywords:
    "commercial fit out Perth, office fit out Perth, retail fit out Perth, shop fit out Perth, medical fit out Perth, fit out builder Perth",
  alternates: { canonical: "https://www.konxconstructiongroup.com/commercial-fit-out" },
  openGraph: {
    title: "Commercial Fit Out Perth | Konx Construction Group",
    description: "Offices, retail, showrooms and consulting rooms, from shell to handover. Fixed lump-sum pricing.",
    url: "https://www.konxconstructiongroup.com/commercial-fit-out",
    locale: "en_AU",
    type: "website",
  },
};

const faqs = [
  {
    q: "Can you work to my lease or opening date?",
    a: "Yes. Tell us your lease start or opening date up front and we'll build the programme around it, so you know well in advance that the date works.",
  },
  {
    q: "How do you price a fit-out?",
    a: "Every quote is a fixed lump sum, backed by a detailed inclusions and exclusions scope. You know what's included and what it costs before work starts.",
  },
  {
    q: "Do I need a designer or drawings first?",
    a: "If you already have a fit-out design, we'll price it as drawn. If you don't, get in touch anyway. We can talk through your layout and what you'll need to get the job approved and built.",
  },
  {
    q: "Can you handle building permits and certification?",
    a: "We coordinate the approvals and certification a commercial fit-out needs as part of the job, so you're not chasing consultants yourself.",
  },
  {
    q: "Can you work around a business that's still trading?",
    a: "Yes. We stage the work and plan noisy or disruptive tasks around your trading hours and your neighbours.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes. Konx Construction Group is a registered WA building contractor (BC106830) and carries $20 million public liability cover.",
  },
];

export default function CommercialFitOutPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <style>{landingStyles}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="lp-wrap">
        {/* HERO */}
        <section className="lp-hero">
          <div className="lp-hero-bg" style={{ backgroundImage: "url(/images/perth-city-night.jpg)" }} />
          <div className="lp-hero-x" aria-hidden="true">X</div>
          <div className="lp-container">
            <div className="lp-eyebrow">Commercial Fit-Out Builder · Perth</div>
            <h1>
              Commercial Fit-Outs in Perth, <span>Delivered on Schedule.</span>
            </h1>
            <p>
              Offices, shops, showrooms and consulting rooms, taken from empty shell to a finished space ready for
              business. One builder, one fixed lump-sum price, and a programme built around your lease or opening
              date.
            </p>
            <div className="lp-ctas">
              <a href="#contact" className="lp-btn lp-btn-primary">Get a Free Fit-Out Quote</a>
              <a href="tel:0478530664" className="lp-btn lp-btn-secondary">Call 0478 530 664</a>
            </div>
            <div className="lp-tagline">Built on Trust · Delivered on Time</div>
          </div>
        </section>

        {/* STATS */}
        <div className="lp-stats">
          <div className="lp-container">
            <div className="lp-stats-grid">
              <div className="lp-stat">
                <div className="lp-stat-num">10+ yrs</div>
                <div className="lp-stat-label">In commercial construction</div>
              </div>
              <div className="lp-stat">
                <div className="lp-stat-num">Fixed</div>
                <div className="lp-stat-label">Lump-sum pricing with a detailed scope</div>
              </div>
              <div className="lp-stat">
                <div className="lp-stat-num">BC106830</div>
                <div className="lp-stat-label">Registered WA building contractor</div>
              </div>
              <div className="lp-stat">
                <div className="lp-stat-num">$20M</div>
                <div className="lp-stat-label">Public liability cover</div>
              </div>
            </div>
          </div>
        </div>

        {/* FIT-OUT TYPES */}
        <section className="lp-section">
          <div className="lp-container">
            <h2>Fit-Outs We Deliver</h2>
            <p className="lp-subtitle">
              Whether it&apos;s a new tenancy or a refresh of your current space, we manage the whole build so you
              can focus on running your business.
            </p>
            <div className="lp-grid">
              <div className="lp-card">
                <h3>Office Fit-Outs</h3>
                <p>Workstations, meeting rooms, reception and kitchens. Spaces your team actually wants to work in.</p>
              </div>
              <div className="lp-card">
                <h3>Retail &amp; Showroom</h3>
                <p>Shopfronts, display areas, counters and storage, built to your brand and ready by opening day.</p>
              </div>
              <div className="lp-card">
                <h3>Health &amp; Consulting Rooms</h3>
                <p>Clinics, counselling and treatment rooms with the privacy, acoustics and amenities they need.</p>
              </div>
              <div className="lp-card">
                <h3>Warehouse Offices &amp; Amenities</h3>
                <p>Mezzanine and ground-floor offices, lunchrooms and bathrooms inside industrial buildings.</p>
              </div>
              <div className="lp-card">
                <h3>Refurbishments</h3>
                <p>Upgrades to existing spaces, staged around your business so you can keep trading.</p>
              </div>
              <div className="lp-card">
                <h3>Make-Goods</h3>
                <p>Returning a tenancy to its lease condition at the end of your lease, done properly the first time.</p>
              </div>
            </div>
          </div>
        </section>

        {/* SCOPE + WHY */}
        <section className="lp-section lp-alt">
          <div className="lp-container">
            <div className="lp-split" style={{ alignItems: "start" }}>
              <div>
                <h2>Shell to Handover, One Builder</h2>
                <p className="lp-subtitle" style={{ marginBottom: "20px" }}>
                  We coordinate every trade, so you have one point of contact and one price.
                </p>
                <ul className="lp-checklist">
                  <li>Partitions, walls and suspended ceilings</li>
                  <li>Joinery, counters and kitchens</li>
                  <li>Flooring and painting</li>
                  <li>Electrical, lighting and data coordination</li>
                  <li>Plumbing, bathrooms and amenities</li>
                  <li>Approvals and certification coordination</li>
                </ul>
              </div>
              <div>
                <h2>Why Konx</h2>
                <p className="lp-subtitle" style={{ marginBottom: "20px" }}>
                  A builder with a decade of commercial experience, not a handyman.
                </p>
                <ul className="lp-checklist">
                  <li><strong>Fixed lump-sum price</strong> with a detailed inclusions and exclusions scope</li>
                  <li><strong>Programme built around your date</strong>: lease start, opening or move-in</li>
                  <li><strong>Director on site</strong>, so you deal with the person running your job</li>
                  <li><strong>Minimal disruption</strong> to your business, neighbours and landlord</li>
                  <li><strong>Licensed and insured</strong>: BC106830, $20M public liability</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="lp-section">
          <div className="lp-container">
            <h2>How It Works</h2>
            <p className="lp-subtitle">A simple process from first call to opening day.</p>
            <div className="lp-steps">
              <div className="lp-step">
                <div className="lp-step-number">1</div>
                <h3>Tell Us About Your Space</h3>
                <p>Call or send an enquiry with the tenancy, what you need and your key dates.</p>
              </div>
              <div className="lp-step">
                <div className="lp-step-number">2</div>
                <h3>Site Visit &amp; Layout</h3>
                <p>We inspect the tenancy, review any design you have and confirm what&apos;s needed.</p>
              </div>
              <div className="lp-step">
                <div className="lp-step-number">3</div>
                <h3>Lump-Sum Quote &amp; Programme</h3>
                <p>A fixed price with a full scope, and a programme that works to your date.</p>
              </div>
              <div className="lp-step">
                <div className="lp-step-number">4</div>
                <h3>Build &amp; Handover</h3>
                <p>We build, keep you updated weekly, and hand over a finished space ready to use.</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="lp-section lp-alt">
          <div className="lp-container">
            <h2>Common Questions</h2>
            <p className="lp-subtitle">What most clients ask before a fit-out.</p>
            <div className="lp-faq">
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="lp-cta-banner">
          <div className="lp-container">
            <h2>Got a Tenancy to Fit Out?</h2>
            <p>Tell us your space and your date. You&apos;ll get a fixed lump-sum price and a programme that works.</p>
            <div className="lp-ctas">
              <a href="#contact" className="lp-btn lp-btn-primary">Get a Free Fit-Out Quote</a>
              <a href="tel:0478530664" className="lp-btn lp-btn-secondary">Call 0478 530 664</a>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="lp-section" id="contact">
          <div className="lp-container">
            <div className="lp-contact-layout">
              <div className="lp-contact-info">
                <h2>Get a Free Fit-Out Quote</h2>
                <p>
                  Tell us about your space and we&apos;ll be in touch within one business day. If you have a floor
                  plan or design, mention it and we&apos;ll arrange to get a copy.
                </p>
                <div className="lp-contact-detail">
                  <strong>Phone:</strong> <a href="tel:0478530664">0478 530 664</a>
                </div>
                <div className="lp-contact-detail">
                  <strong>Email:</strong>{" "}
                  <a href="mailto:Info@konxconstructiongroup.com">Info@konxconstructiongroup.com</a>
                </div>
                <div className="lp-contact-detail">
                  <strong>Hours:</strong> Mon–Fri, 7:00am – 5:00pm AWST
                </div>
                <div className="lp-creds">
                  Konx Construction Group PTY LTD · Perth, Western Australia
                  <br />
                  WA Building Contractor BC106830 · $20M Public Liability
                </div>
              </div>
              <ProjectEnquiryForm
                formSource="commercial-fit-out"
                heading="Fit-Out Details"
                projectTypes={[
                  "Office",
                  "Retail / Showroom",
                  "Health / Consulting Rooms",
                  "Warehouse Office / Amenities",
                  "Refurbishment",
                  "Make-Good",
                  "Other",
                ]}
                sizeLabel="Approx. Tenancy Size"
                sizeOptions={["Under 100m²", "100 – 300m²", "300 – 1,000m²", "1,000m²+", "Not sure yet"]}
                submitLabel="Request My Quote"
              />
            </div>
          </div>
        </section>

        <a href="tel:0478530664" className="lp-sticky-call">📞 Call Now — 0478 530 664</a>
      </div>
    </>
  );
}
