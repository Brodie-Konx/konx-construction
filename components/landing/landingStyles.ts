// Shared styles for the project landing pages (tilt panel construction, commercial fit-out).
// Matches the look of the existing /concrete-slabs and /tilt-panel-repair landing pages.
export const landingStyles = `
  .lp-wrap { font-family: var(--font-geist-sans, 'Geist', system-ui, sans-serif); color: #fff; line-height: 1.6; background: #0A0A0A; }
  .lp-wrap *, .lp-wrap *::before, .lp-wrap *::after { box-sizing: border-box; margin: 0; padding: 0; }
  .lp-container { max-width: 1100px; margin: 0 auto; padding: 0 24px; }

  /* Hero */
  .lp-hero { position: relative; padding: 130px 0 80px; overflow: hidden; background: #0A0A0A; }
  .lp-hero-bg { position: absolute; inset: 0; background-size: cover; background-position: center; opacity: 0.35; }
  .lp-hero-bg::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, #0A0A0A 0%, rgba(10,10,10,0.85) 45%, rgba(10,10,10,0.3) 100%); }
  .lp-hero-x { position: absolute; right: -60px; top: 50%; transform: translateY(-50%); font-size: 520px; font-weight: 900; line-height: 1; color: rgba(255,255,255,0.03); pointer-events: none; user-select: none; }
  .lp-hero .lp-container { position: relative; }
  .lp-hero-grid { display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 48px; align-items: center; }
  .lp-hero-form { scroll-margin-top: 90px; }
  .lp-hero-form .lp-form { background: rgba(26,26,26,0.96); box-shadow: 0 20px 60px rgba(0,0,0,0.5); }
  .lp-hero-creds { margin-top: 12px; font-size: 13px; color: #777; }
  .lp-hero-creds a { color: #999; text-decoration: none; }
  .lp-eyebrow { font-size: 13px; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: #999; margin-bottom: 18px; }
  .lp-hero h1 { font-size: clamp(32px, 4.4vw, 52px); font-weight: 800; line-height: 1.08; margin-bottom: 22px; max-width: 760px; }
  .lp-hero h1 span { color: #999; }
  .lp-hero p { font-size: 18px; color: #B0B0B0; max-width: 600px; margin-bottom: 34px; line-height: 1.7; }
  .lp-ctas { display: flex; gap: 16px; flex-wrap: wrap; }
  .lp-tagline { margin-top: 30px; font-size: 13px; letter-spacing: 0.16em; text-transform: uppercase; color: #777; }

  /* Buttons */
  .lp-btn { display: inline-flex; align-items: center; gap: 8px; padding: 16px 32px; font-size: 16px; font-weight: 600; text-decoration: none; border: none; cursor: pointer; transition: all 0.2s; }
  .lp-btn-primary { background: #fff; color: #0A0A0A; }
  .lp-btn-primary:hover { background: #d4d4d4; }
  .lp-btn-secondary { background: transparent; color: #fff; border: 1px solid #3B3B3B; }
  .lp-btn-secondary:hover { background: #141414; border-color: #999; }

  /* Stats bar */
  .lp-stats { background: #141414; border-top: 1px solid #2A2A2A; border-bottom: 1px solid #2A2A2A; padding: 32px 0; }
  .lp-stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
  .lp-stat { border-left: 2px solid #3B3B3B; padding-left: 18px; }
  .lp-stat-num { font-size: 30px; font-weight: 800; line-height: 1.1; }
  .lp-stat-label { font-size: 13px; color: #A0A0A0; margin-top: 4px; line-height: 1.4; }

  /* Sections */
  .lp-section { padding: 72px 0; }
  .lp-section h2 { font-size: clamp(26px, 3.5vw, 34px); font-weight: 700; margin-bottom: 14px; line-height: 1.2; }
  .lp-subtitle { font-size: 18px; color: #A0A0A0; max-width: 640px; margin-bottom: 40px; }
  .lp-alt { background: #141414; }

  /* Cards */
  .lp-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 24px; }
  .lp-card { background: #1A1A1A; padding: 30px; border: 1px solid #2A2A2A; border-left: 4px solid #999; }
  .lp-card h3 { font-size: 19px; font-weight: 700; margin-bottom: 10px; }
  .lp-card p { font-size: 15px; color: #A0A0A0; line-height: 1.7; }

  /* Split: text + image */
  .lp-split { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 56px; align-items: center; }
  .lp-split img { width: 100%; height: 100%; max-height: 460px; object-fit: cover; display: block; border: 1px solid #2A2A2A; }
  .lp-checklist { list-style: none; margin-top: 8px; }
  .lp-checklist li { position: relative; padding: 10px 0 10px 34px; font-size: 16px; color: #C8C8C8; border-bottom: 1px solid #222; }
  .lp-checklist li::before { content: '✓'; position: absolute; left: 0; top: 10px; width: 22px; height: 22px; background: #999; color: #0A0A0A; font-size: 13px; font-weight: 700; display: flex; align-items: center; justify-content: center; }
  .lp-checklist li strong { color: #fff; }

  /* Featured project */
  .lp-project { display: grid; grid-template-columns: 1fr 1fr; border: 1px solid #2A2A2A; background: #1A1A1A; }
  .lp-project img { width: 100%; height: 100%; min-height: 320px; object-fit: cover; display: block; }
  .lp-project-body { padding: 40px; display: flex; flex-direction: column; justify-content: center; }
  .lp-project-tag { font-size: 12px; letter-spacing: 0.16em; text-transform: uppercase; color: #999; margin-bottom: 10px; }
  .lp-project-body h3 { font-size: 26px; font-weight: 800; margin-bottom: 12px; line-height: 1.2; }
  .lp-project-body p { font-size: 15px; color: #A0A0A0; line-height: 1.7; margin-bottom: 20px; }
  .lp-project-facts { display: flex; gap: 32px; flex-wrap: wrap; }
  .lp-project-facts div { font-size: 13px; color: #A0A0A0; }
  .lp-project-facts strong { display: block; font-size: 22px; color: #fff; }

  /* Process */
  .lp-steps { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; }
  .lp-step { padding: 26px; background: #1A1A1A; border: 1px solid #2A2A2A; }
  .lp-step-number { display: flex; align-items: center; justify-content: center; width: 36px; height: 36px; background: #999; color: #0A0A0A; font-weight: 700; font-size: 16px; margin-bottom: 16px; }
  .lp-step h3 { font-size: 17px; font-weight: 700; margin-bottom: 8px; }
  .lp-step p { font-size: 14px; color: #A0A0A0; line-height: 1.6; }

  /* FAQ */
  .lp-faq { max-width: 800px; }
  .lp-faq details { border-bottom: 1px solid #2A2A2A; padding: 20px 0; }
  .lp-faq summary { font-size: 17px; font-weight: 600; cursor: pointer; list-style: none; display: flex; justify-content: space-between; gap: 16px; }
  .lp-faq summary::-webkit-details-marker { display: none; }
  .lp-faq summary::after { content: '+'; color: #999; font-size: 22px; line-height: 1; }
  .lp-faq details[open] summary::after { content: '–'; }
  .lp-faq details p { margin-top: 12px; font-size: 15px; color: #A0A0A0; line-height: 1.7; }

  /* CTA banner */
  .lp-cta-banner { background: #050505; padding: 72px 0; text-align: center; border-top: 1px solid #2A2A2A; border-bottom: 1px solid #2A2A2A; }
  .lp-cta-banner h2 { font-size: clamp(26px, 3.5vw, 34px); margin-bottom: 12px; }
  .lp-cta-banner p { font-size: 18px; color: #A0A0A0; margin: 0 auto 32px; max-width: 560px; }
  .lp-cta-banner .lp-ctas { justify-content: center; }

  /* Contact */
  .lp-contact-layout { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 48px; align-items: start; }
  .lp-contact-info p { font-size: 16px; color: #A0A0A0; margin-bottom: 24px; line-height: 1.7; }
  .lp-contact-detail { padding: 10px 0; font-size: 16px; color: #A0A0A0; }
  .lp-contact-detail strong { color: #fff; margin-right: 6px; }
  .lp-contact-detail a { color: #fff; text-decoration: none; }
  .lp-creds { margin-top: 24px; padding-top: 20px; border-top: 1px solid #2A2A2A; font-size: 13px; color: #888; line-height: 1.8; }

  .lp-form { background: #1A1A1A; padding: 32px; border: 1px solid #2A2A2A; }
  .lp-form h3 { font-size: 20px; font-weight: 700; margin-bottom: 20px; }
  .lp-form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .lp-form-group { margin-bottom: 16px; }
  .lp-form-group label { display: block; font-size: 14px; font-weight: 600; margin-bottom: 6px; }
  .lp-form-group input, .lp-form-group textarea, .lp-form-group select { width: 100%; padding: 12px 16px; border: 1px solid #3B3B3B; border-radius: 0; font-size: 15px; font-family: inherit; background: #0A0A0A; color: #fff; }
  .lp-form-group textarea { resize: vertical; min-height: 100px; }
  .lp-form-group input:focus, .lp-form-group textarea:focus, .lp-form-group select:focus { outline: none; border-color: #999; box-shadow: 0 0 0 3px rgba(153,153,153,0.15); }
  .lp-form-group input::placeholder, .lp-form-group textarea::placeholder { color: #555; }
  .lp-form-group select option { background: #1A1A1A; color: #fff; }
  .lp-btn-submit { width: 100%; padding: 16px; background: #fff; color: #0A0A0A; border: none; font-size: 16px; font-weight: 600; cursor: pointer; transition: background 0.2s; }
  .lp-btn-submit:hover { background: #d4d4d4; }
  .lp-btn-submit:disabled { opacity: 0.6; cursor: not-allowed; }

  /* Sticky mobile call button */
  .lp-sticky-call { display: none; position: fixed; bottom: 0; left: 0; right: 0; z-index: 999; background: #fff; color: #0A0A0A; text-align: center; padding: 16px; font-size: 17px; font-weight: 700; text-decoration: none; }

  @media (max-width: 860px) {
    .lp-split, .lp-project, .lp-contact-layout, .lp-hero-grid { grid-template-columns: 1fr; }
    .lp-stats-grid { grid-template-columns: 1fr 1fr; }
    .lp-hero-x { display: none; }
  }
  @media (max-width: 768px) {
    .lp-hero { padding: 120px 0 56px; }
    .lp-section { padding: 52px 0; }
    .lp-form-row { grid-template-columns: 1fr; gap: 0; }
    .lp-project-body { padding: 28px; }
    .lp-sticky-call { display: block; }
    .lp-stat-num { font-size: 22px; }
    .lp-wrap { padding-bottom: 60px; }
  }
`;
