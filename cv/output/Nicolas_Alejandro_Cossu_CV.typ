// Import the rendercv function and all the refactored components
#import "@preview/rendercv:0.3.0": *

// Apply the rendercv template with custom configuration
#show: rendercv.with(
  name: "Nicolás Alejandro Cossu",
  title: "Nicolás Cossu - CV",
  footer: context { [#emph[Nicolás Alejandro Cossu -- #str(here().page())\/#str(counter(page).final().first())]] },
  top-note: [ #emph[Last updated in Dec 2026] ],
  locale-catalog-language: "en",
  text-direction: ltr,
  page-size: "us-letter",
  page-top-margin: 0.45in,
  page-bottom-margin: 0.45in,
  page-left-margin: 0.55in,
  page-right-margin: 0.55in,
  page-show-footer: false,
  page-show-top-note: false,
  colors-body: rgb(0, 0, 0),
  colors-name: rgb(20, 20, 20),
  colors-headline: rgb(60, 60, 60),
  colors-connections: rgb(60, 60, 60),
  colors-section-titles: rgb(20, 20, 20),
  colors-links: rgb(40, 40, 40),
  colors-footer: rgb(128, 128, 128),
  colors-top-note: rgb(128, 128, 128),
  typography-line-spacing: 0.55em,
  typography-alignment: "justified",
  typography-date-and-location-column-alignment: right,
  typography-font-family-body: "Source Sans 3",
  typography-font-family-name: "Source Sans 3",
  typography-font-family-headline: "Source Sans 3",
  typography-font-family-connections: "Source Sans 3",
  typography-font-family-section-titles: "Source Sans 3",
  typography-font-size-body: 9.5pt,
  typography-font-size-name: 25pt,
  typography-font-size-headline: 10pt,
  typography-font-size-connections: 10pt,
  typography-font-size-section-titles: 1.25em,
  typography-small-caps-name: false,
  typography-small-caps-headline: false,
  typography-small-caps-connections: false,
  typography-small-caps-section-titles: false,
  typography-bold-name: true,
  typography-bold-headline: false,
  typography-bold-connections: false,
  typography-bold-section-titles: true,
  links-underline: true,
  links-show-external-link-icon: false,
  header-alignment: center,
  header-photo-width: 3.5cm,
  header-space-below-name: 0.35cm,
  header-space-below-headline: 0.35cm,
  header-space-below-connections: 0.35cm,
  header-connections-hyperlink: true,
  header-connections-show-icons: true,
  header-connections-display-urls-instead-of-usernames: false,
  header-connections-separator: "",
  header-connections-space-between-connections: 0.5cm,
  section-titles-type: "with_full_line",
  section-titles-line-thickness: 0.5pt,
  section-titles-space-above: 0.4cm,
  section-titles-space-below: 0.25cm,
  sections-allow-page-break: true,
  sections-space-between-text-based-entries: 0.2em,
  sections-space-between-regular-entries: 0.7em,
  entries-date-and-location-width: 3.6cm,
  entries-side-space: 0.2cm,
  entries-space-between-columns: 0.1cm,
  entries-allow-page-break: false,
  entries-short-second-row: true,
  entries-degree-width: 2.5cm,
  entries-summary-space-left: 0cm,
  entries-summary-space-above: 0cm,
  entries-highlights-bullet:  "•" ,
  entries-highlights-nested-bullet:  "•" ,
  entries-highlights-space-left: 0.15cm,
  entries-highlights-space-above: 0cm,
  entries-highlights-space-between-items: 0cm,
  entries-highlights-space-between-bullet-and-text: 0.5em,
  date: datetime(
    year: 2026,
    month: 12,
    day: 29,
  ),
)


= Nicolás Alejandro Cossu

  #headline([Cloud & Platform Engineer | AWS, Terraform, Python & PostgreSQL])

#connections(
  [#connection-with-icon("location-dot")[La Plata, Buenos Aires, Argentina]],
  [#link("mailto:nicolas.cossu2006@gmail.com", icon: false, if-underline: false, if-color: false)[#connection-with-icon("envelope")[nicolas.cossu2006\@gmail.com]]],
  [#link("https://nicolasalejandrocossu.github.io/", icon: false, if-underline: false, if-color: false)[#connection-with-icon("link")[nicolasalejandrocossu.github.io]]],
  [#link("https://linkedin.com/in/nicolas-cossu", icon: false, if-underline: false, if-color: false)[#connection-with-icon("linkedin")[nicolas-cossu]]],
  [#link("https://github.com/nicolasAlejandroCossu", icon: false, if-underline: false, if-color: false)[#connection-with-icon("github")[nicolasAlejandroCossu]]],
)


== Summary

Cloud and data engineer based in Argentina. I design AWS infrastructure with Terraform, build ETL pipelines with Airflow, dbt and Snowflake, and work with client engineering teams on migrations and integrations. At Luno, I led the redesign of an event platform's infrastructure and helped validate it under simulated load. I also co-founded Exos, where I work directly with businesses to design, deliver and maintain software.

== Experience

#regular-entry(
  [
    #strong[Luno (formerly Wollen Labs)], Data Engineer, Cloud Infrastructure & Backend

    - Led the redesign of an AWS environment for a #strong[live-event platform], separating web, API and background workloads into independently scalable #strong[ECS Fargate] services managed with #strong[Terraform].

    - Combined scheduled capacity planning with reactive scaling to handle event-driven traffic spikes, then evaluated the design in staging through #strong[load tests and recovery exercises].

    - Built #strong[ETL pipelines] for a creator analytics platform designed for #strong[100,000+ users] and #strong[millions of rows], ingesting data from multiple APIs with different formats through #strong[Airflow, dbt and Snowflake].

    - Modeled those sources into consistent datasets with dbt, orchestrated the workers in Airflow and shipped fixes with tests; later reviewed the pipeline after its handoff to another team.

    - Migrated #strong[70,000+ user accounts] from a legacy platform to production with no reported service interruption, building custom parsing scripts, fallback logic and backup procedures.

    - Built a credit analytics application with #strong[FastAPI, React and Snowflake], implementing country-level access controls and configurable reporting metrics.

  ],
  [
    Remote

    Apr 2025 – present

  ],
)

#regular-entry(
  [
    #strong[Exos], Co-Founder & Software Engineer

    - Co-founded a #strong[two-person software studio] and work with business owners to scope, build and maintain custom applications.

    - Built e-commerce workflows for #strong[inventory reservations, payment reconciliation] and shipping integrations using FastAPI, PostgreSQL and Next.js.

    - Developed reusable storefront and backend components to support new client implementations and ongoing maintenance.

  ],
  [
    Argentina

    May 2026 – present

  ],
)

== Technical Skills

#strong[Cloud & Infrastructure:] AWS (ECS Fargate, Lambda, S3, RDS, CloudFront, CloudWatch), Terraform, Docker, CI\/CD, GCP

#strong[Backend:] Python, FastAPI, SQLAlchemy, Alembic, PostgreSQL, Redis, REST APIs, job queues

#strong[Data:] SQL, Snowflake, Airflow, dbt, ETL, API ingestion, data modeling, data warehousing, migrations

#strong[AI & Frontend:] Amazon Bedrock, OCR (Textract), Playwright, Next.js, React, TypeScript

#strong[Languages:] Spanish (native), English (C1 Advanced, EF SET 2025)

== Certifications

- #strong[AWS:] AWS Certified AI Business Strategist (2026); AWS Certified Cloud Practitioner (2026)

- #strong[Harvard CS50:] Introduction to Databases with SQL (2025); Introduction to Programming with Python (2024)

- #strong[IBM:] Introduction to Data Science, Data Science Methodology, Tools for Data Science (2024)

== Education

#education-entry(
  [
    #strong[Escuela Técnica San Vicente de Paúl], Technical Secondary Diploma in Electronics

    - Top of the institution, flag-bearer, GPA 9.45\/10. Pedro B. Palacios Distinction, La Plata City Council.

    - Led a team in the national Siemens LOGO! Contest (2025), covering MQTT, REST APIs and a documented PostgreSQL schema.

  ],
  [
    La Plata, Argentina

    Mar 2019 – Dec 2025

  ],
)
