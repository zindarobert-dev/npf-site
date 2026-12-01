import { Link } from "react-router-dom";
import { C } from "../theme";
import { Badge, PainCard, PageWrapper, Section, SectionLabel } from "../components/UI";

const secondaryBtn = {
  background: "transparent", color: C.dark, border: `1px solid ${C.border}`,
  padding: "16px 30px", fontFamily: "'Inter', sans-serif", textDecoration: "none",
  fontSize: 13, fontWeight: 400, letterSpacing: "0.1em",
  textTransform: "uppercase", borderRadius: 3, transition: "all 0.3s",
  display: "inline-block",
};

export default function Home() {
  return (
    <PageWrapper>
      {/* ═══ HERO ═══ */}
      <section style={{
        minHeight: "calc(100vh - 80px)", display: "flex", alignItems: "center",
        padding: "60px clamp(20px, 5vw, 80px) 80px", position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0, opacity: 0.035,
          backgroundImage: `linear-gradient(${C.accent} 1px, transparent 1px), linear-gradient(90deg, ${C.accent} 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }} />
        <div style={{
          position: "absolute", top: "5%", right: "-15%",
          width: 800, height: 800, borderRadius: "50%",
          background: `radial-gradient(circle, ${C.accent}0A 0%, transparent 70%)`,
          filter: "blur(100px)",
        }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1, width: "100%" }}>
          <div className="fade-up"><Badge>Veteran-Owned</Badge></div>
          <h1 className="fade-up-d1" style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "clamp(40px, 6vw, 80px)", fontWeight: 700, lineHeight: 1.05,
            margin: "28px 0", maxWidth: 900, letterSpacing: "-0.03em", color: C.dark,
          }}>
            Your revenue isn't<br />
            the problem.<br />
            <span style={{ color: C.accent }}>Cash flow timing is.</span>
          </h1>
          <p className="fade-up-d2" style={{
            fontSize: "clamp(16px, 1.8vw, 20px)", color: C.gray, lineHeight: 1.7,
            maxWidth: 580, margin: "0 0 28px 0", fontWeight: 300,
          }}>
            For businesses where the money goes out months before it comes back in.
            Cash flow on one side, tax on the other, and the AI tools that take the
            busywork off your desk. Nationwide, fully remote.
          </p>

          {/* The "is this me?" test. Says what kind of business this is for
              without labelling the reader. */}
          <p className="fade-up-d2" style={{
            fontSize: "clamp(15px, 1.5vw, 17px)", color: C.dark, lineHeight: 1.6,
            maxWidth: 560, margin: "0 0 40px 0", fontWeight: 500,
            borderLeft: `2px solid ${C.accent}`, paddingLeft: 18,
          }}>
            If the money is real but it always arrives after the bills do,
            you're in the right place.
          </p>
          <div className="fade-up-d3" style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center", marginBottom: 80 }}>
            <Link to="/contact" style={{
              background: C.accent, color: "#fff", border: "1px solid transparent", textDecoration: "none",
              padding: "16px 36px", fontFamily: "'Inter', sans-serif",
              fontSize: 13, fontWeight: 700, letterSpacing: "0.1em",
              textTransform: "uppercase", borderRadius: 3, transition: "all 0.3s",
              display: "inline-block",
            }}>Talk to Robert →</Link>
            <Link to="/services" style={secondaryBtn}>Cash flow services</Link>
            <Link to="/tax-services" style={secondaryBtn}>Tax services</Link>
          </div>

        </div>
      </section>

      {/* ═══ PAIN POINTS ═══ */}
      <Section style={{ borderTop: `1px solid ${C.border}` }}>
        <SectionLabel label="The Problem" number="01" />
        <h2 style={{
          fontFamily: "'Inter', sans-serif", fontSize: "clamp(28px, 4vw, 44px)",
          fontWeight: 700, lineHeight: 1.15, maxWidth: 650, marginBottom: 20, letterSpacing: "-0.02em",
        }}>
          Your books are fine.
          <br /><span style={{ color: C.gray }}>Your cash timing isn't.</span>
        </h2>
        <p style={{ fontSize: 16, color: C.gray, lineHeight: 1.7, maxWidth: 560, marginBottom: 48 }}>
          Profitable businesses run short of cash all the time. Not because the work dried
          up, but because the money leaves months before it comes back. Revenue is healthy.
          The calendar is the problem.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 12 }}>
          <PainCard number="01" text="You billed the draw six weeks ago, retainage is still held back, and payroll for the next phase is due Friday." />
          <PainCard number="02" text="You can't tell if you'll make payroll in 60 days without pulling up three spreadsheets and guessing." />
          <PainCard number="03" text="Your books close weeks after month-end, so every decision gets made on numbers that are already stale." />
          <PainCard number="04" text="You can't explain to your banker why the line of credit has to be bigger, or when you'll pay it back down." />
        </div>
      </Section>

      {/* ═══ WHO THIS IS FOR ═══ */}
      <Section style={{ borderTop: `1px solid ${C.border}` }}>
        <SectionLabel label="Who This Is For" number="02" />
        <h2 style={{
          fontFamily: "'Inter', sans-serif", fontSize: "clamp(28px, 4vw, 44px)",
          fontWeight: 700, lineHeight: 1.15, maxWidth: 720, marginBottom: 20, letterSpacing: "-0.02em",
        }}>
          Three ways cash gets <span style={{ color: C.accent }}>stuck</span>.
        </h2>
        <p style={{ fontSize: 16, color: C.gray, lineHeight: 1.7, maxWidth: 560, marginBottom: 48 }}>
          We work with owner-led businesses between $1M and $5M in revenue, nationwide and
          fully remote. The pattern is always the same: the money is real, it just arrives
          late.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
          {[
            {
              num: "01",
              title: "Contractors and trades.",
              desc: "Progress billing, retainage held back for months, materials and payroll paid long before the draw lands. We forecast job by job, so you know which weeks are tight and which jobs are actually making money.",
            },
            {
              num: "02",
              title: "Seasonal businesses.",
              desc: "Cash and staff go out ahead of the busy season, then the lean stretch has to be carried. We time the line of credit and owner draws to the calendar instead of to the panic.",
            },
            {
              num: "03",
              title: "Inventory and distribution.",
              desc: "Cash sits in the warehouse. Suppliers want paying on their terms, customers pay on theirs, and you fund the gap in between. We model the whole cycle so the gap stops being a surprise.",
            },
          ].map(({ num, title, desc }) => (
            <div key={num} style={{
              background: C.bgCard, border: `1px solid ${C.border}`,
              padding: "36px 32px", borderRadius: 3, position: "relative",
              display: "flex", flexDirection: "column",
            }}>
              <span style={{
                fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600,
                color: C.accent, letterSpacing: "0.14em", display: "block", marginBottom: 20,
              }}>{num}</span>
              <h3 style={{
                fontFamily: "'Inter', sans-serif", fontSize: 22, fontWeight: 700,
                color: C.dark, margin: "0 0 12px 0", letterSpacing: "-0.01em",
              }}>{title}</h3>
              <p style={{
                fontFamily: "'Inter', sans-serif", fontSize: 15, color: C.gray,
                lineHeight: 1.7, margin: 0,
              }}>{desc}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 48, textAlign: "center" }}>
          <Link to="/seasonal-businesses" style={{
            color: C.accent, fontFamily: "'Inter', sans-serif", fontSize: 13,
            letterSpacing: "0.08em", textDecoration: "none", borderBottom: `1px solid ${C.accent}44`,
            paddingBottom: 2,
          }}>SEASONAL BUSINESS? READ THE FULL TAX GUIDE →</Link>
        </div>
      </Section>

      {/* ═══ AI TOOLS ═══ */}
      <Section style={{ borderTop: `1px solid ${C.border}` }}>
        <SectionLabel label="AI Tools & Automation" number="03" />
        <h2 style={{
          fontFamily: "'Inter', sans-serif", fontSize: "clamp(28px, 4vw, 44px)",
          fontWeight: 700, lineHeight: 1.15, maxWidth: 720, marginBottom: 20, letterSpacing: "-0.02em",
        }}>
          Bring the hospitality back to <span style={{ color: C.accent }}>hospitality</span>.
        </h2>
        <p style={{ fontSize: 16, color: C.gray, lineHeight: 1.7, maxWidth: 620, marginBottom: 48 }}>
          Nobody gets into this work because they love reconciliations. You got into it
          because you like hosting people. Somewhere along the way the business started
          asking for spreadsheets, reports, and hours every month you never get back.
          I build the tools that take that off your desk.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
          {[
            {
              num: "01",
              title: "Custom tools and dashboards.",
              desc: "Forecasting apps, trip and booking trackers, finance command centers. Built around the systems you already run, like QuickBooks and your booking platform, so nothing has to be ripped out.",
            },
            {
              num: "02",
              title: "Automating the repetitive work.",
              desc: "Reporting, reconciliations, pulling booking data into the forecast. The work that has to happen every month and does not need you to be the one doing it.",
            },
            {
              num: "03",
              title: "Practical AI, set up with you.",
              desc: "Where AI actually earns its place in your week, and how to use it. Set up alongside you, not handed over as a list of suggestions you will never get to.",
            },
          ].map(({ num, title, desc }) => (
            <div key={num} style={{
              background: C.bgCard, border: `1px solid ${C.border}`,
              padding: "36px 32px", borderRadius: 3, position: "relative",
              display: "flex", flexDirection: "column",
            }}>
              <span style={{
                fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600,
                color: C.accent, letterSpacing: "0.14em", display: "block", marginBottom: 20,
              }}>{num}</span>
              <h3 style={{
                fontFamily: "'Inter', sans-serif", fontSize: 22, fontWeight: 700,
                color: C.dark, margin: "0 0 12px 0", letterSpacing: "-0.01em",
              }}>{title}</h3>
              <p style={{
                fontFamily: "'Inter', sans-serif", fontSize: 15, color: C.gray,
                lineHeight: 1.7, margin: 0,
              }}>{desc}</p>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 16, color: C.gray, lineHeight: 1.7, maxWidth: 620, marginTop: 40, marginBottom: 24 }}>
          I did not learn this from a course. I learned it building real tools, for clients
          and for my own business. The case studies are the proof.
        </p>
        <Link to="/case-studies" style={{
          color: C.accent, fontFamily: "'Inter', sans-serif", fontSize: 13,
          letterSpacing: "0.08em", textDecoration: "none", borderBottom: `1px solid ${C.accent}44`,
          paddingBottom: 2,
        }}>SEE WHAT I'VE BUILT →</Link>
      </Section>

      {/* ═══ THE SHOULDER SEASON ═══ */}
      <Section style={{ borderTop: `1px solid ${C.border}` }}>
        <SectionLabel label="Free Industry Data" number="04" />
        <h2 style={{
          fontFamily: "'Inter', sans-serif", fontSize: "clamp(28px, 4vw, 44px)",
          fontWeight: 700, lineHeight: 1.15, maxWidth: 760, marginBottom: 20, letterSpacing: "-0.02em",
        }}>
          Free industry data from <span style={{ color: C.accent }}>The Shoulder Season</span>.
        </h2>
        <p style={{ fontSize: 16, color: C.gray, lineHeight: 1.7, maxWidth: 620, marginBottom: 48 }}>
          I run a free public data source for the business of tourism. No signup, no
          subscription, no sales call attached to it. If it helps you read your own
          season, use it.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
          {[
            {
              title: "Seasonal Business Conditions Index",
              desc: "One monthly reading on whether conditions are running with you or against you.",
              href: "https://theshoulderseason.co/data/conditions",
            },
            {
              title: "The 27-indicator dashboard",
              desc: "Travel, labor, fuel, lending, and spending indicators in one place, updated as the sources publish.",
              href: "https://theshoulderseason.co/data/dashboard",
            },
            {
              title: "County market finder",
              desc: "Screen any county in the country and read the market you actually operate in.",
              href: "https://theshoulderseason.co/data/market-finder",
            },
          ].map(({ title, desc, href }) => (
            <a
              key={title}
              href={href}
              target="_blank"
              rel="noopener"
              style={{
                background: C.bgCard, border: `1px solid ${C.border}`,
                padding: "36px 32px", borderRadius: 3, textDecoration: "none",
                display: "flex", flexDirection: "column",
              }}
            >
              <h3 style={{
                fontFamily: "'Inter', sans-serif", fontSize: 20, fontWeight: 700,
                color: C.dark, margin: "0 0 12px 0", letterSpacing: "-0.01em",
              }}>{title}</h3>
              <p style={{
                fontFamily: "'Inter', sans-serif", fontSize: 15, color: C.gray,
                lineHeight: 1.7, margin: "0 0 20px 0", flex: 1,
              }}>{desc}</p>
              <span style={{
                fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 700,
                letterSpacing: "0.1em", textTransform: "uppercase", color: C.accent,
              }}>Open it ↗</span>
            </a>
          ))}
        </div>
        <p style={{ fontSize: 16, color: C.gray, lineHeight: 1.7, maxWidth: 640, marginTop: 40 }}>
          There are nine free calculators there too, for off-season runway, line of credit,
          break-even, staffing, and the other questions that land once the season is over.{" "}
          <a href="https://theshoulderseason.co/tools" target="_blank" rel="noopener" style={{
            color: C.accent, textDecoration: "none", borderBottom: `1px solid ${C.accent}44`,
          }}>Use the calculators ↗</a>
        </p>
      </Section>

      {/* ═══ THE THREE SEEDS ═══ */}
      <Section style={{ borderTop: `1px solid ${C.border}` }}>
        <SectionLabel label="The Three Seeds" number="05" />
        <h2 style={{
          fontFamily: "'Inter', sans-serif", fontSize: "clamp(28px, 4vw, 44px)",
          fontWeight: 700, lineHeight: 1.15, maxWidth: 720, marginBottom: 48, letterSpacing: "-0.02em",
        }}>
          <span style={{ color: C.accent }}>Three Seeds</span> puts its name on three things.
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
          {[
            {
              num: "01",
              title: "Accurate historicals.",
              desc: "Books that close on time and reflect what actually happened. Numbers you can audit, build on, and put in front of a lender.",
            },
            {
              num: "02",
              title: "Outcomes we own.",
              desc: "We're accountable for the financial result, not just the report. If something slips, we own the fix.",
            },
            {
              num: "03",
              title: "Early warning.",
              desc: "We see trouble while there's still time to act. You know before the bank, the buyer, or the board does.",
            },
          ].map(({ num, title, desc }) => (
            <div key={num} style={{
              background: C.bgCard, border: `1px solid ${C.border}`,
              padding: "36px 32px", borderRadius: 3, position: "relative",
              display: "flex", flexDirection: "column",
            }}>
              <span style={{
                fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600,
                color: C.accent, letterSpacing: "0.14em", display: "block", marginBottom: 20,
              }}>{num}</span>
              <h3 style={{
                fontFamily: "'Inter', sans-serif", fontSize: 22, fontWeight: 700,
                color: C.dark, margin: "0 0 12px 0", letterSpacing: "-0.01em",
              }}>{title}</h3>
              <p style={{
                fontFamily: "'Inter', sans-serif", fontSize: 15, color: C.gray,
                lineHeight: 1.7, margin: 0,
              }}>{desc}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 56, textAlign: "center" }}>
          <p style={{
            fontFamily: "'Inter', sans-serif", fontSize: 17, color: C.dark,
            fontWeight: 600, margin: "0 0 6px 0",
          }}>
            Monthly engagements start at $1,100.
          </p>
          <p style={{ fontSize: 14, color: C.gray, margin: "0 0 24px 0" }}>
            No contracts. Month to month.
          </p>
          <Link to="/services" style={{
            color: C.accent, fontFamily: "'Inter', sans-serif", fontSize: 13,
            letterSpacing: "0.08em", textDecoration: "none", borderBottom: `1px solid ${C.accent}44`,
            paddingBottom: 2,
          }}>SEE THE SERVICE TIERS →</Link>
        </div>
      </Section>
    </PageWrapper>
  );
}
