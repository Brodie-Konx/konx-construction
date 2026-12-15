import type { Metadata } from "next";
import Image from "next/image";
import FitOutQuoteForm from "./FitOutQuoteForm";

export const metadata: Metadata = {
  title: { absolute: "Commercial Fit Out Perth | Office, Retail & Clinic Fit-Outs | Konx Construction Group" },
  description:
    "Commercial fit-outs in Perth, from empty shell to open doors. Deal directly with the builder, get a fixed lump-sum quote, and open on your date. Call Brodie on 0478 530 664.",
  keywords:
    "commercial fit out Perth, office fit out Perth, retail fit out Perth, shop fit out Perth, medical fit out Perth, fit out builder Perth",
  alternates: { canonical: "https://www.konxconstructiongroup.com/commercial-fit-out" },
  openGraph: {
    title: "Commercial Fit Out Perth | Konx Construction Group",
    description: "From empty shell to open doors. Deal directly with the builder and open on your date.",
    url: "https://www.konxconstructiongroup.com/commercial-fit-out",
    locale: "en_AU",
    type: "website",
    images: ["https://www.konxconstructiongroup.com/images/konx-supervisor-site.jpg"],
  },
};

const styles = `
  .fo { --red: #A30D0D; font-family: var(--font-geist-sans, 'Geist', system-ui, sans-serif); color: #fff; background: #0A0A0A; line-height: 1.6; }
  .fo *, .fo *::before, .fo *::after { box-sizing: border-box; margin: 0; padding: 0; }
  .fo-wrap { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
  .fo-slash { color: var(--red); margin-right: 8px; }
  .fo-eyebrow { font-size: 12px; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: #9A9A9A; }

  /* Hero */
  .fo-hero { position: relative; padding: 104px 0 0; }
  .fo-hero-card { position: relative; overflow: hidden; border: 1px solid #222; min-height: 640px; display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 40px; padding: 48px; align-items: end; }
  .fo-hero-bg { position: absolute; inset: 0; z-index: 0; }
  .fo-hero-bg img { object-fit: cover; }
  .fo-hero-card::before { content: ''; position: absolute; inset: 0; z-index: 1; background: linear-gradient(180deg, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0.75) 55%, rgba(10,10,10,0.95) 100%); }
  .fo-hero-x { position: absolute; z-index: 1; right: -40px; top: -60px; font-size: 560px; font-weight: 900; line-height: 1; color: rgba(255,255,255,0.035); pointer-events: none; user-select: none; }
  .fo-hero-copy, .fo-hero-form { position: relative; z-index: 2; }
  .fo-hero-copy { display: flex; flex-direction: column; justify-content: space-between; align-self: stretch; gap: 40px; }
  .fo-points { list-style: none; font-size: 17px; color: #D8D8D8; }
  .fo-points li { padding: 2px 0; }
  .fo-hero h1 { font-size: clamp(38px, 5.4vw, 74px); font-weight: 800; line-height: 0.98; letter-spacing: -0.02em; text-transform: uppercase; }
  .fo-hero h1 span { display: block; color: #8A8A8A; }
  .fo-hero-ctas { display: flex; gap: 14px; flex-wrap: wrap; margin-top: 28px; }

  /* Buttons */
  .fo-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 15px 28px; font-size: 14px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; text-decoration: none; border: 1px solid transparent; cursor: pointer; transition: all 0.2s; font-family: inherit; }
  .fo-btn-primary { background: #fff; color: #0A0A0A; }
  .fo-btn-primary:hover { background: #d4d4d4; }
  .fo-btn-ghost { color: #fff; border-color: #444; background: transparent; }
  .fo-btn-ghost:hover { border-color: #999; background: #141414; }
  .fo-btn-block { width: 100%; }
  .fo-btn:disabled { opacity: 0.6; cursor: not-allowed; }

  /* Form */
  .fo-form { background: rgba(20,20,20,0.88); backdrop-filter: blur(10px); border: 1px solid #2E2E2E; border-top: 3px solid var(--red); padding: 28px; }
  .fo-form h3 { font-size: 22px; font-weight: 700; line-height: 1.2; }
  .fo-form-sub { font-size: 14px; color: #A0A0A0; margin: 4px 0 18px; }
  .fo-form label { display: block; font-size: 13px; font-weight: 600; margin: 12px 0 6px; color: #E0E0E0; }
  .fo-form input, .fo-form select, .fo-form textarea { width: 100%; padding: 12px 14px; background: #0A0A0A; border: 1px solid #3B3B3B; color: #fff; font-size: 15px; font-family: inherit; border-radius: 0; }
  .fo-form textarea { min-height: 70px; resize: vertical; }
  .fo-form input:focus, .fo-form select:focus, .fo-form textarea:focus { outline: none; border-color: #999; }
  .fo-form input::placeholder, .fo-form textarea::placeholder { color: #5C5C5C; }
  .fo-form select:invalid { color: #5C5C5C; }
  .fo-form select option { background: #1A1A1A; color: #fff; }
  .fo-form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .fo-form .fo-btn { margin-top: 18px; }
  .fo-form-note { font-size: 12px; color: #8A8A8A; text-align: center; margin-top: 10px; }
  .fo-form-error { color: #ef4444; font-size: 14px; text-align: center; margin-top: 12px; }
  .fo-form-done { text-align: center; padding: 48px 28px; }
  .fo-form-done p { color: #A0A0A0; margin-top: 10px; }
  .fo-form-done a { color: #fff; }

  /* Stats */
  .fo-stats { display: grid; grid-template-columns: repeat(4, 1fr); padding: 36px 0; border-bottom: 1px solid #1E1E1E; }
  .fo-stat { padding: 0 24px; border-left: 2px solid var(--red); }
  .fo-stat strong { display: block; font-size: 20px; font-weight: 700; }
  .fo-stat span { font-size: 13px; color: #8A8A8A; }

  /* Director + steps */
  .fo-main { display: grid; grid-template-columns: 0.8fr 1.2fr; gap: 56px; padding: 72px 0; align-items: stretch; }
  .fo-director { position: relative; min-height: 520px; overflow: hidden; border: 1px solid #222; }
  .fo-director img { object-fit: cover; }
  .fo-director::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 45%, rgba(10,10,10,0.95) 100%); }
  .fo-quote { position: absolute; z-index: 1; left: 24px; right: 24px; bottom: 24px; }
  .fo-quote p { font-size: 18px; font-weight: 600; line-height: 1.4; }
  .fo-quote span { display: block; font-size: 13px; color: #9A9A9A; margin-top: 8px; }
  .fo-main h2 { font-size: clamp(30px, 3.6vw, 46px); font-weight: 800; line-height: 1; letter-spacing: -0.015em; text-transform: uppercase; margin: 12px 0 16px; }
  .fo-lead { font-size: 16px; color: #A8A8A8; max-width: 600px; }
  .fo-checks { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 24px; list-style: none; margin: 22px 0 30px; }
  .fo-checks li { position: relative; padding-left: 28px; font-size: 14px; color: #E0E0E0; }
  .fo-checks li::before { content: '✓'; position: absolute; left: 0; top: 1px; width: 18px; height: 18px; border-radius: 50%; background: var(--red); color: #fff; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center; }
  .fo-steps { list-style: none; border-left: 1px solid #2A2A2A; }
  .fo-steps li { display: grid; grid-template-columns: 44px 1fr; gap: 14px; padding: 12px 0 12px 20px; position: relative; }
  .fo-steps li:first-child::before { content: ''; position: absolute; left: -1px; top: 12px; bottom: 12px; width: 2px; background: #fff; }
  .fo-step-num { width: 40px; height: 40px; border: 1px solid #333; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; color: #BDBDBD; }
  .fo-steps li:first-child .fo-step-num { background: var(--red); border-color: var(--red); color: #fff; }
  .fo-steps h3 { font-size: 16px; font-weight: 700; }
  .fo-steps p { font-size: 14px; color: #9A9A9A; }

  /* CTA bar */
  .fo-cta { border: 1px dashed #3A3A3A; padding: 26px 30px; display: flex; align-items: center; justify-content: space-between; gap: 24px; flex-wrap: wrap; margin-bottom: 72px; }
  .fo-cta-text { font-size: 15px; color: #A8A8A8; }
  .fo-cta-text strong { display: block; font-size: 28px; color: #fff; font-weight: 800; letter-spacing: -0.01em; }
  .fo-cta-btns { display: flex; gap: 12px; flex-wrap: wrap; }

  .fo-sticky { display: none; position: fixed; bottom: 0; left: 0; right: 0; z-index: 999; background: #fff; color: #0A0A0A; text-align: center; padding: 16px; font-size: 16px; font-weight: 700; text-decoration: none; }

  @media (max-width: 960px) {
    .fo-hero-card { grid-template-columns: 1fr; padding: 28px 20px; min-height: 0; }
    .fo-hero-x { display: none; }
    .fo-main { grid-template-columns: 1fr; gap: 36px; padding: 52px 0; }
    .fo-director { min-height: 380px; }
    .fo-stats { grid-template-columns: 1fr 1fr; gap: 24px 0; }
  }
  @media (max-width: 640px) {
    .fo-hero { padding-top: 84px; }
    .fo-wrap { padding: 0 14px; }
    .fo-checks, .fo-form-row { grid-template-columns: 1fr; }
    .fo-stat { padding: 0 14px; }
    .fo-sticky { display: block; }
    .fo { padding-bottom: 56px; }
  }
`;

const steps = [
  { title: "Scope call", text: "15 minutes with Brodie. Honest feedback on budget and timing." },
  { title: "Site visit & layout", text: "We walk the tenancy and work through your layout or plans." },
  { title: "Fixed quote & programme", text: "A lump-sum price with a detailed scope, built around your date." },
  { title: "Build & handover", text: "Weekly updates, then a finished space ready to trade." },
];

export default function CommercialFitOutPage() {
  return (
    <>
      <style>{styles}</style>
      <div className="fo">
        {/* HERO + FORM */}
        <section className="fo-hero">
          <div className="fo-wrap">
            <div className="fo-hero-card">
              <div className="fo-hero-bg">
                <Image src="/images/perth-city-night.jpg" alt="" fill priority sizes="100vw" />
              </div>
              <div className="fo-hero-x" aria-hidden="true">X</div>

              <div className="fo-hero-copy">
                <ul className="fo-points">
                  <li><span className="fo-slash">/</span>Offices, retail, showrooms &amp; consulting rooms</li>
                  <li><span className="fo-slash">/</span>One fixed lump-sum price</li>
                  <li><span className="fo-slash">/</span>Built around your lease or opening date</li>
                </ul>
                <div>
                  <div className="fo-eyebrow"><span className="fo-slash">/</span>Commercial Fit-Outs · Perth</div>
                  <h1 style={{ marginTop: "14px" }}>
                    From empty shell to open doors,
                    <span>on your date.</span>
                  </h1>
                  <div className="fo-hero-ctas">
                    <a href="tel:0478530664" className="fo-btn fo-btn-primary">Call Brodie 0478 530 664</a>
                  </div>
                </div>
              </div>

              <div className="fo-hero-form" id="quote">
                <FitOutQuoteForm />
              </div>
            </div>

            {/* STATS */}
            <div className="fo-stats">
              <div className="fo-stat"><strong>10+ years</strong><span>Builder &amp; Director Brodie Back</span></div>
              <div className="fo-stat"><strong>One point of contact</strong><span>Brodie, from quote to handover</span></div>
              <div className="fo-stat"><strong>Fixed lump-sum</strong><span>Detailed scope, no surprises</span></div>
              <div className="fo-stat"><strong>Lic BC106830</strong><span>Registered WA builder, $20M insured</span></div>
            </div>
          </div>
        </section>

        {/* DIRECTOR + HOW IT WORKS */}
        <section className="fo-wrap">
          <div className="fo-main">
            <div className="fo-director">
              <Image
                src="/images/konx-supervisor-site.jpg"
                alt="Brodie Back, Builder and Director of Konx Construction Group, on site"
                fill
                sizes="(max-width: 960px) 100vw, 40vw"
              />
              <div className="fo-quote">
                <p>&ldquo;When a client calls me, they get the builder. That&apos;s how we keep jobs moving.&rdquo;</p>
                <span>Brodie Back · Builder &amp; Director</span>
              </div>
            </div>

            <div>
              <div className="fo-eyebrow"><span className="fo-slash">/</span>The Director Advantage</div>
              <h2>One number.<br />One decision-maker.</h2>
              <p className="fo-lead">
                With Konx, the person who quotes your fit-out is the person who builds it. No account managers, no
                handballing. Brodie is on site making the calls, so problems get sorted the same day.
              </p>
              <ul className="fo-checks">
                <li>Brodie&apos;s direct mobile from day one</li>
                <li>Decisions made on site, on the day</li>
                <li>No account managers or handballing</li>
                <li>Accountable for budget &amp; programme</li>
              </ul>

              <div className="fo-eyebrow" style={{ marginBottom: "10px" }}><span className="fo-slash">/</span>How a Konx fit-out works</div>
              <ol className="fo-steps">
                {steps.map((s, i) => (
                  <li key={s.title}>
                    <div className="fo-step-num">0{i + 1}</div>
                    <div>
                      <h3>{s.title}</h3>
                      <p>{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* CTA */}
          <div className="fo-cta">
            <div className="fo-cta-text">
              Got a tenancy to fit out? Call Brodie direct on
              <strong>0478 530 664</strong>
            </div>
            <div className="fo-cta-btns">
              <a href="tel:0478530664" className="fo-btn fo-btn-primary">Call Brodie</a>
              <a href="#quote" className="fo-btn fo-btn-ghost">Get a Quote →</a>
            </div>
          </div>
        </section>

        <a href="tel:0478530664" className="fo-sticky">📞 Call Brodie — 0478 530 664</a>
      </div>
    </>
  );
}
