export interface SolutionSegment {
  id: string;
  segment: string;
  headline: string;
  description: string;
  challenges: string[];
  recommendedArchitecture: {
    layer: string;
    detail: string;
  }[];
  matchedServices: string[];
  starterDeliverable: string;
}

export const PROBLEM_SOLUTION_PAIRS = [
  {
    problem: "Hours spent preparing Excel reports",
    solution: "Automated, repeatable reporting workflows",
  },
  {
    problem: "Multiple spreadsheets maintained by hand",
    solution: "Consolidated data and one reporting process",
  },
  {
    problem: "Business data scattered across sources",
    solution: "Data cleaned and combined into one view",
  },
  {
    problem: "Unsure which products or customers perform best",
    solution: "Product and customer performance analysis",
  },
  {
    problem: "Little visibility into sales and performance",
    solution: "Dashboards and KPI tracking",
  },
  {
    problem: "Cannot see where customers drop off",
    solution: "Funnel analysis to pinpoint conversion gaps",
  },
  {
    problem: "Decisions made without reliable data",
    solution: "Trusted reports and clear, actionable insights",
  },
] as const;

export const REPORT_AUTOMATION_COMPARISON = {
  before: [
    "Manual Excel reporting takes hours each cycle",
    "Data copied by hand from many files",
    "Formulas and formatting rebuilt every time",
    "Risk of inconsistent numbers and errors",
  ],
  after: [
    "Reports produced by an automated workflow",
    "Source data consolidated in one process",
    "Same calculations and format every cycle",
    "Less manual effort and fewer manual errors",
  ],
  note: "Scheduled reporting where technically feasible. Results depend on your data, tools and processes.",
} as const;

export const SOLUTION_SEGMENTS: SolutionSegment[] = [
  {
    id: "small-businesses",
    segment: "Small & Medium Businesses",
    headline: "Clear reports and automated Excel workflows without hiring an in-house analyst",
    description:
      "Replace error-prone manual spreadsheets with consolidated reporting, clean customer records, and plain-language business insights.",
    challenges: [
      "Hours spent preparing recurring weekly and monthly Excel reports by hand",
      "Multiple spreadsheets maintained manually with inconsistent numbers",
      "No single view of top-performing products, margins, or repeat buyers",
    ],
    recommendedArchitecture: [
      {
        layer: "Data Consolidation",
        detail: "Automated ingestion merging Excel workbooks, CSVs, CRM & billing exports",
      },
      {
        layer: "Reporting Layer",
        detail: "Automated Weekly/Monthly KPI summary & management dashboards",
      },
      {
        layer: "AI Leverage",
        detail: "Plain-language executive summaries & enquiry routing automation",
      },
    ],
    matchedServices: [
      "Business Intelligence and Reporting",
      "AI Agents and Workflow Automation",
      "Data Engineering and Cloud Solutions",
    ],
    starterDeliverable: "Automated Weekly Sales & KPI Summary Workflow",
  },
  {
    id: "ecommerce",
    segment: "E-Commerce & Retail",
    headline: "Understand orders, conversion funnels, and your most valuable customers",
    description:
      "Connect storefront, product views, checkout steps, and repeat-order history to see which products, stores, and customer segments drive growth.",
    challenges: [
      "Unsure where potential shoppers drop off between product view, cart, and checkout",
      "Cannot easily identify high-value repeat customers vs. one-time buyers",
      "Retail and online store exports tracked in separate manual sheets",
    ],
    recommendedArchitecture: [
      {
        layer: "Commerce Ingestion",
        detail: "Storefront orders, POS exports, product & customer feeds unified in SQL",
      },
      {
        layer: "Growth Analytics",
        detail: "Funnel diagnostics, SKU performance & repeat-purchase segmentation",
      },
      {
        layer: "Customer AI",
        detail: "RAG-powered catalog & support assistant grounded in store policies",
      },
    ],
    matchedServices: [
      "Funnel Analysis and Conversion Optimization",
      "Customer Behaviour Analytics",
      "Generative AI and RAG Solutions",
    ],
    starterDeliverable: "Storefront Funnel Diagnostic & Repeat-Buyer Analysis",
  },
  {
    id: "startups",
    segment: "Startups",
    headline: "Reporting and product analytics that grow cleanly with your business",
    description:
      "Early-stage teams get reliable activation, retention, and revenue reporting from day one—without building a full internal analytics department.",
    challenges: [
      "Product events and billing metrics scattered across tools with no unified funnel",
      "Founder and investor updates assembled manually in spreadsheets every month",
      "Unclear activation milestones and early-stage churn drivers",
    ],
    recommendedArchitecture: [
      {
        layer: "Tracking & Storage",
        detail: "Clean event schema + Supabase Postgres or starter Snowflake warehouse",
      },
      {
        layer: "Analytics & BI",
        detail: "SQL & Python models powering activation, retention & revenue dashboards",
      },
      {
        layer: "AI Automation",
        detail: "Automated lead qualification & grounded internal documentation assistant",
      },
    ],
    matchedServices: [
      "Customer Behaviour Analytics",
      "Funnel Analysis and Conversion Optimization",
      "Data Analytics using SQL, Python and Snowflake",
    ],
    starterDeliverable: "Product Telemetry & Executive KPI Foundation",
  },
  {
    id: "operations",
    segment: "Manufacturing, Logistics & Growing Ops",
    headline: "Make sense of production, deliveries, demand forecasting, and operational KPIs",
    description:
      "For growing companies across manufacturing, logistics, and multi-team sales operations that need reliable forecasting and governed pipelines.",
    challenges: [
      "Production, delivery logs, and inventory spreadsheets reconciled manually",
      "Difficulty estimating future sales and demand ahead of seasonal shifts",
      "Sales and marketing teams lacking clear pipeline and campaign conversion visibility",
    ],
    recommendedArchitecture: [
      {
        layer: "Cloud Platform",
        detail: "Automated ELT & Snowflake SQL/Python pipelines across operational systems",
      },
      {
        layer: "Forecasting & BI",
        detail: "Historical demand forecasting, delivery SLA tracking & operational KPIs",
      },
      {
        layer: "Enterprise AI",
        detail: "Grounded RAG knowledge assistants & automated operational reporting",
      },
    ],
    matchedServices: [
      "Data Analytics using SQL, Python and Snowflake",
      "Data Engineering and Cloud Solutions",
      "Generative AI and RAG Solutions",
    ],
    starterDeliverable: "Operations KPI Consolidation & Demand Forecasting Model",
  },
];
