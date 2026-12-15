import type { Metadata } from "next";
import Image from "next/image";
import ProjectEnquiryForm from "@/components/landing/ProjectEnquiryForm";
import { landingStyles } from "@/components/landing/landingStyles";

export const metadata: Metadata = {
  title: { absolute: "Tilt Panel Construction Perth | Commercial Tilt-Up Builder | Konx Construction Group" },
  description:
    "Commercial tilt-panel builder in Perth. Warehouses, factories, showrooms and extensions built start to finish. Lump-sum pricing, licensed WA builder. Call 0478 530 664.",
  keywords:
    "tilt panel construction Perth, tilt panel builder Perth, tilt up construction Perth, commercial builder Perth, warehouse builder Perth, factory construction Perth",
  alternates: { canonical: "https://www.konxconstructiongroup.com/tilt-panel-construction" },
  openGraph: {
    title: "Tilt Panel Construction Perth | Konx Construction Group",
    description:
      "Warehouses, factories, showrooms and extensions built start to finish. Lump-sum pricing, licensed WA builder.",
    url: "https://www.konxconstructiongroup.com/tilt-panel-construction",
    locale: "en_AU",
    type: "website",
    images: ["https://www.konxconstructiongroup.com/images/konx-supervisor-site.jpg"],
  },
};

const faqs = [
  {
    q: "Can you price from my existing plans?",
    a: "Yes. Send us your architectural and engineering drawings and we'll price the build exactly as per engineering. If you're still early on, we can talk through what you need and how to get to a buildable design.",
  },
  {
    q: "How do you price a tilt-panel build?",
    a: "Every quote is a fixed lump sum, backed by a detailed inclusions and exclusions scope, so you know exactly what you're getting and what it costs before anything starts.",
  },
  {
    q: "How long does a tilt-panel building take?",
    a: "It depends on the size and complexity of the building, and you'll get a programme with your quote. As a guide, our Fantastic Furniture extension in Rockingham was delivered start to finish in 13 weeks.",
  },
  {
    q: "What types of buildings do you build?",
    a: "Warehouses, factories, workshops, showrooms, office/warehouse units and extensions to existing buildings. If it's a commercial or industrial tilt-panel building, talk to us.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes. Konx Construction Group is a registered WA building contractor (BC106830) and carries $20 million public liability cover.",
  },
  {
    q: "Where do you build?",
    a: "Across the Perth metro area and surrounding regions. If your site is further out, give us a call and we'll let you know.",
  },
];

export default function TiltPanelConstructionPage() {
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
          <div className="lp-hero-bg" style={{ backgroundImage: "url(/images/tilt-panel-crane-lift.jpg)" }} />
          <div className="lp-hero-x" aria-hidden="true">X</div>
          <div className="lp-container">
            <div className="lp-eyebrow">Commercial Tilt-Panel Builder · Perth</div>
            <h1>
              Commercial Tilt-Panel Buildings, <span>Built on Time.</span>
            </h1>
            <p>
              Warehouses, factories, showrooms and extensions delivered start to finish by a builder with 10+ years
              in commercial construction. One fixed lump-sum price, a detailed scope, and a director who runs your
              job on site.
            </p>
            <div className="lp-ctas">
              <a href="#contact" className="lp-btn lp-btn-primary">Get a Free Project Quote</a>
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
                <div className="lp-stat-num">$26M+</div>
                <div className="lp-stat-label">Of commercial tilt-panel buildings delivered by our director</div>
              </div>
              <div className="lp-stat">
                <div className="lp-stat-num">13 wks</div>
                <div className="lp-stat-label">Fantastic Furniture Rockingham extension, start to finish</div>
              </div>
              <div className="lp-stat">
                <div className="lp-stat-num">$20M</div>
                <div className="lp-stat-label">Public liability cover</div>
              </div>
            </div>
          </div>
        </div>

        {/* WHAT WE BUILD */}
        <section className="lp-section">
          <div className="lp-container">
            <h2>What We Build</h2>
            <p className="lp-subtitle">
              Slab, panels, steel and roof, all under one builder. You get one point of contact from site
              establishment through to handover.
            </p>
            <div className="lp-grid">
              <div className="lp-card">
                <h3>Warehouses &amp; Distribution</h3>
                <p>Large clear-span storage and logistics buildings with hardstand, roller doors and office space.</p>
              </div>
              <div className="lp-card">
                <h3>Factories &amp; Workshops</h3>
                <p>Industrial buildings built around how your business actually runs: cranes, power, wash bays and amenities.</p>
              </div>
              <div className="lp-card">
                <h3>Showrooms &amp; Bulky Goods</h3>
                <p>Retail and showroom buildings with the street presence your brand needs and the floor space it uses.</p>
              </div>
              <div className="lp-card">
                <h3>Extensions to Existing Buildings</h3>
                <p>New tilt-panel extensions tied into your existing building, staged to keep your business trading.</p>
              </div>
              <div className="lp-card">
                <h3>Office / Warehouse Units</h3>
                <p>Strata and investment units built to a tight programme so you can lease or sell sooner.</p>
              </div>
              <div className="lp-card">
                <h3>Panel Alterations</h3>
                <p>New openings and wall cut-outs in existing tilt panels, with the structural steel to support them.</p>
              </div>
            </div>
          </div>
        </section>

        {/* WHY KONX */}
        <section className="lp-section lp-alt">
          <div className="lp-container">
            <div className="lp-split">
              <div>
                <h2>Why Clients Build With Konx</h2>
                <p className="lp-subtitle" style={{ marginBottom: "20px" }}>
                  We&apos;re a builder, not a middleman. Your project gets senior attention from the first meeting to
                  the final handover.
                </p>
                <ul className="lp-checklist">
                  <li><strong>Fixed lump-sum price</strong> with a detailed inclusions and exclusions scope, so there are no surprises</li>
                  <li><strong>Director on site.</strong> You deal with the person actually running your job.</li>
                  <li><strong>A clear programme from day one</strong>, and we keep you updated against it every week</li>
                  <li><strong>Trusted, regular crews</strong> for steel, crane and rigging, and earthworks</li>
                  <li><strong>Licensed WA building contractor</strong> (BC106830) with $20M public liability</li>
                </ul>
              </div>
              <Image src="/images/tilt-panel-bracing-crew.jpg" alt="Konx crew bracing tilt panels on a Perth commercial site" width={900} height={700} sizes="(max-width: 860px) 100vw, 45vw" />
            </div>
          </div>
        </section>

        {/* FEATURED PROJECT */}
        <section className="lp-section">
          <div className="lp-container">
            <h2>Recent Project</h2>
            <p className="lp-subtitle">Start to finish, on programme.</p>
            <div className="lp-project">
              <Image src="/images/konx-supervisor-site.jpg" alt="Konx Construction Group supervising tilt-panel construction" width={1600} height={937} sizes="(max-width: 860px) 100vw, 50vw" />
              <div className="lp-project-body">
                <div className="lp-project-tag">Tilt-Panel Extension · Rockingham</div>
                <h3>Fantastic Furniture Rockingham</h3>
                <p>
                  A commercial tilt-panel extension to an operating retail building, delivered by Konx from start to
                  finish.
                </p>
                <div className="lp-project-facts">
                  <div><strong>13 weeks</strong>Start to finish</div>
                  <div><strong>Tilt panel</strong>Commercial extension</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="lp-section lp-alt">
          <div className="lp-container">
            <h2>How It Works</h2>
            <p className="lp-subtitle">A straightforward process from your first call to the keys.</p>
            <div className="lp-steps">
              <div className="lp-step">
                <div className="lp-step-number">1</div>
                <h3>Tell Us About Your Project</h3>
                <p>Call or send an enquiry. We&apos;ll talk through the site, the building and your timeframe.</p>
              </div>
              <div className="lp-step">
                <div className="lp-step-number">2</div>
                <h3>Site Visit &amp; Plan Review</h3>
                <p>We walk the site and review your drawings and engineering so nothing gets missed.</p>
              </div>
              <div className="lp-step">
                <div className="lp-step-number">3</div>
                <h3>Lump-Sum Quote &amp; Programme</h3>
                <p>A fixed price with a full inclusions and exclusions scope, plus a build programme.</p>
              </div>
              <div className="lp-step">
                <div className="lp-step-number">4</div>
                <h3>Build &amp; Handover</h3>
                <p>Slab, panels, steel, roof and finishes, with weekly updates through to handover.</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="lp-section">
          <div className="lp-container">
            <h2>Common Questions</h2>
            <p className="lp-subtitle">What most clients ask before they build.</p>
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
            <h2>Planning a Commercial Building?</h2>
            <p>Send us your plans or give us a call. You&apos;ll get a fixed lump-sum price and a clear programme.</p>
            <div className="lp-ctas">
              <a href="#contact" className="lp-btn lp-btn-primary">Get a Free Project Quote</a>
              <a href="tel:0478530664" className="lp-btn lp-btn-secondary">Call 0478 530 664</a>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="lp-section lp-alt" id="contact">
          <div className="lp-container">
            <div className="lp-contact-layout">
              <div className="lp-contact-info">
                <h2>Get a Free Project Quote</h2>
                <p>
                  Tell us a little about your building and we&apos;ll be in touch within one business day. If you
                  have drawings, mention it and we&apos;ll arrange to get a copy.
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
                formSource="tilt-panel-construction"
                heading="Project Details"
                projectTypes={[
                  "Warehouse / Distribution",
                  "Factory / Workshop",
                  "Showroom / Retail",
                  "Extension to Existing Building",
                  "Office / Warehouse Units",
                  "Panel Alterations",
                  "Other",
                ]}
                sizeLabel="Approx. Building Size"
                sizeOptions={["Under 500m²", "500 – 1,000m²", "1,000 – 2,500m²", "2,500m²+", "Not sure yet"]}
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
