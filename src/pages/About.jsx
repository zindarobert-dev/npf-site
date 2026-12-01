import { Link } from "react-router-dom";
import { C } from "../theme";
import { Badge, SectionLabel, PageWrapper, Section } from "../components/UI";

export default function About() {
  return (
    <PageWrapper>
      {/* Hero */}
      <Section style={{ paddingTop: 100, paddingBottom: 40 }}>
        <SectionLabel label="About" number="04" />
        <h1 style={{
          fontFamily: "'Inter', sans-serif", fontSize: "clamp(36px, 5vw, 64px)",
          fontWeight: 700, lineHeight: 1.08, maxWidth: 700, marginBottom: 20, letterSpacing: "-0.03em",
        }}>
          About <span style={{ color: C.accent }}>Three Seeds.</span>
        </h1>
        <p style={{ fontSize: 18, color: C.gray, lineHeight: 1.7, maxWidth: 580, marginBottom: 0, fontWeight: 300 }}>
          Why we're named what we are.
        </p>
      </Section>

      {/* The Story */}
      <Section style={{ borderTop: `1px solid ${C.border}` }}>
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 60, alignItems: "start",
        }}>
          <div>
            <h2 style={{
              fontFamily: "'Inter', sans-serif", fontSize: "clamp(24px, 3.5vw, 36px)",
              fontWeight: 700, lineHeight: 1.15, marginBottom: 24, letterSpacing: "-0.02em",
            }}>
              Grown to last. Watched close.
            </h2>
            <p style={{ fontSize: 16, color: C.gray, lineHeight: 1.8, marginBottom: 20 }}>
              The avocado isn't a logo. It's the fruit my daughters love, and my girls are my
              whole world. That's where the name starts.
            </p>
            <p style={{ fontSize: 16, color: C.gray, lineHeight: 1.8, marginBottom: 20 }}>
              An avocado grows on its own schedule, not yours. And nobody serious about it
              plants a single seed. You plant several. You already know that, because you
              didn't build one business. You built a few, plus the property, plus whatever you
              started on the side. Some took fast. Some took longer than you budgeted for. Some
              didn't take at all. That isn't recklessness. It's what real ownership looks like:
              more than one thing in the ground, none of them on the same clock, and the one
              that's tended right becomes something that outlives the person who planted it.
            </p>
            <p style={{ fontSize: 16, color: C.gray, lineHeight: 1.8, marginBottom: 20 }}>
              A grove that size needs one person watching all of it. That's the seat I take.
              The books clean, the tax deliberate, the entities pointed the same direction, and
              the right specialist pulled in when the moment calls for a lawyer or a banker
              instead of an accountant. Not another advisor watching one slice. The one who
              sees the whole thing. You keep running the businesses. I own the numbers across
              all of them.
            </p>
            <p style={{ fontSize: 16, color: C.gray, lineHeight: 1.8, marginBottom: 20 }}>
              I don't hand you a forecast and walk off. My name goes on the outcome. Each of
              these is on its own schedule, and every season turns eventually. My job is that
              you see it coming, on all of them, and you're not standing there alone when it
              does.
            </p>
            <p style={{ fontSize: 16, color: C.gray, lineHeight: 1.8, marginBottom: 32, fontStyle: "italic" }}>
              Grown to last. Watched close.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Badge>U.S. Veteran</Badge>
              <Badge>3x Dad</Badge>
              <Badge>100-Mile Finisher</Badge>
              <Badge>Half Ironman</Badge>
            </div>
          </div>

          {/* Portrait */}
          <figure style={{
            margin: 0,
            border: `1px solid ${C.border}`,
            borderRadius: 3, overflow: "hidden",
            background: C.bgCard,
          }}>
            <img
              src="/headshot.jpg"
              alt="Robert Zinda, Founder of Three Seeds"
              style={{
                display: "block", width: "100%", height: "auto",
                aspectRatio: "2 / 3", objectFit: "cover",
              }}
            />
            <figcaption style={{
              padding: "20px 24px",
              borderTop: `1px solid ${C.border}`,
              background: C.bgCard,
            }}>
              <div style={{
                fontFamily: "'Inter', sans-serif", fontSize: 11,
                color: C.accent, textTransform: "uppercase", letterSpacing: "0.15em",
                marginBottom: 6, fontWeight: 600,
              }}>Founder</div>
              <div style={{
                fontFamily: "'Inter', sans-serif", fontSize: 18, fontWeight: 700,
                color: C.dark, letterSpacing: "-0.005em",
              }}>Robert Zinda</div>
              <a
                href="https://www.linkedin.com/in/robert-zinda-2916457a/"
                rel="noopener"
                target="_blank"
                style={{
                  display: "inline-block", marginTop: 10,
                  fontFamily: "'Inter', sans-serif", fontSize: 12,
                  color: C.accent, textDecoration: "none",
                  borderBottom: `1px solid ${C.accent}44`, paddingBottom: 1,
                }}
              >LinkedIn →</a>
            </figcaption>
          </figure>
        </div>
      </Section>

      {/* Background */}
      {/* TODO [ROBERT] CREDENTIALS. Nothing below claims a licence or
          designation, because I do not know your status and will not guess.
          If you hold or are pursuing anything (EA, CPA candidate, PTIN, a
          degree worth naming), add it here and tell me, so it also goes into
          the Person schema in index.html. On a tax and finance site this line
          carries real weight. Do not claim CPA licensure. */}
      <Section style={{ borderTop: `1px solid ${C.border}` }}>
        <h2 style={{
          fontFamily: "'Inter', sans-serif", fontSize: "clamp(24px, 3.5vw, 36px)",
          fontWeight: 700, lineHeight: 1.15, marginBottom: 24, letterSpacing: "-0.02em",
        }}>
          The background.
        </h2>
        <div style={{ maxWidth: 760 }}>
          <p style={{ fontSize: 16, color: C.gray, lineHeight: 1.8, marginBottom: 20 }}>
            I served in the U.S. Army as an explosive ordnance disposal technician. People
            hear that and picture checklists. The checklists exist and they matter, but
            following one exactly was almost never the job. Nearly all of it was
            improvisation: reading a situation nobody had written down yet, and deciding
            what to do next with everything on the line. What makes that possible is
            training deep enough that you can think on your feet without panic making the
            call for you.
          </p>
          <p style={{ fontSize: 16, color: C.gray, lineHeight: 1.8, marginBottom: 20 }}>
            That's what I carried into this work. Process matters in a set of books, and I
            run it. But the value shows up the moment a forecast breaks, a lender changes
            its mind, or a season comes in short and somebody has to stay level and decide.
            I learned to do that where the stakes were not financial.
          </p>
          <p style={{ fontSize: 16, color: C.gray, lineHeight: 1.8, marginBottom: 20 }}>
            Since then my work has been financial modeling and FP&amp;A, most of it for
            seasonal outdoor and tourism operators, along with clients in oil and gas,
            contracting, and subscription and wellness businesses. Different industries,
            one underlying question: when does the money actually arrive, and what has to
            be survived in the stretch before it does.
          </p>
          <p style={{ fontSize: 16, color: C.gray, lineHeight: 1.8, marginBottom: 20 }}>
            I build my clients' finance systems myself. Not a template, and not a referral
            to a software vendor. Increasingly I build them with AI, which is what lets one
            person ship a custom forecasting app on an operator's timeline instead of a
            software company's.
          </p>
          <p style={{ fontSize: 16, color: C.gray, lineHeight: 1.8, marginBottom: 20 }}>
            I'm also the founder of{" "}
            <a href="https://theshoulderseason.co" target="_blank" rel="noopener" style={{
              color: C.accent, textDecoration: "none", borderBottom: `1px solid ${C.accent}44`,
            }}>The Shoulder Season</a>, a free data source for the business of tourism. A
            seasonal conditions index, a 27-indicator dashboard, a monthly briefing,
            county-level market data, and nine owner calculators. All free, all public. I
            built it because the numbers an operator needs to read their own season
            shouldn't sit behind somebody's subscription.
          </p>
          <p style={{ fontSize: 16, color: C.gray, lineHeight: 1.8, marginBottom: 20 }}>
            Outside the work I'm a father of three little girls, I live in Central
            Wisconsin, and I run ultramarathons for fun. A hundred miles teaches you about
            the same thing a bad season does. It's long, it hurts in the middle, and
            finishing belongs to whoever planned for that part.
          </p>
          <p style={{ fontSize: 16, color: C.gray, lineHeight: 1.8, marginBottom: 0 }}>
            And the reason underneath all of it: most people get into hospitality because
            they love hosting guests. Nobody signs up for the reconciliations, the reports,
            and the hours that vanish into spreadsheets. My job is to take that part back
            off your desk so you can get back to the part you actually wanted.
          </p>
        </div>
      </Section>

      {/* Principles */}
      <Section style={{ borderTop: `1px solid ${C.border}` }}>
        <h2 style={{
          fontFamily: "'Inter', sans-serif", fontSize: "clamp(24px, 3.5vw, 36px)",
          fontWeight: 700, lineHeight: 1.15, marginBottom: 48, letterSpacing: "-0.02em",
        }}>
          How we operate
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          {[
            { title: "No surprises", desc: "We build the visibility that eliminates financial surprises. If a cash flow problem is coming in 90 days, you'll know in 30." },
            { title: "Transition, don't disrupt", desc: "We run parallel with your existing processes before taking over. Your operations keep running while we upgrade the financial infrastructure underneath." },
            { title: "Plain language", desc: "We translate financial complexity into operator decisions. No jargon, no 40-page reports nobody reads. Clear signals, clear actions." },
            { title: "Month-to-month", desc: "We earn your business every month. No long-term contracts, no lock-in. If we're not delivering value, you should be able to walk." },
            { title: "Strategic, not just compliant", desc: "Any firm can keep you compliant. We position your finances to give you leverage: with lenders, with partners, with your own decision-making." },
            { title: "Built for operators", desc: "We're not here to serve tech startups or lifestyle businesses. We serve people who move dirt, pour concrete, haul freight, and pump oil." },
          ].map(({ title, desc }) => (
            <div key={title} style={{
              background: C.bgCard, border: `1px solid ${C.border}`,
              padding: "28px 24px", borderRadius: 3,
            }}>
              <h3 style={{
                fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 700,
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
        }}>Let's see if we're the right fit.</h2>
        <p style={{ fontSize: 16, color: C.gray, marginBottom: 32, maxWidth: 440, margin: "0 auto 32px" }}>
          Straight talk. No obligations. 30 minutes.
        </p>
        <Link to="/contact" style={{
          background: C.accent, color: "#fff", textDecoration: "none",
          padding: "16px 40px", fontFamily: "'Inter', sans-serif",
          fontSize: 13, fontWeight: 700, letterSpacing: "0.1em",
          textTransform: "uppercase", borderRadius: 3, display: "inline-block",
        }}>Talk to Robert →</Link>
      </Section>
    </PageWrapper>
  );
}
