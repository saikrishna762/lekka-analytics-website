export type ProjectCategory =
  | "Power BI & Tableau"
  | "Data Analytics & SQL"
  | "ETL & Warehousing"
  | "Automation";

export interface PortfolioProject {
  id: string;
  badge: string;
  categories: ProjectCategory[];
  title: string;
  description: string;
  impactMetric: string;
  image: string;
  stack: string[];
  githubUrl?: string;
}

export interface CredentialItem {
  title: string;
  issuer: string;
  detail: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "ecommerce-analytics-platform",
    badge: "E-Commerce BI",
    categories: ["Power BI & Tableau", "Data Analytics & SQL"],
    title: "E-Commerce Analytics Platform",
    description:
      "End-to-end analytics on 100K+ e-commerce transactions using Python ETL, MySQL views, Power BI KPIs, and city-based Row-Level Security.",
    impactMetric: "100K+ Transactions • ETL + RLS",
    image: "/images/project-ecommerce.jpg",
    stack: ["Python", "MySQL", "Power BI", "ETL"],
    githubUrl: "https://github.com/sai-krishna-akkala/Ecommerce-data-analysis",
  },
  {
    id: "hr-workforce-attrition-dashboard",
    badge: "Power BI",
    categories: ["Power BI & Tableau"],
    title: "HR Workforce & Attrition Dashboard",
    description:
      "Interactive Power BI executive dashboard using Power Query, Star Schema modeling, custom DAX measures, and role-based Row-Level Security.",
    impactMetric: "Star Schema + DAX • Role-Based RLS",
    image: "/images/project-bi-dashboard.jpg",
    stack: ["Power BI", "Power Query", "DAX", "RLS"],
    githubUrl: "https://github.com/sai-krishna-akkala/PowerBI-Dashboard",
  },
  {
    id: "enterprise-data-warehouse-platform",
    badge: "ETL & Warehouse",
    categories: ["ETL & Warehousing"],
    title: "Enterprise Data Warehouse Platform",
    description:
      "Unified CRM and ERP Python/SQL ETL pipelines feeding Star Schema fact and dimension tables for self-service Power BI and Tableau analytics.",
    impactMetric: "3× Faster Reporting Queries",
    image: "/images/project-warehouse.jpg",
    stack: ["Python", "SQL", "Star Schema", "Power BI"],
  },
  {
    id: "dynamic-sales-profit-tableau",
    badge: "Tableau",
    categories: ["Power BI & Tableau"],
    title: "Dynamic Sales & Profit Analytics",
    description:
      "Self-service Tableau executive dashboard with parameter-driven forecasting, Level of Detail (LOD) expressions, and margin analysis.",
    impactMetric: "Parameter Forecasting • LOD Views",
    image: "/images/project-ai-rag.jpg",
    stack: ["Tableau", "SQL", "LOD Expressions", "BI"],
  },
  {
    id: "automated-eda-platform",
    badge: "Python & EDA",
    categories: ["Data Analytics & SQL"],
    title: "Automated EDA Analytics Platform",
    description:
      "Interactive Streamlit web app for CSV and SQL Server statistical profiling, outlier detection, and automated visual exploration up to 500K rows.",
    impactMetric: "Up to 500K Rows • ~50% Prep Saved",
    image: "/images/project-eda.jpg",
    stack: ["Python", "Streamlit", "Pandas", "SQL Server"],
  },
  {
    id: "pr-review-autopilot",
    badge: "AI & Automation",
    categories: ["Automation", "Data Analytics & SQL"],
    title: "PR Review Autopilot Automation",
    description:
      "Event-driven Python automation pipeline triggered on GitHub pull requests to analyze code diffs, security patterns, and quality metrics.",
    impactMetric: "Automated Webhook Pipeline",
    image: "/images/project-automation.jpg",
    stack: ["Python", "GitHub API", "Automation"],
    githubUrl: "https://github.com/sai-krishna-akkala/PR-Review-Autopilot",
  },
];

export const VERIFIED_CREDENTIALS: CredentialItem[] = [
  {
    title: "B.Tech — Data Science (Silver Medal)",
    issuer: "Santhiram Engineering College (JNTUA)",
    detail: "CGPA 8.49 / 10 • Silver Medal for academic excellence",
  },
  {
    title: "Data Analyst Certification",
    issuer: "ExcelR, Bangalore",
    detail: "Verified training in SQL, Power BI, Tableau, Python & Excel",
  },
  {
    title: "Data Analysis with Python",
    issuer: "IBM",
    detail: "Data wrangling, statistical modeling & exploratory analytics",
  },
  {
    title: "Claude Code for Data Analyst",
    issuer: "LinkedIn Learning",
    detail: "Modern AI-assisted analytical workflows and automation",
  },
];
