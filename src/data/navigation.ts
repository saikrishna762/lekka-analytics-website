export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const SITE_CONFIG = {
  name: "Lekka Analytics",
  tagline: "Turning Data Into Decisions.",
  deckTagline: "Less manual reporting. Clearer business decisions.",
  founder: "Sai Krishna",
  studioPositioning:
    "An independent data analytics company — you work directly with the analyst building your reports, dashboards, and AI workflows.",
  description:
    "Lekka Analytics delivers Data Analytics, Report Automation, Business Intelligence, Cloud Data Engineering, and Generative AI solutions helping startups, SMBs, e-commerce, retail, and growing companies turn raw spreadsheets and operational data into clear decisions.",
  email: "info@lekkaanalytics.com",
  phone: "+91 96762 95867",
  location: "Remote-First • Global Delivery",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://lekkaanalytics.com",
  social: {
    github: "https://github.com/lekka-analytics",
    linkedin: "https://www.linkedin.com/in/venkata-krishna03",
  },
} as const;

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_NAV = {
  company: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Projects & Blueprints", href: "/projects" },
    { label: "Contact Us", href: "/contact" },
  ],
  capabilities: [
    { label: "Customer Behaviour Analytics", href: "/services#customer-behaviour-analytics" },
    { label: "Funnel & Conversion Optimization", href: "/services#funnel-analysis-cro" },
    { label: "Business Intelligence & Reporting", href: "/services#business-intelligence" },
    { label: "SQL, Python & Snowflake", href: "/services#sql-python-snowflake" },
  ],
  aiAndCloud: [
    { label: "Generative AI & RAG Solutions", href: "/services#generative-ai-rag" },
    { label: "AI Agents & Workflow Automation", href: "/services#ai-agents-automation" },
    { label: "Data Engineering & Cloud", href: "/services#data-engineering-cloud" },
    { label: "Excel-to-Insights Solutions", href: "/solutions" },
  ],
};
