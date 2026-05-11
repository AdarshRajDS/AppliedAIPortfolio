export type SkillCategory = {
  title: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Data engineering",
    items: [
      "ETL / ELT",
      "Medallion architecture",
      "Delta Lake",
      "Databricks",
      "SQL optimization",
      "Power BI",
      "Data modeling & KPI layers",
    ],
  },
  {
    title: "Agents & LLM orchestration",
    items: [
      "LangChain",
      "LangGraph",
      "LangSmith",
      "Agent orchestration & multi-step flows",
      "MCPs (Model Context Protocol)",
      "OpenClaw",
      "LM Studio",
      "RAG & grounded retrieval",
      "Tool use & structured outputs",
    ],
  },
  {
    title: "AI & ML",
    items: [
      "Vector databases (e.g. ChromaDB)",
      "Embeddings & semantic search",
      "LLaMA-class models & hosting",
      "CLIP · multimodal retrieval",
      "YOLO & computer vision",
      "scikit-learn",
      "Forecasting & evaluation",
      "Explainable AI (XAI)",
    ],
  },
  {
    title: "Backend & APIs",
    items: [
      "FastAPI",
      "REST APIs & resource design",
      "OpenAPI / contract-first APIs",
      "Async Python services",
      "Supabase & managed backends",
      "Logging, metrics & health checks",
      "Experiment tracking (e.g. MLflow)",
    ],
  },
  {
    title: "Languages & platform",
    items: [
      "Python",
      "SQL",
      "TypeScript & JavaScript",
      "LaTeX",
      "Docker",
      "Git",
      "Azure AI Services",
      "Dataiku",
      "Streamlit",
      "Jupyter / notebook workflows",
    ],
  },
];
