export const LINKS = {
  email: "userharshit56@gmail.com",
  phone: "+91 9235752302",
  location: "Kanpur, Uttar Pradesh, India",
  github: "https://github.com/userharshit56",
  linkedin: "https://www.linkedin.com/in/harshit-mishra-7709a0349",
  resume: "/Harshit_Mishra_Resume.pdf",
};

export const DEMOS = {
  rag: "https://hybrid-rag-citation-engine-trg2on8u8mkz8hcc4rr5jr.streamlit.app/",
  elt: "https://elt-dbt-warehouse-pzqoswrblqrkqmztca3pnc.streamlit.app/",
  fraud: "https://fraud-churn-scoring-api-bru5zdoikm4r4f2ptgmzzf.streamlit.app/",
};

export const REPOS = {
  rag: "https://github.com/userharshit56/hybrid-rag-citation-engine",
  elt: "https://github.com/userharshit56/elt-dbt-warehouse",
  fraud: "https://github.com/userharshit56/fraud-churn-scoring-api",
};

export const PROOF = [
  { v: "9.0 / 10.0", l: "IIT Madras CGPA" },
  { v: "Rank 13", l: "International Mathematics Olympiad rank" },
  { v: "28 / 28", l: "Automated dbt data tests passing" },
  { v: "3 Live", l: "Containerized full-stack AI & data apps" },
];

export interface Node { t: string; s?: string }
export interface Project {
  id: string; title: string; tag: string; flow: Node[];
  bullets: string[]; stack: string[]; demo?: string; repo?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "rag",
    title: "Production Hybrid RAG & Citation Engine",
    tag: "Hallucination-resistant multi-document Q&A combining lexical BM25 and dense vector retrieval with strict Pydantic citations.",
    flow: [
      { t: "Multi-PDF Ingestion" },
      { t: "Hybrid Retriever", s: "BM25 + Dense Vectors" },
      { t: "Gemini API", s: "Pydantic schema enforcement" },
      { t: "FastAPI + Streamlit", s: "/ingest, /ask" },
    ],
    bullets: [
      "Combined BM25 lexical matching with dense semantic embeddings to eliminate hallucinations across multi-document PDF knowledge bases.",
      "Enforced strict Pydantic output schemas with Gemini API grounded generation to return verifiable inline citations alongside inspectable top-k retrieved chunks.",
      "Exposed low-latency /ingest and /ask REST endpoints in FastAPI and deployed a live interactive Q&A app on Streamlit Community Cloud.",
    ],
    stack: ["Python", "FastAPI", "Gemini API", "BM25", "Dense Embeddings", "Pydantic", "Streamlit"],
    repo: REPOS.rag,
    demo: DEMOS.rag,
  },
  {
    id: "elt",
    title: "Automated ELT Warehouse & dbt Modeling Pipeline",
    tag: "Idempotent e-commerce ingestion, Star Schema dimensional modeling and a CI-verified data quality warehouse.",
    flow: [
      { t: "Paginated E-Commerce API" },
      { t: "Python Upserts", s: "ON CONFLICT" },
      { t: "PostgreSQL Raw Layer" },
      { t: "dbt-core Star Schema", s: "28/28 tests" },
      { t: "Docker Compose + CI", s: "GitHub Actions, Streamlit BI" },
    ],
    bullets: [
      "Engineered an idempotent Python ELT pipeline ingesting paginated API records into PostgreSQL (194 products, 208 users, 208 orders, 788 line items) via transactional ON CONFLICT upserts.",
      "Modeled staging views and a Kimball Star Schema (dim_products, dim_customers, dim_date, fct_order_items, mart_category_revenue) in dbt-core with 28/28 automated data-quality and referential integrity tests passing.",
      "Containerized the multi-service stack with Docker Compose, wired end-to-end test execution into GitHub Actions CI, and shipped an interactive Streamlit BI explorer.",
    ],
    stack: ["Python", "PostgreSQL", "dbt-core", "Docker Compose", "GitHub Actions CI", "SQL", "Streamlit"],
    repo: REPOS.elt,
    demo: DEMOS.elt,
  },
  {
    id: "fraud",
    title: "Real-Time Fraud & Customer Churn Scoring API",
    tag: "Calibrated XGBoost risk-scoring microservice with threshold tuning, OpenAPI docs and a live simulation UI.",
    flow: [
      { t: "Imbalanced Tabular Data" },
      { t: "Calibrated XGBoost", s: "feature engineering" },
      { t: "FastAPI", s: "Pydantic + OpenAPI" },
      { t: "Docker + Streamlit", s: "risk simulator" },
    ],
    bullets: [
      "Trained and calibrated gradient-boosted (XGBoost) risk classifiers on imbalanced tabular transaction and retention datasets, optimizing precision-recall decision thresholds.",
      "Served real-time inference endpoints via FastAPI with strict Pydantic validation, auto-generated OpenAPI/Swagger docs, and containerized Docker deployment.",
      "Built an interactive Streamlit risk-scoring simulator enabling live threshold tuning, batch prediction testing, and feature-contribution inspection.",
    ],
    stack: ["Python", "XGBoost", "Scikit-Learn", "FastAPI", "Pydantic", "Docker", "OpenAPI", "Streamlit"],
    repo: REPOS.fraud,
    demo: DEMOS.fraud,
  },
  {
    id: "agents",
    title: "AI Agent & Workflow Automation Systems",
    tag: "Multi-step LLM agent pipelines, automated B2B line-item auditing, and developer workflow education.",
    flow: [
      { t: "Invoice & Freight Documents" },
      { t: "n8n Workflow" },
      { t: "Structured LLM Extraction" },
      { t: "Discrepancy Detection" },
    ],
    bullets: [
      "Built automated B2B invoice & freight line-item audit pipelines using n8n, structured LLM extraction, and programmatic discrepancy detection.",
      "Founded Maker School, an AI agent and workflow community teaching practical Claude Code, Codex, and n8n automation systems to builders and operators.",
    ],
    stack: ["Claude Code", "Gemini API", "n8n", "Python", "Structured Outputs", "Workflow Automation"],
    repo: LINKS.github,
  },
];

export const SKILLS = [
  { h: "Languages", i: ["Python", "SQL", "JavaScript", "Bash"] },
  { h: "Data Engineering & Backend", i: ["PostgreSQL", "dbt-core", "FastAPI", "RESTful APIs", "OpenAPI / Swagger", "Docker", "Docker Compose", "GitHub Actions CI"] },
  { h: "AI, ML & Retrieval", i: ["Gemini API", "Hybrid Search (BM25 + Dense Vectors)", "Pydantic", "XGBoost", "Scikit-Learn", "Pandas", "NumPy", "n8n"] },
  { h: "Core CS & Tooling", i: ["Data Structures & Algorithms", "Relational & Dimensional Modeling", "Object-Oriented Programming", "Git & GitHub", "Linux / WSL", "Streamlit"] },
];

export const ACHIEVEMENTS = [
  { h: "Academic Olympiads", p: "Secured International Rank 13 in Mathematics Olympiad and National Rank 2 in Science Olympiad; earned 8+ championship trophies and regional print media recognition across STEM contests." },
  { h: "Oratory & National Recognition", p: "Ranked 3rd in State and Runner-Up among 52 regional schools in Inter-School Debate/Creative Writing (awarded by former CISCE Chief Executive Gerry Arathoon); 1st Place overall in team finals." },
  { h: "Athletic Leadership", p: "Captained varsity cricket and football teams to tournament victories and led a collegiate football squad to tournament finals as starting Left Winger." },
];
