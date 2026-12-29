export interface ExperienceTrack {
  key: string;
  label: string; // "Professional"
  org: string; // "Luno"
  role: string;
  period: string;
  summary: string;
  bullets: string[];
}

/**
 * Two parallel tracks, CV-style. Client work stays anonymous: what was built
 * and how, never names or internal figures.
 */
export const experience: ExperienceTrack[] = [
  {
    key: "professional",
    label: "Professional",
    org: "Luno",
    role: "Data Engineer",
    period: "April 2025 - Present",
    summary:
      "Cloud infrastructure, backend and data. I joined when the company was still called Wollen Labs.",
    bullets: [
      "Led the redesign of an AWS environment for a live-event platform, separating web, API and background workloads into ECS Fargate services that scale independently and are managed with Terraform.",
      "Combined capacity scheduled around each event with reactive scaling, then evaluated the design in staging through load tests and recovery exercises.",
      "Built ETL pipelines for a creator analytics platform designed for 100,000+ users and millions of rows, ingesting data from multiple APIs with different formats through Airflow, dbt and Snowflake.",
      "Modeled those sources into consistent datasets with dbt, orchestrated the workers in Airflow and shipped fixes with tests. Later reviewed the pipeline after its handoff to another team.",
      "Redesigned media uploads around presigned URLs and asynchronous processing, so users can track progress while files are validated.",
      "Migrated 70,000+ user accounts from a legacy platform to production with no reported service interruption, using custom parsing scripts, fallback logic and backups.",
      "Built a credit analytics application with FastAPI, React and Snowflake, with country-level access controls and configurable metrics.",
      "Developed a PostgreSQL-backed job queue for browser automation, using transactional locks to coordinate concurrent workers.",
    ],
  },
  {
    key: "entrepreneurship",
    label: "Entrepreneurship",
    org: "Exos",
    role: "Co-Founder & Software Engineer",
    period: "May 2026 - Present",
    summary: "A two-person studio, working directly with business owners.",
    bullets: [
      "Co-founded the studio and work with business owners to scope, build and maintain custom software.",
      "Built e-commerce workflows for inventory reservations, payment reconciliation and shipping integrations with FastAPI, PostgreSQL and Next.js.",
      "Develop reusable storefront and backend components that support new client work and ongoing maintenance.",
      "Take part in proposals, estimates and technical decisions, then stay on for deployment and support.",
    ],
  },
];
