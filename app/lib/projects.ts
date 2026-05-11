export type ThesisStory = {
  /** Bullet list — “What the system does” */
  capabilities: string[];
  /** “Why this matters for research” */
  researchWhy: string;
  /** “Tech & rigor” — stacks + Blender subsystem */
  rigor: string;
  /** “What I’m taking away” */
  takeaway: string;
  /** Closing networking line */
  connect?: string;
  hashtags?: string[];
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  challenge: string;
  architecture: string[];
  technologies: string[];
  outcomes: string[];
  flagship?: boolean;
  /** Rich thesis-only narrative blocks */
  thesis?: ThesisStory;
  /** Optional outbound links (demo, paper, video) */
  externalLinks?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "multimodal-rag-anatomy",
    title: "Building an anatomy-focused multimodal AI tutor",
    subtitle: "Master’s thesis — HFU · AI & Data Science for Digital Business",
    challenge:
      "Medical and anatomy education often struggles when explanations stay text-only — they don’t always match how people learn structure and spatial relationships. For my thesis, I designed and implemented an end-to-end system that combines retrieval-augmented generation (RAG) with curated 3D anatomy assets so answers stay grounded in sources while learners can relate concepts to visual, viewpoint-aware illustrations.",
    thesis: {
      capabilities: [
        "Students ask natural-language questions about anatomy.",
        "The backend retrieves relevant passages from a domain corpus and generates a clear answer tied to that evidence.",
        "When it helps, the system selects an anatomy asset and camera viewpoint (e.g. anterior vs lateral) so the response isn’t only textual but spatially meaningful.",
        "Renders run headlessly (Blender in batch mode), packaged with URLs for the UI, with caching and quality checks so outputs stay usable in real demos.",
      ],
      researchWhy:
        "This isn’t “chatbot + pretty pictures.” The thesis asks whether and how multimodal grounding — text evidence plus consistent 3D viewpoints — improves clarity, correctness, and educational usefulness compared to text-only or non-retrieval baselines, with a defined evaluation protocol: latency, success rates, qualitative rubrics, and failure analysis.",
      rigor:
        "Stack highlights center on Python, FastAPI, a vector store, and LLM hosting — tuned for reproducibility with configs, frozen demo paths, and logging. The Blender side is treated as an engineering subsystem: asset discovery, timeouts, blank-render detection, and storage-backed URLs.",
      takeaway:
        "Building this forced clear trade-offs: retrieval quality vs latency, when 3D adds value vs noise, and how to evaluate educational AI beyond single-turn accuracy.",
      connect:
        "If you’re at HFU or in our programme — or hiring in ed-tech, health AI, or ML engineering — I’d love to compare notes.",
      hashtags: [
        "AIinEducation",
        "MedicalEducation",
        "MultimodalAI",
        "RAG",
        "LLM",
        "ComputerScience",
        "Thesis",
        "HealthTech",
        "Blender3D",
        "FastAPI",
      ],
    },
    architecture: [
      "API layer — FastAPI services orchestrating question answering and integration points.",
      "RAG pipeline — ingest → embed → retrieve → compose answers with traceability to sources.",
      "3D pipeline — map question/context to an asset key and preset view → MCP-style render service → PNG (+ optional GLB) → object storage → frontend display.",
      "Frontend — chat UX with support for multimodal responses (text + 3D / visual assets).",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Vector store",
      "LLM hosting",
      "RAG",
      "Blender (batch)",
      "Object storage",
      "MCP-style renders",
    ],
    outcomes: [
      "Evaluation framing: multimodal grounding vs text-only / non-retrieval baselines.",
      "Metrics: latency, success rates, qualitative rubrics, structured failure analysis.",
      "Engineering discipline: reproducibility (configs, logging) and robust render QA (timeouts, blank-render detection).",
    ],
    flagship: true,
  },
  {
    slug: "grocery-medallion",
    title: "Grocery sales — data engineering & BI",
    subtitle: "Databricks · Delta · forecasting",
    challenge:
      "Build a medallion-style analytics pipeline with clear layers, KPIs, and forecasting for business consumption.",
    architecture: [
      "Bronze — raw ingest",
      "Silver — cleansed & conformed models",
      "Gold — KPIs & aggregates",
      "Power BI surfaces for operational insight",
    ],
    technologies: ["Databricks", "Delta Lake", "SQL", "Power BI"],
    outcomes: [
      "Scalable ELT patterns",
      "Optimized queries for dashboard workloads",
      "Analytics-ready metrics layer",
    ],
  },
  {
    slug: "university-chatbot",
    title: "RAG university chatbot",
    subtitle: "LangChain · ChromaDB · Streamlit",
    challenge:
      "Provide grounded answers over institutional documents with conversational retrieval.",
    architecture: [
      "Document ingestion & chunking",
      "Embeddings + vector retrieval",
      "LangChain orchestration",
      "Streamlit UI for demos",
    ],
    technologies: ["Python", "LangChain", "ChromaDB", "Streamlit"],
    outcomes: [
      "Semantic search over policies and FAQs",
      "Repeatable ingestion for new documents",
    ],
  },
  {
    slug: "yolo-detection",
    title: "YOLO object detection",
    subtitle: "Computer vision · evaluation",
    challenge:
      "Train and evaluate detection pipelines with systematic error analysis.",
    architecture: [
      "Dataset preparation",
      "YOLO training loop",
      "Metrics & qualitative review",
    ],
    technologies: ["Python", "YOLO", "Deep learning"],
    outcomes: ["Detection workflows suitable for iterative improvement"],
    externalLinks: [
      {
        label: "YOLO demo (YouTube)",
        href: "https://www.youtube.com/watch?v=hh8Jk5ZFOKA",
      },
    ],
  },
];
