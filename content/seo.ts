/**
 * SEO + GEO (Generative Engine Optimization) source of truth.
 *
 * Everything here is INVISIBLE to visitors but read by search engines and AI
 * answer engines (Google AI Overviews, ChatGPT, Perplexity, Claude, Gemini).
 *
 * Two jobs:
 *   1. Classic SEO — titles, descriptions, keywords, canonical, sitemap.
 *   2. GEO — rich JSON-LD so LLMs can state, with confidence, *who Nicolas is*
 *      and *what he does*, and cite this site as the source.
 *
 * Ranking priority for roles (highest first), per Nicolas:
 *   Cloud & Platform Engineer > Data Engineer > Backend Engineer >
 *   Forward Deployed Engineer
 */
import { site } from "./site";

export const SITE_URL = "https://nicolasalejandrocossu.github.io";

/** Target roles, in ranking priority order. Drives keywords + knowsAbout. */
export const targetRoles = [
  "Cloud & Platform Engineer",
  "Cloud Engineer",
  "Platform Engineer",
  "Data Engineer",
  "Backend Engineer",
  "Forward Deployed Engineer",
] as const;

/** Core technical competencies surfaced to crawlers and LLMs. */
export const knowsAbout = [
  // Roles first: strongest topical signal for the niches he targets.
  ...targetRoles,
  // Cloud & infrastructure (current focus).
  "AWS",
  "Terraform",
  "Infrastructure as Code",
  "Cloud Architecture",
  "Amazon ECS",
  "AWS Fargate",
  "AWS Lambda",
  "Autoscaling",
  "Load Testing",
  "Disaster Recovery",
  "Observability",
  "Google Cloud Platform",
  "Docker",
  "CI/CD",
  // Data.
  "Data Engineering",
  "Data Platforms",
  "ETL Pipelines",
  "Data Migration",
  "Data Modeling",
  "Data Warehousing",
  "API Data Ingestion",
  "Snowflake",
  "Apache Airflow",
  "dbt",
  "Python",
  "SQL",
  // Backend.
  "Backend Development",
  "FastAPI",
  "PostgreSQL",
  "Redis",
  "REST APIs",
  "Concurrency Control",
  // Applied AI & product.
  "LLM Integration",
  "Amazon Bedrock",
  "OCR",
  "Browser Automation",
  "Next.js",
  "React",
  "TypeScript",
  "React Native",
] as const;

/**
 * Keyword set for the <meta name="keywords"> tag and OG, in priority order.
 * Names included for personal-brand ("Nicolas Cossu") search dominance.
 */
export const keywords = [
  ...targetRoles,
  "Nicolas Cossu",
  "Nicolas Alejandro Cossu",
  "Nicolas Cossu Cloud Engineer",
  "Nicolas Cossu Data Engineer",
  "Cossu portfolio",
  "Cloud Engineer Argentina",
  "Platform Engineer Argentina",
  "Data Engineer Argentina",
  "AWS Terraform Engineer",
  "Snowflake Data Engineer",
  "Python Backend Engineer",
  "Cloud Architecture",
  "ETL Pipelines",
  "FastAPI",
  "AWS",
  "Terraform",
] as const;

/** Default page title + description used across the site and OG/Twitter. */
export const defaultTitle =
  "Nicolas Cossu — Cloud & Platform Engineer";

export const defaultDescription =
  "Nicolas Cossu is a cloud and data engineer based in Argentina. He designs AWS infrastructure with Terraform, builds ETL pipelines with Airflow, dbt and Snowflake, and develops Python and PostgreSQL services with client engineering teams. He has migrated 70,000+ user accounts to production. Data Engineer at Luno and co-founder of the software studio Exos.";

/**
 * Organizations referenced by the Person graph. Kept inline (not separate
 * @id nodes) for a compact, self-contained JSON-LD payload.
 */
const luno = {
  "@type": "Organization",
  name: "Luno",
};

const exos = {
  "@type": "Organization",
  name: "Exos",
  url: site.agency.url,
  description:
    "Two-person software studio that builds and maintains custom software for Argentine businesses.",
};

/**
 * The central Person node. This is what AI engines read to answer
 * "who is Nicolas Cossu?" and "is Nicolas Cossu a data engineer?".
 */
export const personSchema = {
  "@type": "Person",
  "@id": `${SITE_URL}/#nicolas-cossu`,
  name: "Nicolás Cossu",
  alternateName: ["Nicolas Cossu", "Nicolás Alejandro Cossu", "Nicolas Alejandro Cossu"],
  jobTitle: ["Data Engineer", "Co-Founder & Software Engineer"],
  description:
    "Cloud and data engineer who designs AWS infrastructure with Terraform and builds the services and pipelines that run on it. Data Engineer at Luno and co-founder of Exos.",
  url: SITE_URL,
  image: `${SITE_URL}${site.photo}`,
  email: `mailto:${site.email}`,
  homeLocation: {
    "@type": "Place",
    name: "La Plata, Buenos Aires, Argentina",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "La Plata",
    addressRegion: "Buenos Aires",
    addressCountry: "AR",
  },
  nationality: {
    "@type": "Country",
    name: "Argentina",
  },
  knowsLanguage: [
    { "@type": "Language", name: "Spanish" },
    { "@type": "Language", name: "English" },
  ],
  worksFor: [luno, exos],
  affiliation: [luno, exos],
  knowsAbout: [...knowsAbout],
  hasOccupation: targetRoles.map((role) => ({
    "@type": "Occupation",
    name: role,
  })),
  alumniOf: [
    {
      "@type": "EducationalOrganization",
      name: "Escuela Técnica San Vicente de Paúl",
    },
  ],
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      name: "AWS Certified AI Business Strategist",
      credentialCategory: "certification",
      recognizedBy: { "@type": "Organization", name: "Amazon Web Services" },
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "AWS Certified Cloud Practitioner",
      credentialCategory: "certification",
      recognizedBy: { "@type": "Organization", name: "Amazon Web Services" },
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "CS50's Introduction to Programming with Python",
      credentialCategory: "certificate",
      recognizedBy: { "@type": "Organization", name: "Harvard University" },
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "CS50's Introduction to Databases with SQL",
      credentialCategory: "certificate",
      recognizedBy: { "@type": "Organization", name: "Harvard University" },
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "IBM Introduction to Data Science, Data Science Methodology, Tools for Data Science",
      credentialCategory: "certificate",
      recognizedBy: { "@type": "Organization", name: "IBM" },
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "Technical Secondary Diploma in Electronics",
      credentialCategory: "diploma",
      recognizedBy: {
        "@type": "Organization",
        name: "Escuela Técnica San Vicente de Paúl",
      },
    },
  ],
  sameAs: [site.links.linkedin, site.links.github, site.agency.url],
} as const;

/** WebSite node — enables sitelinks and ties pages to the Person. */
export const websiteSchema = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "Nicolas Cossu",
  description: defaultDescription,
  inLanguage: "en",
  author: { "@id": `${SITE_URL}/#nicolas-cossu` },
  publisher: { "@id": `${SITE_URL}/#nicolas-cossu` },
} as const;

/**
 * Builds the home ProfilePage graph: ProfilePage → Person → WebSite, plus an
 * ItemList of selected work so projects are individually discoverable.
 */
export function buildHomeGraph(projects: { title: string; summary: string; url?: string; slug: string }[]) {
  const profilePage = {
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/#profilepage`,
    url: SITE_URL,
    name: defaultTitle,
    description: defaultDescription,
    inLanguage: "en",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#nicolas-cossu` },
    mainEntity: { "@id": `${SITE_URL}/#nicolas-cossu` },
  };

  const workList = {
    "@type": "ItemList",
    "@id": `${SITE_URL}/#selected-work`,
    name: "Selected work by Nicolas Cossu",
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        name: p.title,
        description: p.summary,
        ...(p.url ? { url: p.url } : {}),
        creator: { "@id": `${SITE_URL}/#nicolas-cossu` },
      },
    })),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [websiteSchema, personSchema, profilePage, workList],
  };
}

/** Builds the /story page graph: a ProfilePage about the same Person. */
export function buildStoryGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      websiteSchema,
      personSchema,
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/story/#profilepage`,
        url: `${SITE_URL}/story/`,
        name: "Nicolas Cossu — Full History",
        description:
          "The long version of Nicolas Cossu's path: from Minecraft maps to designing the cloud infrastructure behind live systems.",
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#nicolas-cossu` },
        mainEntity: { "@id": `${SITE_URL}/#nicolas-cossu` },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Full History", item: `${SITE_URL}/story/` },
          ],
        },
      },
    ],
  };
}
