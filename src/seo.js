import { FAQ, LAST_UPDATED_ISO } from "./data/seasonal.js";
import {
  FAQ as TAX_FAQ,
  INCLUDED as TAX_INCLUDED,
  LAST_UPDATED_ISO as TAX_UPDATED,
} from "./data/taxServices.js";

export const SITE = {
  name: "Three Seeds",
  url: "https://www.threeseeds.io",
  image: "https://www.threeseeds.io/og.png?v=3",
  imageAlt: "Three Seeds. Part Time CFO and cash flow forecasting for businesses where cash moves on its own schedule.",
};

const DEFAULT_TITLE = "Cash Flow Forecasting & Part Time CFO | Three Seeds";
const DEFAULT_DESC =
  "Cash flow, tax, and custom AI tools for businesses where money goes out long before it comes back in. From $1,100 a month, no contracts. Nationwide and remote.";

export const PAGES = {
  "/": {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESC,
  },
  "/services": {
    title: "Part Time CFO & Controller Services | Three Seeds",
    description:
      "Three tiers of financial support: bookkeeping, controller, and Part Time CFO. Plus a one-time Financial Discovery for owners not ready for a retainer.",
  },
  "/tax-services": {
    title: "Business Tax Services & Tax Planning | Three Seeds",
    description:
      "Business tax returns and year-round tax planning for owner-led companies. Entity structure, estimated payments, sales tax, and books that back the return.",
    jsonLd: taxJsonLd,
  },
  "/seasonal-businesses": {
    title: "Tax & CFO for Seasonal Businesses | Three Seeds",
    description:
      "Tax planning and cash flow forecasting for businesses that earn most of their revenue in a few months. Built for seasonal owners.",
    jsonLd: seasonalJsonLd,
  },
  "/case-studies": {
    title: "Case Studies | Three Seeds Part Time CFO",
    description:
      "How we rebuilt a drifted $10M fixed-asset register and automated revenue recognition for a subscription platform, plus the industries we serve.",
  },
  "/case-studies/multi-location-forecasting": {
    title: "Multi-Location Forecasting App | Three Seeds Case Study",
    description:
      "A watersports operator's locations were buried in one set of books. We built a forecasting app joining QuickBooks to future bookings, split by location.",
  },
  "/case-studies/trip-economics-tracker": {
    title: "Trip Economics Tracker for a Travel Operator | Three Seeds",
    description:
      "A group travel operator needed per-trip economics to judge a hire. We built a trip tracker fed by their booking platform and tied to cash and the P&L.",
  },
  "/case-studies/shoulder-season-data-engine": {
    title: "Building a Public Tourism Data Engine With AI | Three Seeds",
    description:
      "The Shoulder Season: a conditions index, a 27-indicator dashboard, a county market finder, and nine free calculators, built and run with AI by one person.",
  },
  "/case-studies/finance-command-system": {
    title: "Finance Command System for a Subscription Platform",
    description:
      "Consolidated historical financials and built a custom finance-ops app automating revenue recognition, contractor payouts, and subscription forecasting.",
  },
  "/case-studies/asset-register": {
    title: "Rebuilding a $10M+ Fixed-Asset Register | Three Seeds",
    description:
      "An oil and gas operator's asset register had drifted. We rebuilt it as a custom app: 200+ assets, depreciation, and fair market value reconciled to the books.",
  },
  "/about": {
    title: "About Three Seeds | Part Time CFO & Controller",
    description:
      "Why we are named what we are. Three Seeds is a veteran-owned advisory firm helping owner-led businesses see cash crunches coming and plan around them.",
  },
  "/contact": {
    title: "Contact | Three Seeds Part Time CFO & Controller",
    description:
      "Free 30-minute discovery call. No contracts, month to month. Tell us where your cash timing hurts and we will tell you what we would do about it.",
  },
  "/legal/eula": {
    title: "End User License Agreement | Three Seeds",
    description:
      "Terms governing use of the Three Seeds application and the connection between Three Seeds and your QuickBooks Online company.",
  },
  "/legal/privacy": {
    title: "Privacy Policy | Three Seeds",
    description:
      "What we collect, what we do with it, and how you shut it off. Covers the threeseeds.io website and our QuickBooks Online integration.",
  },
  "/404": {
    title: "Page Not Found | Three Seeds",
    description: "This page is not here. The link may be old, or the address may have a typo in it.",
    noindex: true,
  },
};


function taxJsonLd() {
  const url = `${SITE.url}/tax-services`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: "Business tax services for owner-led companies",
        description: PAGES["/tax-services"].description,
        inLanguage: "en-US",
        dateModified: TAX_UPDATED,
        isPartOf: { "@id": `${SITE.url}/#organization` },
        about: { "@id": `${url}#service` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
          { "@type": "ListItem", position: 2, name: "Tax Services", item: url },
        ],
      },
      {
        // Distinct from the site-wide AccountingService node: that one is the
        // practice, this one is the tax offering specifically.
        "@type": "Service",
        "@id": `${url}#service`,
        name: "Business tax services",
        serviceType: "Tax preparation and tax planning",
        url,
        provider: { "@id": `${SITE.url}/#organization` },
        areaServed: { "@type": "Country", name: "United States" },
        audience: {
          "@type": "BusinessAudience",
          name: "Owner-led businesses with uneven income",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Business tax services",
          itemListElement: TAX_INCLUDED.map(({ name, detail }) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name, description: detail },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: TAX_FAQ.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };
}

function seasonalJsonLd() {
  const url = `${SITE.url}/seasonal-businesses`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: "Tax and cash flow for seasonal businesses",
        description: PAGES["/seasonal-businesses"].description,
        inLanguage: "en-US",
        dateModified: LAST_UPDATED_ISO,
        isPartOf: { "@id": `${SITE.url}/#organization` },
        about: { "@id": `${SITE.url}/#service` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
          { "@type": "ListItem", position: 2, name: "Seasonal Businesses", item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: FAQ.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };
}

export function metaFor(path) {
  const clean = path !== "/" && path.endsWith("/") ? path.slice(0, -1) : path;
  return PAGES[clean] || PAGES["/404"];
}

export function canonicalFor(path) {
  return path === "/" ? `${SITE.url}/` : `${SITE.url}${path}`;
}

export const ROUTES = Object.keys(PAGES);
