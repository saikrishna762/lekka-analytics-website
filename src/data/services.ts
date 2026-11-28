export type ServiceCategory = "Analytics & BI" | "Data Engineering" | "AI & Automation";

export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  category: ServiceCategory;
  summary: string;
  businessProblem: string;
  deliverables: string[];
  stack: string[];
  idealFor: string[];
  iconName:
    | "Users"
    | "Filter"
    | "BarChart3"
    | "Database"
    | "Sparkles"
    | "Bot"
    | "Cloud";
}

export const SERVICES: ServiceItem[] = [
  {
    id: "customer-behaviour-analytics",
    title: "Customer Behaviour Analytics",
    shortTitle: "Behaviour Analytics",
    category: "Analytics & BI",
    summary:
      "Understand how users discover, engage, retain, and churn across your web, mobile, and commerce touchpoints using clean event instrumentation and cohort modeling.",
    businessProblem:
      "Teams collect raw clicks without knowing which product features, onboarding steps, or acquisition channels drive long-term retention.",
    deliverables: [
      "Event taxonomy & tracking plan across web and product flows",
      "RFM (Recency, Frequency, Monetary) & behavioural segmentation",
      "Cohort retention curves and churn early-warning indicators",
      "Customer lifetime value (LTV) & repeat-purchase diagnostics",
    ],
    stack: ["SQL", "Python", "Snowflake", "GA4 / Segment", "dbt"],
    idealFor: ["E-Commerce Brands", "SaaS Startups", "Subscription Businesses"],
    iconName: "Users",
  },
  {
    id: "funnel-analysis-cro",
    title: "Funnel Analysis and Conversion Optimization",
    shortTitle: "Funnel & CRO",
    category: "Analytics & BI",
    summary:
      "Pinpoint exact drop-off friction across landing pages, sign-up flows, and checkout journeys, turning leaky acquisition spend into measurable conversion lift.",
    businessProblem:
      "Rising ad costs and high cart or sign-up abandonment erode growth when teams guess what to fix instead of measuring step-by-step drop-offs.",
    deliverables: [
      "Multi-step acquisition, onboarding, and checkout funnel tracking",
      "Channel-level attribution and landing-page drop-off audits",
      "A/B experiment design, statistical power sizing & readout",
      "Prioritized CRO roadmap tied to revenue impact",
    ],
    stack: ["SQL", "Python", "PostHog / Mixpanel", "BigQuery", "Statistics"],
    idealFor: ["E-Commerce Stores", "Growth Teams", "Lead-Gen Funnels"],
    iconName: "Filter",
  },
  {
    id: "business-intelligence",
    title: "Business Intelligence and Reporting",
    shortTitle: "BI & Reporting",
    category: "Analytics & BI",
    summary:
      "Replace fragmented spreadsheets and manual Monday-morning reporting with single-source-of-truth executive dashboards and automated KPI alerts.",
    businessProblem:
      "Finance, marketing, and operations often report conflicting numbers because metrics live in disconnected CSV exports.",
    deliverables: [
      "Executive KPI semantic layer & unified metric definitions",
      "Interactive self-serve dashboards for leadership and ops teams",
      "Automated weekly/daily anomaly and threshold alerting",
      "Margin, unit economics, and cashflow visibility views",
    ],
    stack: ["Power BI", "Looker Studio", "Tableau", "Metabase", "SQL"],
    idealFor: ["Founders & CFOs", "Small Businesses", "Growing Companies"],
    iconName: "BarChart3",
  },
  {
    id: "sql-python-snowflake",
    title: "Data Analytics using SQL, Python and Snowflake",
    shortTitle: "SQL, Python & Snowflake",
    category: "Data Engineering",
    summary:
      "Deep analytical modeling, statistical forecasting, and scalable cloud warehouse transformations built on production SQL, Python, and Snowflake best practices.",
    businessProblem:
      "As data volume grows, ad-hoc scripts break and spreadsheet models stall—slowing down critical pricing, inventory, and growth decisions.",
    deliverables: [
      "Modular Snowflake SQL & dbt transformation models",
      "Python notebooks & production jobs for forecasting and clustering",
      "Query performance tuning and warehouse cost optimization",
      "Reproducible data quality tests and metric documentation",
    ],
    stack: ["Snowflake", "SQL", "Python", "pandas", "dbt Core"],
    idealFor: ["Data-Intensive Startups", "Scale-ups", "Finance & Ops Teams"],
    iconName: "Database",
  },
  {
    id: "generative-ai-rag",
    title: "Generative AI and RAG Solutions",
    shortTitle: "GenAI & RAG",
    category: "AI & Automation",
    summary:
      "Deploy secure Retrieval-Augmented Generation (RAG) assistants grounded in your company documentation, catalogs, and knowledge bases—with citations and guardrails.",
    businessProblem:
      "Generic chatbots hallucinate and cannot answer questions rooted in your private SOPs, product catalogs, or customer support history.",
    deliverables: [
      "Document ingestion, chunking & vector indexing pipelines",
      "Grounded RAG Q&A assistants with source citations",
      "Prompt engineering, evaluation harnesses & hallucination guardrails",
      "Secure serverless API deployment with zero client-side key exposure",
    ],
    stack: ["Gemini API", "Vector Search", "Python", "TypeScript", "Cloudflare Workers"],
    idealFor: ["Support Teams", "E-Commerce Catalogs", "Internal Knowledge Ops"],
    iconName: "Sparkles",
  },
  {
    id: "ai-agents-automation",
    title: "AI Agents and Workflow Automation",
    shortTitle: "AI Agents & Automation",
    category: "AI & Automation",
    summary:
      "Automate repetitive operational workflows—lead qualification, ticket triage, report summarization, and CRM enrichment—using reliable AI agents.",
    businessProblem:
      "Skilled team members lose hours every week copying data between inboxes, CRMs, spreadsheets, and internal tools.",
    deliverables: [
      "Human-in-the-loop AI agents for triage, routing & drafting",
      "Scheduled KPI digest and executive summary pipelines",
      "CRM, helpdesk, and database webhook integrations",
      "Observability logs, retry logic & fallback controls",
    ],
    stack: ["Gemini API", "Cloudflare Workers", "Supabase", "Python", "Webhooks"],
    idealFor: ["Lean Operations Teams", "B2B Services", "Growing Agencies"],
    iconName: "Bot",
  },
  {
    id: "data-engineering-cloud",
    title: "Data Engineering and Cloud Solutions",
    shortTitle: "Data Engineering & Cloud",
    category: "Data Engineering",
    summary:
      "Design resilient cloud data pipelines, modern ELT ingestion, and warehouse architectures that scale cleanly without runaway infrastructure bills.",
    businessProblem:
      "Siloed SaaS tools (Shopify, Stripe, HubSpot, Postgres) make cross-functional reporting brittle and manually intensive.",
    deliverables: [
      "Automated ELT connectors from SaaS, ERP & transactional DBs",
      "Medallion (Bronze / Silver / Gold) cloud warehouse architecture",
      "CI/CD, schema validation & pipeline failure monitoring",
      "Cost-efficient serverless and cloud warehouse governance",
    ],
    stack: ["Snowflake", "Supabase / Postgres", "Cloudflare", "Python", "GitHub Actions"],
    idealFor: ["Multi-Channel E-Commerce", "Startups Scaling Ops", "Mid-Market Teams"],
    iconName: "Cloud",
  },
];
