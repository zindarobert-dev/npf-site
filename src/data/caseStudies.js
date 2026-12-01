// Case studies.
//
// Optional fields beyond the original shape:
//   sections        [{ heading, paragraphs: [] }]  extra beats rendered after The Approach
//   resultsHeading  overrides the "The Results" heading
//   externalLink    { label, href }  rendered under the article body
//
// TODO [ROBERT] REAL OUTCOMES. The three AI studies below describe capability
// only. No metrics, dollar figures or results are claimed anywhere in them,
// because I had none to work from. Each one is marked with its own TODO where
// the outcome belongs. Fill those in before this gets in front of a prospect:
// a case study that never says what changed is the weakest kind.
//
// TODO [ROBERT] CONFIRM ENGAGEMENT LABELS. I described the work in the
// "Engagement" meta row rather than naming a service tier, since you did not
// say which tier these clients were on. Correct them if they were on one.

export const caseStudies = [
  {
    slug: "multi-location-forecasting",
    // TODO [ROBERT] OUTCOME: what changed once each location could be read on
    // its own? Anything concrete beats the capability language below.
    title: "A Multi-Location Forecasting App for a Watersports Operator",
    atGlance: "Every location run like its own business",
    industry: "Travel & Hospitality",
    engagement: "Forecasting, custom software, and due diligence support",
    type: "AI-built tools & cash flow forecasting",
    summary: "Built a custom forecasting app with client logins that joins the bookkeeper's QuickBooks reports to future-bookings data from the reservation system, broken out by location.",
    challenge: "A watersports rental operator was running several locations off one consolidated set of books. The bookkeeping was being done and the reservation system knew what was on the calendar, but the two never met. Consolidated financials told the owner how the company was doing without telling them how any single location was doing, and the bookings already sitting in the reservation system, which is the clearest read on the next few months of cash in a seasonal business, were not reaching the forecast at all. Decisions about staffing, fleet, and which site deserved the next dollar were being made on a blended average.",
    approach: [
      "I built a custom forecasting web application with client logins, so the owner and the team each reach the same numbers from anywhere. It pulls the bookkeeper's QuickBooks reports together with future-bookings reports out of the reservation system and resolves both down to the location level.",
      "That split is the point. Each location gets its own revenue, its own costs, and its own forward view off bookings already on the books, so it can be run almost like its own business and compared honestly against the others. Nothing was taken away from the bookkeeper, who kept doing the books exactly as before. The app sits on top of that work rather than replacing it.",
      "Alongside the forecasting work I supported the operator through acquisition due diligence, including a quality-of-earnings analysis on the opportunity under review.",
    ],
    sections: [
      {
        heading: "How AI was used",
        paragraphs: [
          "AI is how a one-person firm ships software like this on an operator's timeline instead of a software company's. I use it as a development partner: I define the finance logic, how bookings convert, how costs get assigned, how a location's number is actually built, and it does the mechanical work of turning that into a running application that I then review and correct.",
          "The accounting judgment never gets delegated. What AI removes is the reason a small finance practice would normally say a custom app is out of scope and hand over a spreadsheet instead.",
        ],
      },
    ],
    resultsHeading: "What it changes for the owner",
    results: "The owner can open one app and see each location on its own terms: what it earned, what it cost, and what is already booked against the months ahead. Comparisons between sites become real instead of inferred from a blended total, and the bookings sitting in the reservation system finally reach the cash forecast while there is still time to act on them.",
  },
  {
    slug: "trip-economics-tracker",
    // TODO [ROBERT] OUTCOME: did they make the operations hire, and what did
    // the tracker show that settled it? That is the story if you can tell it.
    title: "A Trip Economics Tracker for a Group Travel Operator",
    atGlance: "Per-trip economics, tied to the cash forecast",
    industry: "Travel & Hospitality",
    engagement: "Part Time CFO",
    type: "AI-built tools & cash flow forecasting",
    summary: "Built a trip tracker fed by the booking platform and tied to a cash forecast and the P&L, showing booked versus expected guests and targets versus actuals for every trip.",
    challenge: "A group travel operator wanted a finance partner who would actually learn the business, not just close the month. The question in front of them was whether they could afford an operations hire. That is a cash question and a unit-economics question at the same time, and neither could be answered from the financials as they stood. The books told them how the company did last month. They could not tell them how an individual trip performed against what it was supposed to do, or what the next several months of cash looked like once deposits, supplier payments, and departure dates were lined up against each other.",
    approach: [
      "I built a trip tracker fed by reports from their booking platform, with the cost of each trip maintained inside it. Every trip carries its booked guests against its expected guests and its targets against its actuals, so a trip that is quietly underfilling is visible while there is still time to do something about it.",
      "The tracker is tied to a cash forecast and to the P&L in QuickBooks, which means trip-level decisions and company-level cash stop being separate conversations. Their existing bookkeeper and their existing systems stayed exactly where they were. I built around what was already working rather than asking them to replace it.",
    ],
    sections: [
      {
        heading: "How AI was used",
        paragraphs: [
          "I used AI to build the tracker and the pipeline that feeds it, which is what made a custom tool the sensible answer here instead of another spreadsheet. The booking platform's reports have their own shape and their own quirks; getting them into a form that ties cleanly to trip costs and then to the books is the kind of work that used to put a build like this out of reach for a practice this size.",
          "I set the rules for how a trip's economics are calculated and how they reconcile to the P&L. AI did the assembly under review.",
        ],
      },
    ],
    resultsHeading: "What it changes for the owner",
    results: "The owner can see each trip's economics against plan rather than waiting for the month to close, and can read a hiring decision against a cash forecast that already reflects what is booked. Trip performance and company cash sit in the same view, which is what makes a question like whether to add a role answerable with numbers instead of nerve.",
  },
  {
    slug: "shoulder-season-data-engine",
    // TODO [ROBERT] OUTCOME: usage, subscribers, inbound leads, press, or
    // anything else real once you have it. Until then this stands on what
    // exists, which is verifiable by clicking the link.
    title: "The Shoulder Season: A Public Data Engine, Built With AI",
    atGlance: "A public data platform, built and run by one person",
    industry: "Tourism data",
    engagement: "Three Seeds build",
    type: "Public data platform & AI-built tools",
    summary: "Used AI to build and run a free public data source for the tourism industry: a conditions index, a 27-indicator dashboard, a monthly briefing, a county market finder, and nine owner calculators.",
    challenge: "Tourism operators make capital and staffing decisions against a season they cannot see coming. The public data exists, scattered across federal and state sources, but it arrives in forms nobody running a campground or a charter has time to assemble. The industry data that is packaged for owners tends to sit behind a subscription or inside a consultant's deck. I wanted the opposite: the numbers an operator needs to judge their own market, free, public, and updated without anyone having to ask.",
    approach: [
      "The Shoulder Season publishes a Seasonal Business Conditions Index, a dashboard built from 27 public indicators, a monthly briefing, and a county market finder that screens every county in the country. Alongside the data sit nine free calculators built for the decisions owners actually face: seasonal cash forecast, off-season runway, line of credit, loan capacity, break-even, P&L benchmark, lender finder, seasonal staffing, and shoulder-season pricing.",
      "It runs as an engine rather than a report. Sources are pulled, cleaned, and published on a schedule, which is the only way a site like this stays current when one person is behind it.",
    ],
    sections: [
      {
        heading: "How AI was used",
        paragraphs: [
          "This is the clearest proof I have of what AI changes for a practice this size. A public data platform with an index methodology, a 27-indicator dashboard, county-level screening across the whole country, and nine calculators is not a one-person project under the old rules. It is now.",
          "I designed the methodology, chose the sources, and decided what every number means. AI built the ingestion, the calculations, and the site around those decisions at a speed that makes the whole thing viable to maintain. The same approach is what I bring to a client build: the judgment is the work, and the construction no longer takes a team.",
        ],
      },
    ],
    resultsHeading: "What it changes for owners",
    results: "Any tourism operator can read their own county, check national conditions against their own season, and run a cash or pricing question through a calculator built for how their business actually earns, without paying anyone or talking to anyone. For Three Seeds it is the working demonstration of what the firm builds, open to anyone who wants to click through it.",
    externalLink: { label: "Visit The Shoulder Season", href: "https://theshoulderseason.co" },
    ownBuild: true,
  },
  {
    slug: "finance-command-system",
    title: "A Finance Command System for a Subscription Platform",
    atGlance: "Automated every finance function outside of bookkeeping",
    industry: "Wellness / online services platform",
    engagement: "Part Time CFO",
    type: "Finance transformation & custom software",
    summary: "Consolidated historical financials and built a custom finance-ops app that automates revenue recognition, contractor payouts, and forecasting for a subscription model.",
    challenge: "A growth-stage company running a fully remote team was managing its finances across QuickBooks Online and a separate platform-management system. The setup created constant friction. Recognizing revenue required manual journal entries every period, and the same underlying data was needed to calculate what the company owed the contractors delivering services on its platform. The business also had no forecasting capability built for the way it actually made money, a subscription model with several distinct plan types that new customers signed up for. Leadership was making scaling decisions without a clear, forward-looking financial picture.",
    approach: [
      "Serving as Part Time CFO, I went beyond advising and built the tooling the business needed. I consolidated the company's historical financials and designed a custom financial-operations app on a modern stack (Vercel, Supabase, GitHub) that automates every finance function outside of bookkeeping.",
      "Inside the app, I built a forecasting engine comparable to Jirav but tailored to the company's reality, designed to capture the unique subscription types and plan combinations new businesses encounter on the platform. I automated the journal entries required for revenue recognition and the calculations that determine contractor payouts, replacing slow, error-prone manual work with reliable processes. I also built a client meeting hub that logs every meeting, drafts follow-ups, suggests the next agenda, and turns needs into automated to-dos.",
    ],
    sections: [
      {
        heading: "Rebuilding the dashboard with AI",
        paragraphs: [
          "The first version of the client's reporting lived in a no-code tool. It got them moving, but it could not be extended, the data model was fixed by the platform, and there was no way to give different people different access to different numbers. I rebuilt it as a custom React application with secure logins, so leadership, finance, and the contractor side each see what belongs to them and nothing else.",
          "AI was my development partner through that rebuild. It is how a one-person firm ships production software on a client timeline: I describe the finance logic, review and correct what comes back, and keep ownership of every decision about how the numbers are treated. The accounting judgment stays mine. The typing does not.",
        ],
      },
    ],
    results: "Leadership gained a single source of truth for historical performance plus forward-looking forecasts built specifically for their subscription model. Revenue recognition and contractor-payment calculations became automated and accurate, eliminating recurring manual journal-entry work. The remote team gained dependable, real-time financial visibility, replacing spreadsheets and guesswork with a durable, custom-fit system that runs itself and continues to support planning and scaling decisions.",
  },
  {
    slug: "asset-register",
    title: "A $10M+ Asset Register, Rebuilt as a Custom App",
    atGlance: "$10M+ tracked across 200+ assets",
    industry: "Oil & gas",
    engagement: "Controller / CFO support",
    type: "Custom software & financial reporting",
    summary: "Rebuilt a drifted fixed-asset register as a custom application: every asset's serial number, invoices, depreciation, and fair market value reconciled to the books on demand.",
    challenge: "An equipment-intensive oil & gas operator had accumulated a large, complex fixed-asset base over years of growth, a register exceeding $10M spread across more than 200 individual pieces of equipment. The records had drifted out of order. Asset detail was incomplete, classifications were inconsistent, and depreciation could no longer be trusted. Because fixed assets and depreciation flow directly into both financial statements and tax filings, the unreliable register undermined confidence in the company's reported numbers and made capital decisions harder than they needed to be.",
    approach: [
      "Rather than deliver a one-time spreadsheet cleanup, I built a custom application to track all 200+ pieces of equipment and keep them accurate going forward. For any asset, the client can drill into its serial number, original invoices, depreciation schedule, and fair market value, all reconciled directly to the books.",
      "Standing the app up meant validating every asset, correcting classifications, and rebuilding depreciation schedules so they were accurate and defensible, aligned to support both financial reporting and tax depreciation. The result turned a recurring source of uncertainty into a durable system the business owns.",
    ],
    results: "The client ended up with an accurate, audit-ready fixed-asset register and dependable depreciation, now backed by a tool that makes every asset's history transparent on demand. The reliability of their financial statements and tax positions improved measurably, and leadership could finally trust their reported asset base when making capital and planning decisions.",
  },
];

export function getCaseStudy(slug) {
  return caseStudies.find(cs => cs.slug === slug);
}
