export type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  /** e.g. tech stack line */
  techNote?: string;
};

/** Newest first — aligned with LinkedIn timeline */
export const experiences: ExperienceItem[] = [
  {
    id: "heraeus",
    company: "Heraeus",
    role: "Artificial Intelligence Engineer · Internship",
    location: "Hanau am Main, Hesse, Germany · On-site",
    period: "Feb 2026 — Present",
    summary:
      "Supply-chain and industrial AI — custom GPT workflows, industrial process automation, and rigorous testing with full observability for enterprise PoCs.",
    highlights: [
      "Industrial workflow & process automation aligned with supply-chain excellence and digital transformation",
      "Custom GPT solutions: design, integration, and iteration with cross-functional teams",
      "Automated testing for conversational AI — prepared a test-suite architecture for the custom GPT with tree-based conversation mapping (branching scenarios, coverage of dialogue paths, regression-ready cases)",
      "AI observability & traceability — structured logging, trace review, and evaluation hooks so PoCs stay auditable (e.g. LangSmith-style runs and failure analysis)",
      "Proof-of-concept AI workflows: compare approaches, measure model behaviour, and document deployment paths",
      "Data analysis, process optimization, and automation to improve decisions and operational efficiency",
      "Research on emerging AI methods and digital innovation for supply-chain excellence",
    ],
    techNote:
      "LangChain · LangGraph · LangSmith · MCP · Custom GPT · Python · FastAPI · automated testing · observability & tracing",
  },
  {
    id: "hfu",
    company: "Hochschule Furtwangen",
    role: "Student Assistant · Part-time",
    location: "Furtwangen, Baden-Württemberg, Germany · Remote",
    period: "Jun 2025 — Nov 2025 · 6 mos",
    summary:
      "Smart Manufacturing datasets — ML evaluation workflows, feature engineering, and dashboards for experiment insights.",
    highlights: [
      "Developed ML-ready data pipelines for large sensor datasets",
      "Conducted EDA, anomaly analysis, and model-performance studies",
      "Designed dashboards for metrics, KPIs, and experiment results",
      "Supported research through data validation and documentation",
    ],
    techNote:
      "Python · Pandas · NumPy · Power BI · MLflow · scikit-learn · ML algorithms",
  },
  {
    id: "humantics",
    company: "Humantics",
    role: "React Native Developer · Freelance",
    location: "India · Remote",
    period: "Nov 2024 — Feb 2025 · 4 mos",
    summary:
      "AI-powered mobile features with structured data workflows and classification-oriented ML integration.",
    highlights: [
      "Built clean data-handling workflows inside the app",
      "Integrated backend APIs for efficient ML data processing",
      "Contributed to app-level feature development and enhancements",
    ],
    techNote: "React Native · Python · APIs · ML models · GCP · React.js",
  },
  {
    id: "cognizant-fulltime",
    company: "Cognizant",
    role: "Software Developer",
    location: "Bangalore, India",
    period: "Mar 2022 — Mar 2025 · 3 yrs",
    summary:
      "Python and SQL data processing for large-scale enterprise datasets — workflow optimization, automation, and cross-functional analytics initiatives.",
    highlights: [
      "Developed Python and SQL-based data processing solutions for large-scale enterprise datasets",
      "Optimized data workflows, improving processing performance by ~25–35%",
      "Automated recurring data processes, reducing manual effort by ~30% and improving system reliability",
      "Collaborated with cross-functional teams on analytics and automation initiatives",
    ],
    techNote: "Python · SQL · enterprise data workflows · automation",
  },
  {
    id: "isi",
    company: "ISI Kolkata — Placement Committee",
    role: "Research Intern · Internship",
    location: "Kolkata, West Bengal, India",
    period: "Oct 2021 — Dec 2021 · 3 mos",
    summary:
      "Deep learning for ADHD detection from fMRI — CNNs, transfer learning, and connectivity matrices as model inputs.",
    highlights: [
      "CNNs and transfer learning — up to 90.91% accuracy in experiments",
      "Connectivity matrices as image inputs to improve model performance",
      "Co-authored research on ADHD detection from fMRI (Springer / journal)",
      "Collaboration with ISI Kolkata Placement Committee on research delivery",
    ],
    techNote: "Python · Deep neural networks · CNNs",
  },
];
