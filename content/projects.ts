import type { Project } from "./types";

/**
 * Selected work. To add a project: copy the template at the bottom, fill it in,
 * drop a 4:3 image in /public/work, and it appears automatically. Without an
 * image the card falls back to a solid accent colour.
 *
 * `status` says exactly where each project stands: In production, Demo,
 * Paused, In development...
 *
 * Note: Luno work is covered as experience only (no client projects shown).
 */
export const projects: Project[] = [
  {
    slug: "cycling-store",
    title: "Cycling Store",
    category: "E-commerce",
    year: "2026",
    role: "Co-founder & engineer, with Exos",
    status: "In production",
    summary:
      "An online store for a cycling and fitness retailer: catalogue, stock, payments, shipping and returns.",
    description: [
      "The hard part is the edge cases: two people buying the last unit, a payment that lands after its reservation expired, the same payment event delivered twice. Amounts are calculated on the server, stock is reserved with concurrency control, and webhooks are idempotent, with reconciliation for late payments and refunds.",
    ],
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Redis", "Celery"],
    accent: "maroon",
    featured: true,
  },
  {
    slug: "exos",
    title: "Exos",
    category: "Software Studio",
    year: "2026",
    role: "Co-Founder & Software Engineer",
    status: "Active",
    summary:
      "The two-person studio I co-founded. We build and maintain custom software for Argentine businesses.",
    description: [
      "Online stores, management systems, websites, automations and AI integrations. We scope the problem with the owner, write the proposal, build it, deploy it and stay on for hosting and maintenance.",
    ],
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Redis", "Docker"],
    url: "https://exoscode.com",
    image: "/work/exos.webp",
    imageTone: "dark",
    accent: "noir",
    featured: true,
  },
  {
    slug: "capythemall",
    title: "CapyThemAll",
    category: "Personal Venture",
    year: "2026",
    role: "Founder & Engineer",
    status: "In development",
    summary:
      "Collectible 3D-printed capybaras, each with a QR adoption certificate and a virtual pet to look after.",
    description: [
      "Part physical product, part mobile app. The app covers registration, inventory, pet care, customisation and minigames. On the physical side, I am adapting the models to print in parts.",
    ],
    stack: ["React Native", "Expo", "NativeWind", "3D Printing"],
    url: "https://capythemall.com",
    image: "/work/capythemall.webp",
    imageTone: "light",
    accent: "maroon",
    featured: true,
  },
  {
    slug: "cortex-events",
    title: "Cortex Events",
    category: "Platform",
    year: "2026",
    role: "Project lead, architecture & development",
    status: "Paused",
    summary:
      "A platform for managing medical congresses, with separate experiences for industry, physicians and organisers.",
    description: [
      "Our first project, before Exos had a name. I worked on the scope, the estimate, the architecture and the build. It was paused before launch.",
    ],
    stack: ["Next.js", "FastAPI", "PostgreSQL", "AWS"],
    image: "/work/cortexevents.webp",
    imageTone: "dark",
    accent: "cherry",
    featured: false,
  },
  {
    slug: "ba-reviews",
    title: "British Airways Reviews",
    category: "Data Science",
    year: "2024",
    role: "Cleaning, exploratory analysis & visualisation",
    status: "Case study",
    summary:
      "Thousands of raw British Airways reviews, turned into a clean dataset and an interactive Tableau dashboard.",
    description: [
      "One of my earliest data projects: I cleaned and structured the raw review data, designed the schema, ran the exploratory analysis and built a Tableau dashboard with dynamic filters to make the patterns explorable. Today I'd approach plenty of it differently — but it's where the fundamentals clicked.",
      "An honest, foundational step from self-taught theory into hands-on practice.",
    ],
    stack: ["MySQL", "Python", "Pandas", "NumPy", "Tableau"],
    url: "https://github.com/nicolasAlejandroCossu/British-Airways",
    image: "/work/ba-reviews.webp",
    imageTone: "dark",
    accent: "cherry",
    featured: false,
  },

  // TEMPLATE: copy, uncomment and fill in to add a project.
  // {
  //   slug: "my-project",
  //   title: "My Project",
  //   category: "Platform",
  //   year: "2026",
  //   role: "Your role",
  //   status: "Live",
  //   summary: "One punchy line.",
  //   description: ["Paragraph one.", "Paragraph two."],
  //   stack: ["Tech", "Tech"],
  //   highlights: ["Outcome", "Outcome"],
  //   url: "https://...",
  //   image: "/work/my-project.png",
  //   accent: "cherry",
  //   featured: true,
  // },
];
