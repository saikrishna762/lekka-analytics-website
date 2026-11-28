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
  highlights: string[];
  impactMetric: string;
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
      "Comprehensive analytics solution built on 100K+ e-commerce transactions using Python, MySQL, and Power BI, featuring automated ETL workflows, KPI tracking, and regional Row-Level Security.",
    highlights: [
      "Built automated Python ETL workflows to clean, transform, and load e-commerce transaction data into MySQL database schemas.",
      "Created analytical SQL views and interactive Power BI dashboards tracking sales velocity, revenue trends, and delivery performance.",
      "Implemented city-based Row-Level Security (RLS) ensuring regional store managers securely access localized performance metrics.",
    ],
    impactMetric: "100K+ Transactions Modeled • Automated ETL + RLS",
    stack: ["Python", "MySQL", "Power BI", "SQL Views", "ETL", "Row-Level Security"],
    githubUrl: "https://github.com/sai-krishna-akkala/Ecommerce-data-analysis",
  },
  {
    id: "hr-workforce-attrition-dashboard",
    badge: "Power BI",
    categories: ["Power BI & Tableau"],
    title: "HR Workforce Analytics & Employee Attrition Dashboard",
    description:
      "Interactive Power BI dashboard developed to analyze employee attrition patterns, workforce demographics, and department-level trends to empower data-driven HR leadership decisions.",
    highlights: [
      "Engineered end-to-end data preparation in Power Query, star schema data modeling, and custom DAX measures for turnover and retention KPIs.",
      "Designed interactive analytical visualizations including dynamic KPI scorecards, departmental attrition breakdowns, and regional workforce distribution.",
      "Implemented Row-Level Security (RLS) to enforce role-based data access across regional heads and department leadership.",
    ],
    impactMetric: "Star Schema + DAX • Role-Based Security (RLS)",
    stack: ["Power BI", "Power Query", "DAX", "Data Modeling", "Row-Level Security (RLS)", "HR Analytics"],
    githubUrl: "https://github.com/sai-krishna-akkala/PowerBI-Dashboard",
  },
  {
    id: "enterprise-data-warehouse-platform",
    badge: "ETL & Data Warehouse",
    categories: ["ETL & Warehousing"],
    title: "Enterprise Data Warehouse & Analytics Platform",
    description:
      "End-to-end data warehousing solution ingesting CRM and ERP datasets with Star Schema modeling, data validation checks, and self-service BI dashboards delivering 3× faster reporting queries.",
    highlights: [
      "Designed Python/SQL ETL pipeline ingesting disparate CRM and ERP datasets with automated transformation logic and data quality validation.",
      "Modeled Star Schema with optimized fact and dimension tables for sales trends, customer segmentation, and operations reporting.",
      "Integrated with Power BI and Tableau for self-service analytics dashboards, reducing time-to-insight for business stakeholders.",
    ],
    impactMetric: "3× Faster Reporting Queries • CRM + ERP Unified",
    stack: ["Python", "SQL", "ETL Pipelines", "Star Schema", "Power BI", "Tableau"],
  },
  {
    id: "dynamic-sales-profit-tableau",
    badge: "Tableau",
    categories: ["Power BI & Tableau"],
    title: "Dynamic Sales, Profit & Orders Analysis Dashboard",
    description:
      "Interactive Tableau analytics dashboard featuring dynamic KPI cards, regional performance, and profitability analysis using parameters, calculated fields, and advanced table calculations.",
    highlights: [
      "Developed dynamic KPIs, parameter-driven forecasting, and calculated fields to identify top-performing products and sales trends.",
      "Leveraged Level of Detail (LOD) expressions, table calculations, and dashboard actions for granular self-service exploration.",
      "Enabled self-service exploration of sales, profit margins, and order fulfillment metrics through clear data storytelling.",
    ],
    impactMetric: "Parameter Forecasting • LOD Profitability Views",
    stack: ["Tableau", "SQL", "LOD Expressions", "Data Visualization", "Calculated Fields", "Sales Analytics"],
  },
  {
    id: "automated-eda-platform",
    badge: "EDA & Python",
    categories: ["Data Analytics & SQL"],
    title: "Automated EDA & Intelligent Data Analysis Platform",
    description:
      "Interactive web application for automated Exploratory Data Analysis (EDA), statistical profiling, and outlier detection on datasets up to 500K rows—reducing analyst prep time by ~50%.",
    highlights: [
      "Built a Streamlit web application for CSV and SQL Server data ingestion, automated data cleaning, and statistical profiling.",
      "Implemented automated missing-value handling, outlier detection, and dynamic Matplotlib/Seaborn charts with interactive filtering.",
      "Enabled non-technical business stakeholders to independently perform exploratory analysis without writing code.",
    ],
    impactMetric: "Up to 500K Rows • ~50% Prep Time Reduction",
    stack: ["Python", "Streamlit", "Pandas", "SQL Server", "Statistical Profiling", "EDA"],
  },
  {
    id: "pr-review-autopilot",
    badge: "Automation",
    categories: ["Automation", "Data Analytics & SQL"],
    title: "PR Review Autopilot & Quality Automation",
    description:
      "Automated code quality and analysis pipeline that triggers on pull request events to analyze code diffs, evaluate security patterns, and track performance metrics directly in GitHub.",
    highlights: [
      "Automated webhook and event triggers for rapid code review workflows and vulnerability detection.",
      "Engineered structured feedback generation and automated metric tracking directly integrated into GitHub.",
      "Demonstrates production Python automation, API integrations, and engineering quality governance.",
    ],
    impactMetric: "Automated Webhook Pipeline • GitHub Metrics",
    stack: ["Python", "GitHub API", "Automation", "Code Quality", "Git"],
    githubUrl: "https://github.com/sai-krishna-akkala/PR-Review-Autopilot",
  },
];

export const VERIFIED_CREDENTIALS: CredentialItem[] = [
  {
    title: "B.Tech — Data Science (Silver Medal)",
    issuer: "Santhiram Engineering College (JNTUA)",
    detail: "CGPA 8.49 / 10 • Honored with Silver Medal for academic excellence",
  },
  {
    title: "Data Analyst Certification",
    issuer: "ExcelR, Bangalore",
    detail: "Verified hands-on training in SQL, Power BI, Tableau, Python & Excel",
  },
  {
    title: "Data Analysis with Python",
    issuer: "IBM",
    detail: "Applied data wrangling, statistical modeling & exploratory analytics",
  },
  {
    title: "Claude Code for Data Analyst",
    issuer: "LinkedIn Learning",
    detail: "Modern AI-assisted analytical workflows and automation tooling",
  },
];
