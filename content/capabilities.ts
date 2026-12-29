import type { CapabilityGroup } from "./types";

/**
 * Capability index. Concrete, recruiter-readable technologies first.
 * Add freely: each `items` array renders as tags automatically.
 */
export const capabilities: CapabilityGroup[] = [
  {
    index: "01",
    title: "Cloud & Infrastructure",
    blurb: "My main focus: architecture, infrastructure as code, scaling and recovery.",
    items: [
      "AWS",
      "Terraform",
      "ECS Fargate",
      "Autoscaling",
      "Load Testing",
      "Recovery Planning",
      "Observability",
      "Docker",
      "CI/CD",
      "GCP",
    ],
  },
  {
    index: "02",
    title: "Data Platforms",
    blurb: "From many APIs with different formats to one model a team can query.",
    items: [
      "Python",
      "SQL",
      "Snowflake",
      "Airflow",
      "dbt",
      "ETL & Pipelines",
      "API Ingestion",
      "Data Modeling",
      "Data Warehousing",
      "Data Migrations",
    ],
  },
  {
    index: "03",
    title: "Backend",
    blurb: "APIs and workers that behave when two things happen at once.",
    items: [
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "REST APIs",
      "Job Queues",
      "Concurrency Control",
      "Idempotency",
      "Redis",
    ],
  },
  {
    index: "04",
    title: "Applied AI & Product",
    blurb: "What a product needs around the core, built with AI-assisted development.",
    items: [
      "LLM Integration",
      "Document Extraction",
      "Browser Automation",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "React Native",
    ],
  },
];
