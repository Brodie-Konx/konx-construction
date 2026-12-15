import type { Metadata } from "next";
import OpenDayForm from "./OpenDayForm";

// Alternative fit-out landing page concept ("Open sooner").
// Not indexed by Google while it's being compared with /commercial-fit-out.
export const metadata: Metadata = {
  title: { absolute: "Commercial Fit Outs Perth, Planned From Your Opening Day | Konx Construction Group" },
  description:
    "Perth commercial fit-outs planned backwards from the day you open. One fixed lump-sum price, one builder on site, one date. Licensed WA builder.",
  robots: { index: false, follow: true },
};

const styles = `
  .od { font-family: var(--font-geist-sans, 'Geist', system-ui, sans-serif); background: #0A0A0A; padding: 92px 16px 16px; color: #0E0E0E; }
  .od *, .od *::before, .od *::after { box-sizing: border-box; margin: 0; padding: 0; }
  .od-sheet { max-width: 1280px; margin: 0 auto; background: #F3F1EC; border-radius: 4px; overflow: hidden; }
  .od-in { padding: 0 56px; }
  .od-kicker { font-size: 12px; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; color: #77736B; }

  /* HERO */
  .od-hero { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 56px; padding-top: 56px; padding-bottom: 56px; border-bottom: 1px solid #DDD9D0; }
  .od-hero h1 { font-size: clamp(56px, 9vw, 132px); font-weight: 800; line-height: 0.86; letter-spacing: -0.045em; margin: 20px 0 26px; }
  .od-hero h1 em { font-style: normal; color: #A7A297; }
  .od-lede { font-size: 19px; line-height: 1.55; color: #3B3934; max-width: 520px; }
  .od-lede strong { color: #0E0E0E; }

  /* Backwards timeline */
  .od-line { margin-top: 44px; }
  .od-line-bar { display: grid; grid-template-columns: 1fr 1.3fr 2fr 0.6fr; gap: 4px; }
  .od-seg { height: 10px; background: #D9D5CB; }
  .od-seg.s2 { background: #B9B4A8; } .od-seg.s3 { background: #6F6B62; } .od-seg.s4 { background: #0E0E0E; }
  .od-line-labels { display: grid; grid-template-columns: 1fr 1.3fr 2fr 0.6fr; gap: 4px; margin-top: 10px; font-size: 12px; color: #77736B; }
  .od-line-labels b { display: block; color: #0E0E0E; font-size: 13px; }
  .od-line-labels div:last-child { text-align: right; }
  .od-arrow { margin-top: 14px; font-size: 13px; color: #3B3934; display: flex; align-items: center; gap: 10px; }
  .od-arrow::before { content: ''; flex: 1; height: 1px; background: repeating-linear-gradient(90deg, #0E0E0E 0 6px, transparent 6px 11px); order: 2; }
  .od-arrow span { order: 1; } .od-arrow i { order: 3; font-style: normal; font-weight: 700; }

  /* FORM */
  .od-form { background: #0E0E0E; color: #fff; padding: 30px; align-self: start; }
  .od-form-head { display: flex; align-items: baseline; gap: 12px; margin: 22px 0 10px; }
  .od-form-head:first-child { margin-top: 0; }
  .od-step { font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #8C877C; white-space: nowrap; }
  .od-form h3 { font-size: 17px; font-weight: 700; }
  .od-form input, .od-form select { width: 100%; padding: 12px 14px; background: #1A1A1A; border: 1px solid #333; color: #fff; font-size: 15px; font-family: inherit; border-radius: 0; color-scheme: dark; }
  .od-form input:focus, .od-form select:focus { outline: none; border-color: #F3F1EC; }
  .od-form input::placeholder { color: #6A6A6A; }
  .od-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 8px; }
  .od-chips { display: flex; flex-wrap: wrap; gap: 8px; }
  .od-chip { padding: 9px 14px; border: 1px solid #3A3A3A; background: transparent; color: #D6D6D6; font-size: 14px; font-family: inherit; cursor: pointer; transition: all 0.15s; }
  .od-chip:hover { border-color: #888; }
  .od-chip.on { background: #F3F1EC; color: #0E0E0E; border-color: #F3F1EC; font-weight: 600; }
  .od-submit { width: 100%; margin-top: 18px; padding: 17px; background: #F3F1EC; color: #0E0E0E; border: none; font-size: 15px; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; cursor: pointer; font-family: inherit; }
  .od-submit:hover { background: #fff; }
  .od-submit:disabled { opacity: 0.6; cursor: not-allowed; }
  .od-note { font-size: 12px; color: #8C877C; text-align: center; margin-top: 10px; }
  .od-error { color: #ff8a8a; font-size: 14px; margin-top: 12px; }
  .od-done { text-align: center; padding: 56px 30px; }
  .od-done-mark { width: 52px; height: 52px; margin: 0 auto 18px; border-radius: 50%; background: #F3F1EC; color: #0E0E0E; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: 800; }
  .od-done p { color: #A7A297; margin-top: 10px; }
  .od-done a { color: #fff; }

  /* THREE PROMISES */
  .od-three { display: grid; grid-template-columns: repeat(3, 1fr); border-bottom: 1px solid #DDD9D0; }
  .od-col { padding: 44px 40px 44px 0; }
  .od-col + .od-col { padding-left: 40px; border-left: 1px solid #DDD9D0; }
  .od-big { font-size: 64px; font-weight: 800; letter-spacing: -0.04em; line-height: 1; }
  .od-col h2 { font-size: 20px; font-weight: 700; margin: 14px 0 8px; }
  .od-col p { font-size: 15px; color: #57534B; line-height: 1.6; }

  /* CLOSER */
  .od-close { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 40px; align-items: end; padding-top: 48px; padding-bottom: 52px; }
  .od-close h2 { font-size: clamp(32px, 4vw, 54px); font-weight: 800; letter-spacing: -0.035em; line-height: 0.95; }
  .od-close h2 em { font-style: normal; color: #A7A297; }
  .od-types { margin-top: 18px; font-size: 15px; color: #57534B; }
  .od-close-side { text-align: right; }
  .od-tel { font-size: 34px; font-weight: 800; letter-spacing: -0.02em; color: #0E0E0E; text-decoration: none; display: inline-block; border-bottom: 3px solid #0E0E0E; }
  .od-creds { font-size: 12px; color: #77736B; margin-top: 14px; letter-spacing: 0.04em; }
  .od-btn { display: inline-block; margin-top: 18px; padding: 15px 26px; background: #0E0E0E; color: #F3F1EC; font-size: 14px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; text-decoration: none; }

  .od-sticky { display: none; position: fixed; bottom: 0; left: 0; right: 0; z-index: 999; background: #F3F1EC; color: #0E0E0E; text-align: center; padding: 16px; font-size: 16px; font-weight: 800; text-decoration: none; border-top: 1px solid #0E0E0E; }

  @media (max-width: 980px) {
    .od-in { padding-left: 24px; padding-right: 24px; }
    .od-hero, .od-close { grid-template-columns: 1fr; gap: 36px; }
    .od-three { grid-template-columns: 1fr; }
    .od-col, .od-col + .od-col { padding: 28px 0; border-left: none; }
    .od-col + .od-col { border-top: 1px solid #DDD9D0; }
    .od-close-side { text-align: left; }
  }
  @media (max-width: 600px) {
    .od { padding: 88px 0 56px; }
    .od-sheet { border-radius: 0; }
    .od-in { padding-left: 18px; padding-right: 18px; }
    .od-hero { padding-top: 32px; }
    .od-form { padding: 22px 18px; margin: 0 -18px; }
    .od-grid { grid-template-columns: 1fr; }
    .od-line-labels span { display: none; }
    .od-sticky { display: block; }
  }
`;

export default function FitOutOpenDayPage() {
  return (
    <>
      <style>{styles}</style>
      <div className="od">
        <div className="od-sheet">
          {/* HERO */}
          <section className="od-in od-hero">
            <div>
              <div className="od-kicker">Commercial Fit-Outs · Perth</div>
              <h1>
                Open<br />
                <em>sooner.</em>
              </h1>
              <p className="od-lede">
                Every week a tenancy sits empty is rent with no revenue. So we don&apos;t start with the floor plan.
                <strong> We start with the day you open, and plan every trade backwards from it.</strong>
              </p>

              <div className="od-line" aria-label="Fit-out programme planned backwards from opening day">
                <div className="od-line-bar">
                  <div className="od-seg s1" />
                  <div className="od-seg s2" />
                  <div className="od-seg s3" />
                  <div className="od-seg s4" />
                </div>
                <div className="od-line-labels">
                  <div><b>Keys</b><span>Site measure</span></div>
                  <div><b>Design &amp; approvals</b><span>Locked scope &amp; price</span></div>
                  <div><b>Build</b><span>Trades sequenced to the date</span></div>
                  <div><b>Open</b><span>Your day</span></div>
                </div>
                <div className="od-arrow">
                  <i>←</i>
                  <span>We plan from right to left</span>
                </div>
              </div>
            </div>

            <div id="quote">
              <OpenDayForm />
            </div>
          </section>

          {/* THREE PROMISES */}
          <section className="od-in od-three">
            <div className="od-col">
              <div className="od-big">1 date.</div>
              <h2>Your opening day sets the programme.</h2>
              <p>Every trade, delivery and inspection is booked to land before it, and you see the plan before you sign.</p>
            </div>
            <div className="od-col">
              <div className="od-big">1 price.</div>
              <h2>A fixed lump sum.</h2>
              <p>One number, backed by a detailed inclusions and exclusions scope. No drip-fed extras halfway through.</p>
            </div>
            <div className="od-col">
              <div className="od-big">1 builder.</div>
              <h2>The person on site makes the calls.</h2>
              <p>No account managers relaying messages. Questions get answered on site, the same day they come up.</p>
            </div>
          </section>

          {/* CLOSER */}
          <section className="od-in od-close">
            <div>
              <h2>
                Offices, shops, clinics,<br />
                <em>showrooms &amp; more.</em>
              </h2>
              <p className="od-types">
                New tenancies, refurbishments and make-goods across Perth, from empty shell to a space ready to trade.
              </p>
            </div>
            <div className="od-close-side">
              <a href="tel:0478530664" className="od-tel">0478 530 664</a>
              <div className="od-creds">WA BUILDER BC106830 · $20M PUBLIC LIABILITY</div>
              <a href="#quote" className="od-btn">Plan my fit-out ↑</a>
            </div>
          </section>
        </div>
        <a href="tel:0478530664" className="od-sticky">📞 Call 0478 530 664</a>
      </div>
    </>
  );
}
