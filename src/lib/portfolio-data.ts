export type PortfolioProject = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  year: string;
  technologies: string[];
  repository: string;
  imagePath: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  summary: string;
  objectives: string[];
  methodology: string[];
  description: string[];
  findings: string[];
};

export const projects: PortfolioProject[] = [
  {
    slug: "visa-valuation",
    number: "01",
    title: "Visa Inc. — Financial Valuation Dashboard",
    shortTitle: "Visa Inc.",
    year: "2026",
    technologies: ["Power BI", "Excel", "Power Query"],
    repository: "https://github.com/adityadesini/Visa_DCF_Valuation_Dashboard_Aditya_Desini.pbix",
    imagePath: "/images/Visa%20Dashboard.png",
    imageAlt: "Visa Inc. financial valuation dashboard with enterprise value, equity value, intrinsic value per share, forecasts and valuation sensitivity analysis.",
    imageWidth: 1920,
    imageHeight: 1020,
    summary: "Financial and DCF analysis presented through an interactive valuation dashboard.",
    objectives: [
      "Calculate business value, equity value and intrinsic value per share through financial and Discounted Cash Flow (DCF) analysis.",
      "Assess financial performance, future business expansion and profitability using business turnover and EBIT.",
      "Evaluate valuations under business expansion and discount-rate scenarios to inform investment recommendations.",
    ],
    methodology: [
      "Constructed Excel financial models using DCF, WACC and terminal growth.",
      "Used scenario and sensitivity analysis across business expansion and discount-rate assumptions.",
      "Presented forecasts and valuation analysis with Power BI, Excel and Power Query.",
    ],
    description: [
      "Conducted financial and Discounted Cash Flow (DCF) analysis to calculate business value, equity value and intrinsic value per share at approximately $446,000, $448,000 and $261, respectively.",
      "Between 2026 and 2030, forecasted business turnover to rise from approximately $44,000 to $59,000 and free cash flow to increase from $23,000 to $31,000.",
      "Analysed business turnover and EBIT to assess performance, future business expansion and profitability.",
      "Constructed sophisticated Excel financial models comprising DCF, WACC, terminal growth and scenario/sensitivity analysis to support the valuation.",
      "Analysed and evaluated valuations under various business expansion and discount-rate scenarios to inform investment recommendations.",
    ],
    findings: [
      "Estimated business value, equity value and intrinsic value per share at approximately $446,000, $448,000 and $261, respectively.",
      "Forecasted business turnover from approximately $44,000 to $59,000 and free cash flow from $23,000 to $31,000 between 2026 and 2030.",
      "Assessed valuation sensitivity to business expansion and discount-rate scenarios.",
    ],
  },
  {
    slug: "netflix-content-analytics",
    number: "02",
    title: "Netflix Content Analytics Dashboard",
    shortTitle: "Netflix",
    year: "2026",
    technologies: ["Tableau", "Excel", "Power Query"],
    repository: "https://github.com/adityadesini/Netflix-Content-Analytics-Dashboard",
    imagePath: "/images/Netflix%20Dashboard.png",
    imageAlt: "Netflix content analytics dashboard with title filters, a world map, ratings chart, Movies and TV Shows distribution, genre rankings and year trends.",
    imageWidth: 1920,
    imageHeight: 1080,
    summary: "Interactive analysis of Netflix titles across content types, countries, ratings, categories, and years.",
    objectives: [
      "Analyse content distribution and identify patterns across Netflix titles.",
      "Explore titles by country, rating, category and release year.",
    ],
    methodology: [
      "Developed an interactive Tableau dashboard using the listed Excel and Power Query tool stack.",
      "Used interactive visualisations to inspect content distribution and patterns across different dimensions.",
    ],
    description: [
      "Developed a detailed interactive Tableau dashboard to analyse over 6,200 Netflix titles.",
      "Analysed the distribution of Movies (68.42%) and TV Shows (31.58%).",
      "Explored Netflix content across countries, ratings, categories and years (2006–2020).",
      "Used interactive visualisations to examine content distribution and identify patterns across different dimensions.",
    ],
    findings: [
      "Analysed over 6,200 titles.",
      "Identified 68.42% Movies and 31.58% TV Shows.",
      "Explored content across countries, ratings, categories and years (2006–2020).",
    ],
  },
];

export type CertificateLinkType = "pdf" | "verification";

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  category: string;
  credentialUrl: string;
  linkType: CertificateLinkType;
};

export const certificationCategories = [
  "Business and Consulting",
  "Finance and Investment Banking",
  "Data and Analytics",
  "Technology and AI",
  "Project Management",
];

export const certifications: Certification[] = [
  {
    id: "mckinsey-forward",
    title: "McKinsey & Company — Forward Program",
    issuer: "McKinsey & Company",
    category: "Business and Consulting",
    credentialUrl: "https://www.credly.com/badges/e66683ee-6cd8-4385-a903-116994086781/linked_in_profile",
    linkType: "verification",
  },
  {
    id: "claude-101",
    title: "Claude Academy — Claude 101",
    issuer: "Anthropic",
    category: "Technology and AI",
    credentialUrl: "https://academy.claude.com/verify/3b3f68da6a71d664a8f432ac3445cc64",
    linkType: "verification",
  },
  {
    id: "microsoft-business-analysis",
    title: "Microsoft — Business Analysis Fundamentals",
    issuer: "Microsoft",
    category: "Business and Consulting",
    credentialUrl: "https://www.coursera.org/account/accomplishments/records/NG1574RY85JD",
    linkType: "verification",
  },
  {
    id: "bcg-strategy-simulation",
    title: "BCG — Introduction to Strategy Consulting Job Simulation",
    issuer: "Forage",
    category: "Business and Consulting",
    credentialUrl: "https://www.theforage.com/completion-certificates/SKZxezskWgmFjRvj9/4Rfzeut8gXmNwfxXv_SKZxezskWgmFjRvj9_PXvEhLiH95ztLBL3q_1780827359998_completion_certificate.pdf",
    linkType: "pdf",
  },
  {
    id: "google-analytics",
    title: "Google — Google Analytics Certification",
    issuer: "Google",
    category: "Data and Analytics",
    credentialUrl: "https://skillshop.credential.net/c951139a-75d3-4fc2-8d39-c7fd24ae7db3",
    linkType: "verification",
  },
  {
    id: "goldman-sachs-operations",
    title: "Goldman Sachs — Operations Job Simulation",
    issuer: "Forage",
    category: "Finance and Investment Banking",
    credentialUrl: "https://www.theforage.com/completion-certificates/MBA4MnZTNFEoJZGnk/wNge9cjzNTXD2acrv_MBA4MnZTNFEoJZGnk_PXvEhLiH95ztLBL3q_1776769148368_completion_certificate.pdf",
    linkType: "pdf",
  },
  {
    id: "siemens-mobility-project-manager",
    title: "Siemens Mobility — Project Manager Job Simulation",
    issuer: "Forage",
    category: "Project Management",
    credentialUrl: "https://www.theforage.com/completion-certificates/YtWaumzWHmKiqP63y/zSefEeEKvojiQqiaH_YtWaumzWHmKiqP63y_PXvEhLiH95ztLBL3q_1769166542638_completion_certificate.pdf",
    linkType: "pdf",
  },
  {
    id: "oracle-ai-foundations",
    title: "Oracle — OCI AI Foundations Associate",
    issuer: "Oracle",
    category: "Technology and AI",
    credentialUrl: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=4D58D3B5B41A7E722432266AFE46E925B7DC2E12704A61B8399079DC0DD658DD",
    linkType: "verification",
  },
  {
    id: "cisco-data-analytics-essentials",
    title: "Cisco — Data Analytics Essentials",
    issuer: "Cisco",
    category: "Data and Analytics",
    credentialUrl: "https://www.credly.com/badges/1f8018ce-7acb-4ebf-aeb3-7815a33721b1/linked_in_profile",
    linkType: "verification",
  },
  {
    id: "google-fundamentals-digital-marketing",
    title: "Google — Fundamentals of Digital Marketing",
    issuer: "Google",
    category: "Data and Analytics",
    credentialUrl: "https://skillshop.exceedlms.com/student/award/Ay8X52cfA7u1oTMtUeJNTeQk",
    linkType: "verification",
  },
  {
    id: "jpmorgan-investment-banking",
    title: "JPMorgan Chase — Investment Banking Job Simulation",
    issuer: "Forage",
    category: "Finance and Investment Banking",
    credentialUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Sj7temL583QAYpHXD/YD2kY95RQxQtXxFTS_Sj7temL583QAYpHXD_PXvEhLiH95ztLBL3q_1753097729345_completion_certificate.pdf",
    linkType: "pdf",
  },
  {
    id: "stock-market-course",
    title: "Stock Market Course",
    issuer: "Elearnmarkets",
    category: "Finance and Investment Banking",
    credentialUrl: "https://www.elearnmarkets.com/share/ELM-176404/1",
    linkType: "verification",
  },
];

export const profile = {
  name: "Aditya Desini",
  location: "Hyderabad, India",
  phone: "+91-9959246312",
  email: "adityadesini@gmail.com",
  linkedInUrl: "https://www.linkedin.com/in/aditya-desini/",
  githubProfileUrl: "https://github.com/adityadesini",
  resumePath: "/documents/Aditya-Desini-Resume.pdf",
  professionalIdentity: "Business Analytics Student",
  academicStatus: "Final-year undergraduate student",
  degree: "Bachelor of Business Administration in Business Analytics (BBA BA)",
  institution: "Avinash College of Commerce",
  university: "Osmania University",
  expectedGraduation: "2027",
};

export const aboutParagraphs = [
  "I am Aditya Desini, a third-year undergraduate BBA Business Analytics student at Avinash College of Commerce, affiliated with Osmania University, Hyderabad.",
  "I have multidisciplinary interests across business, finance, technology, research, and product innovation. I enjoy understanding complex problems, exploring different perspectives, and applying analytical thinking to develop meaningful insights.",
  "My interests include business analysis, financial markets, investment banking, management consulting, geopolitics, international relations, and foreign affairs. I am particularly curious about how global developments, economic trends, and strategic decisions influence businesses, markets, and societies.",
  "I believe in understanding the fundamentals before challenging conventional thinking, combining curiosity with structured analysis to approach problems from different perspectives.",
];

export const projectTools = ["Power BI", "Excel", "Power Query", "Tableau"];

export const skillCategories = [
  {
    number: "01",
    name: "Databases and Reporting Tools",
    icon: "DB",
    skills: ["MySQL", "Advanced Excel", "Google Sheets", "Google Analytics"],
  },
  {
    number: "02",
    name: "BI Tools and Programming Languages",
    icon: "BI",
    skills: ["Power BI (DAX)", "Tableau", "SQL"],
  },
  {
    number: "03",
    name: "Domain Expertise",
    icon: "BA",
    skills: ["Data Analysis & Modelling", "Financial Modelling", "Statistical Analysis", "Generative AI", "Business Analytics"],
  },
  {
    number: "04",
    name: "Soft Skills",
    icon: "↗",
    skills: ["Analytical Thinking", "Problem Solving", "Business Communication (Verbal & Written)", "Presentation Skills", "Teamwork", "Cross-Functional Collaboration", "Time Management & Prioritization"],
  },
];

export const virtualExperiences = [
  {
    number: "01",
    role: "Data Analytics Virtual Experience",
    organisation: "Deloitte Australia",
    platform: "Forage",
    year: "2026",
    description: "Developed three interactive Tableau dashboards to analyse data from five product types, helping reduce the time spent manually analysing data by approximately 40%.",
  },
  {
    number: "02",
    role: "Project Manager Virtual Experience",
    organisation: "Siemens",
    platform: "Forage",
    year: "2026",
    description: "Built Excel dashboards to monitor KPIs linked to rail infrastructure, improving visibility into project progress and performance for stakeholders.",
  },
];

export const researchInterests = [
  "Geopolitics",
  "International Relations",
  "Foreign Affairs",
  "Financial Markets",
  "Business Research",
  "Management Consulting",
  "Technology and Innovation",
];
