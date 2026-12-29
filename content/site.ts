/**
 * Single source of truth for identity, copy and links.
 * Update values here and they propagate across every section.
 */
export const site = {
  name: "Nicolás Cossu",
  role: "Cloud & Platform Engineer",

  // Hero tagline: one concrete line on what you build.
  tagline: "Cloud infrastructure and data systems for unpredictable demand.",
  heroStatement:
    "I design AWS infrastructure and build the services that connect applications and data.",

  location: "La Plata, Argentina",
  available: true,
  availabilityNote:
    "Open to cloud, platform and data engineering roles, working remotely from Argentina.",

  email: "nicolas.cossu2006@gmail.com",
  links: {
    email: "mailto:nicolas.cossu2006@gmail.com",
    linkedin: "https://www.linkedin.com/in/nicolas-cossu",
    github: "https://github.com/nicolasAlejandroCossu",
    agency: "https://exoscode.com",
  },

  agency: {
    name: "Exos",
    role: "Co-Founder",
    url: "https://exoscode.com",
  },

  // Drop the PDF in /public with this exact name to enable the download.
  cv: "/Nicolas-Cossu-CV.pdf",

  // Drop /public/profile.jpg, then set this to "/profile.jpg" to show your portrait.
  photo: "/profile.webp",
} as const;

// The focus beat after the hero: two sides converge into the role.
export const focus = {
  eyebrow: "What I do",
  left: "Cloud Infrastructure",
  right: "Data Systems",
  // `termAccent` renders in italic cherry after `term`.
  term: "Cloud & Platform",
  termAccent: "Engineer",
  lines: [
    "I design around how a system is really used: when traffic arrives, what can fail, and who has to operate it.",
    "Then I build the services and pipelines that run on it, working directly with the teams that depend on them.",
  ],
  // Three pillars of the role (rendered as a clean trio, no math symbols).
  pillars: ["AWS & Terraform", "Airflow & dbt", "Python & PostgreSQL"],
} as const;

export const nav = [
  { label: "About", target: "#about" },
  { label: "Experience", target: "#experience" },
  { label: "Work", target: "#work" },
  { label: "Capabilities", target: "#capabilities" },
  { label: "Contact", target: "#contact" },
] as const;
