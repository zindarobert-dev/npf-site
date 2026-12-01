import { Link } from "react-router-dom";
import { C } from "../theme";
import { ServiceCard, SectionLabel, PageWrapper, Section, Badge } from "../components/UI";

export default function Services() {
  return (
    <PageWrapper>
      {/* Hero */}
      <Section style={{ paddingTop: 100, paddingBottom: 40 }}>
        <SectionLabel label="Cash Flow Services" number="02" />
        <h1 style={{
          fontFamily: "'Inter', sans-serif", fontSize: "clamp(36px, 5vw, 64px)",
          fontWeight: 700, lineHeight: 1.08, maxWidth: 700, marginBottom: 20, letterSpacing: "-0.03em",
        }}>
          Three tiers.<br /><span style={{ color: C.accent }}>One cash flow system.</span>
        </h1>
        <p style={{ fontSize: 18, color: C.gray, lineHeight: 1.7, maxWidth: 560, marginBottom: 0, fontWeight: 300 }}>
          Start where you are. Scale when you're ready. Every tier builds toward the same
          thing: a Financial Command System that shows you where the cash goes before it
          goes. Nationwide, fully remote.
        </p>
      </Section>

      {/* Cards */}
      <Section style={{ paddingTop: 0 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20, marginBottom: 20 }}>
          <ServiceCard tier="Tier 01" title="Bookkeeping & Compliance"
            description="Clean books, tax-ready records, and a foundation that won't crack under growth. The floor, not the ceiling."
            features={["Monthly reconciliation & close", "AP/AR management", "Payroll coordination", "Sales tax & compliance filings"]} />
          <ServiceCard tier="Tier 02" title="Controller Services" isHighlight
            description="Oversight that catches the squeeze while there is still time to act. Cash flow forecasting, budget variance, and reporting a lender will accept."
            features={["Budget vs. actual reporting", "Cash flow forecasting", "Financial process design", "Audit preparation & support"]} />
          <ServiceCard tier="Tier 03" title="Part Time CFO"
            description="Strategic financial leadership. Capital structure, lender relationships, and the judgment calls that decide whether a tight quarter is survivable."
            features={["Capital structure & debt strategy", "Scenario modeling & forecasting", "Board & lender reporting", "M&A and exit readiness"]} />
        </div>

        {/* Starting price. Sits against the tiers deliberately, and says out
            loud that the one-time engagement below is not covered by it. */}
        <div style={{
          border: `1px solid ${C.accent}44`, background: C.accentDim,
          borderRadius: 3, padding: "28px 32px", marginBottom: 20,
          display: "flex", flexWrap: "wrap", alignItems: "baseline",
          justifyContent: "space-between", gap: 16,
        }}>
          <div>
            <div style={{
              fontFamily: "'Inter', sans-serif", fontSize: "clamp(20px, 2.4vw, 26px)",
              fontWeight: 700, color: C.dark, letterSpacing: "-0.01em", marginBottom: 6,
            }}>
              Monthly engagements start at $1,100.
            </div>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: C.gray, lineHeight: 1.6 }}>
              No contracts. Month to month. Scoped after a free discovery call,
              and you see the price before anything starts.
            </div>
          </div>
          <div style={{
            fontFamily: "'Inter', sans-serif", fontSize: 13, color: C.gray,
            lineHeight: 1.6, maxWidth: 260,
          }}>
            The one-time Financial Discovery below is quoted separately.
          </div>
        </div>

        {/* Full-width one-time offer */}
        <div style={{
          background: C.bgCard, border: `1px solid ${C.border}`,
          padding: "40px 40px", borderRadius: 3, marginBottom: 60,
          position: "relative",
        }}>
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: 40, alignItems: "start",
          }}>
            {/* Left column: title + description */}
            <div>
              <span style={{
                fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 600,
                color: C.accent, textTransform: "uppercase", letterSpacing: "0.18em",
                marginBottom: 16, display: "inline-block",
              }}>One-Time Engagement</span>
              <h3 style={{
                fontFamily: "'Inter', sans-serif", fontSize: 28, fontWeight: 700,
                color: C.dark, margin: "0 0 16px 0", letterSpacing: "-0.01em",
              }}>Financial Discovery</h3>
              <p style={{
                fontFamily: "'Inter', sans-serif", fontSize: 15, color: C.gray,
                lineHeight: 1.7, margin: 0,
              }}>
                For owners who know something's off but aren't ready for a monthly commitment.
                A single deep dive: we audit your books, your processes, and where your cash
                actually goes, then hand you a written diagnostic and a clear plan for what
                needs to change. No lock-in. No retainer.
              </p>
            </div>

            {/* Right column: features + CTA */}
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
                {[
                  "Complete audit of books and reconciliations",
                  "Review of financial reporting and process gaps",
                  "Cash flow visibility assessment",
                  "Written diagnostic with prioritized action plan",
                  "60-minute walkthrough of findings",
                ].map((f, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <span style={{ color: C.accent, fontSize: 14, marginTop: 2, flexShrink: 0 }}>→</span>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: C.grayLight, lineHeight: 1.6 }}>{f}</span>
                  </div>
                ))}
              </div>
              <Link to="/contact" style={{
                display: "inline-block", textAlign: "center", alignSelf: "flex-start",
                background: C.accent, color: "#fff", textDecoration: "none",
                padding: "14px 32px", fontFamily: "'Inter', sans-serif",
                fontSize: 12, fontWeight: 700, letterSpacing: "0.12em",
                textTransform: "uppercase", borderRadius: 2,
              }}>Start Discovery →</Link>
            </div>
          </div>
        </div>
      </Section>

      {/* AI tools */}
      <Section style={{ paddingTop: 0, paddingBottom: 60 }}>
        <div style={{
          background: C.bgCard, border: `1px solid ${C.border}`,
          padding: "40px 40px", borderRadius: 3,
        }}>
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: 40, alignItems: "start",
          }}>
            <div>
              <span style={{
                fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 600,
                color: C.accent, textTransform: "uppercase", letterSpacing: "0.18em",
                marginBottom: 16, display: "inline-block",
              }}>Included or scoped as a project</span>
              <h3 style={{
                fontFamily: "'Inter', sans-serif", fontSize: 28, fontWeight: 700,
                color: C.dark, margin: "0 0 16px 0", letterSpacing: "-0.01em",
              }}>AI Tools &amp; Automation</h3>
              <p style={{
                fontFamily: "'Inter', sans-serif", fontSize: 15, color: C.gray,
                lineHeight: 1.7, margin: "0 0 16px 0",
              }}>
                Most people get into this work because they like hosting guests, not
                because they like reconciliations. I build the tools and automations that
                take the busywork off your desk, so running the business costs you less of
                your week.
              </p>
              <p style={{
                fontFamily: "'Inter', sans-serif", fontSize: 15, color: C.gray,
                lineHeight: 1.7, margin: 0,
              }}>
                This can ride along inside a monthly engagement or be scoped on its own as
                a build. Either way it starts with the same question: what is eating your
                time that should not be.
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
                {[
                  "Custom forecasting apps and finance command centers",
                  "Trip, booking, and location-level trackers",
                  "Connected to what you already run, like QuickBooks and your booking platform",
                  "Automated reporting and reconciliations",
                  "Practical day-to-day AI, set up alongside you",
                ].map((f, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <span style={{ color: C.accent, fontSize: 14, marginTop: 2, flexShrink: 0 }}>→</span>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: C.grayLight, lineHeight: 1.6 }}>{f}</span>
                  </div>
                ))}
              </div>
              <Link to="/case-studies" style={{
                display: "inline-block", textAlign: "center", alignSelf: "flex-start",
                background: "transparent", color: C.dark, textDecoration: "none",
                border: `1px solid ${C.border}`,
                padding: "14px 32px", fontFamily: "'Inter', sans-serif",
                fontSize: 12, fontWeight: 700, letterSpacing: "0.12em",
                textTransform: "uppercase", borderRadius: 2,
              }}>See What I've Built →</Link>
            </div>
          </div>
        </div>
      </Section>

      {/* How it works */}
      <Section style={{ borderTop: `1px solid ${C.border}` }}>
        <h2 style={{
          fontFamily: "'Inter', sans-serif", fontSize: "clamp(24px, 3.5vw, 36px)",
          fontWeight: 700, lineHeight: 1.15, marginBottom: 48, letterSpacing: "-0.02em",
        }}>
          How engagement works
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }}>
          {[
            { step: "01", title: "Discovery Call", desc: "30 minutes. We learn your business, your pain points, and what 'fixed' looks like for you." },
            { step: "02", title: "Diagnostic Review", desc: "We audit your current books, processes, and financial infrastructure, then tell you exactly what needs to happen." },
            { step: "03", title: "Onboarding", desc: "We slot into your operations within two weeks. No disruption. Parallel run with existing processes." },
            { step: "04", title: "Command", desc: "Monthly reporting, cash flow visibility, and strategic guidance. You make better decisions, starting immediately." },
          ].map(({ step, title, desc }) => (
            <div key={step} style={{
              background: C.bgCard, border: `1px solid ${C.border}`,
              padding: "32px 28px", borderRadius: 3,
            }}>
              <span style={{
                fontFamily: "'Inter', sans-serif", fontSize: 32, fontWeight: 700,
                color: C.accent, opacity: 0.3, display: "block", marginBottom: 12,
              }}>{step}</span>
              <h3 style={{
                fontFamily: "'Inter', sans-serif", fontSize: 18, fontWeight: 700,
                color: C.dark, marginBottom: 10,
              }}>{title}</h3>
              <p style={{ fontSize: 14, color: C.gray, lineHeight: 1.65, margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section style={{ borderTop: `1px solid ${C.border}`, textAlign: "center" }}>
        <h2 style={{
          fontFamily: "'Inter', sans-serif", fontSize: "clamp(24px, 3.5vw, 36px)",
          fontWeight: 700, marginBottom: 16, letterSpacing: "-0.02em",
        }}>Ready to take command?</h2>
        <p style={{ fontSize: 16, color: C.gray, marginBottom: 32, maxWidth: 440, margin: "0 auto 32px" }}>
          No contracts. Month-to-month. Nationwide and fully remote.
          Start with a free discovery call.
        </p>
        <Link to="/contact" style={{
          background: C.accent, color: "#fff", textDecoration: "none",
          padding: "16px 40px", fontFamily: "'Inter', sans-serif",
          fontSize: 13, fontWeight: 700, letterSpacing: "0.1em",
          textTransform: "uppercase", borderRadius: 3, display: "inline-block",
        }}>Get Started →</Link>
      </Section>
    </PageWrapper>
  );
}
