/** Home statement spinner — structure & title colors like adamhartwig.co.uk */

export type ThemeKey =
  | "yellow"
  | "black"
  | "pink"
  | "blue"
  | "lightgray"
  | "green";

export const themeTitleColor: Record<ThemeKey, string> = {
  yellow: "#ffc300",
  black: "#333333",
  pink: "#e9a1b9",
  blue: "#02c9c9",
  lightgray: "#8a8a8a",
  green: "#c2d53f",
};

export type Statement = {
  theme: ThemeKey;
  title: string;
  description: string;
  href: string;
  external?: boolean;
};

export const homeStatements: Statement[] = [
  {
    theme: "yellow",
    title: "Hi, I'm Adarsh",
    description:
      "AI & Data Science MSc in Germany — I build scalable pipelines, LLM systems, and industrial analytics.",
    href: "#about",
  },
  {
    theme: "black",
    title: "Multimodal anatomy tutor — thesis",
    description:
      "RAG + curated 3D anatomy assets: grounded answers, Blender renders, viewpoint-aware visuals — evaluated beyond single-turn accuracy.",
    href: "#projects",
  },
  {
    theme: "pink",
    title: "Data engineering",
    description:
      "Medallion layers, Delta Lake, Databricks, and BI surfaces — from bronze ingest to gold KPIs.",
    href: "#projects",
  },
  {
    theme: "blue",
    title: "Industrial AI",
    description:
      "Supply-chain and operational AI at Heraeus — PoCs, analysis, automation, and documented enterprise workflows.",
    href: "#experience",
  },
  {
    theme: "black",
    title: "Smart manufacturing",
    description:
      "Sensor-scale ML at Hochschule Furtwangen — pipelines, EDA, dashboards, and experiment discipline.",
    href: "#experience",
  },
  {
    theme: "lightgray",
    title: "Research depth",
    description:
      "ISI Kolkata — CNNs, transfer learning, fMRI connectivity; co-authored Springer work on ADHD detection.",
    href: "#research",
  },
  {
    theme: "green",
    title: "Applied ML",
    description:
      "From mobile AI features at Humantics to CV pipelines — practical integration, not notebook-only demos.",
    href: "#experience",
  },
  {
    theme: "yellow",
    title: "Gen AI & retrieval",
    description:
      "LangChain, vector stores, and grounded assistants — systems you can deploy and evaluate.",
    href: "#skills",
  },
  {
    theme: "blue",
    title: "Interested?",
    description:
      "Let’s talk intelligent systems, data platforms, and rigorous experimentation.",
    href: "#contact",
  },
];
