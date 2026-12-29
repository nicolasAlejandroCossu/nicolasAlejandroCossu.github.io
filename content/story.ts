import type { StoryChapter } from "./types";

/**
 * The long-read. Honest, first-person tone, from Nicolas's real history.
 * `depth` (0 to 1) decides whether a chapter sits in the light or dark half of
 * the palette. Add `image` (drop the file in /public/story) for real photos.
 */
export const story: StoryChapter[] = [
  {
    index: "01",
    year: "2013",
    kicker: "The Origin",
    headline: "It started with a game.",
    paragraphs: [
      "I was a kid when Minecraft taught me I could build. I started messing with command blocks, then spent most of my time making maps and releasing them for the community to play.",
      "They were never hits, a few dozen downloads at most. But watching people I would never meet actually play something I had made did something to me. That feeling, that other people could use and enjoy the things I built, is the whole reason I never stopped.",
    ],
    quote:
      "A few dozen downloads, from strangers, playing something I made. That was enough to hook me.",
    motif: "grass",
    depth: 0,
  },
  {
    index: "02",
    year: "2019",
    kicker: "Exploration",
    headline: "I built a lot of things that went nowhere.",
    paragraphs: [
      "In 2019 I started a technical secondary school. The first thing I built was an ecommerce site with friends. I helped get it going, then walked away when it started heading somewhere I didn't want my name on. It was the first time I chose principles over a shortcut, and I would make the same call again.",
      "So I built for myself instead. A calculator for the automotive workshop at school, made in Unity with C#, learned from YouTube at night. Automotive was never my thing, so I quietly steered the assignment toward the part I loved: the code.",
      "Then came games. Procedural worlds from noise maps, inventory and building systems, simple Unity interfaces, even local and online multiplayer over Steam, which taught me how servers and clients stay in sync. None of them officially shipped, but my friends and I played them for hours, and that was the point. I loved building them, long before I could see a career in it.",
    ],
    quote: "None of them officially shipped. My friends and I played them for hours anyway.",
    depth: 0.1,
  },
  {
    index: "03",
    year: "2023",
    kicker: "The Niche",
    headline: "I found data. Then I got it wrong.",
    paragraphs: [
      "By my fifth year I went looking on my own and found the data world. I read everything I could on the difference between data engineering, data science and analytics, what the market actually needed, and what pulled at me. I chose a mix: data science for the math and code I loved, with the storytelling and dashboards of analytics on top.",
      "I started studying for real. Harvard's CS50P and CS50SQL, then IBM's data science track. And here is the mistake I still think about: I obsessed over tools, models, benchmarks and syntax instead of the concepts underneath. I went in circles for months, frustrated, with no clear path.",
      "All of it on top of an electronics degree that ran me into the ground. The long nights taught me something the courses couldn't: how to keep going when it stops being fun.",
    ],
    quote: "I chased the tools and lost the plot. That cost me months.",
    aside: {
      label: "The lesson",
      text: "Tools are interchangeable. Concepts aren't. I just didn't know it yet.",
    },
    depth: 0.26,
  },
  {
    index: "04",
    year: "2024",
    kicker: "Learning to Lead",
    headline: "A planter taught me I couldn't do it alone.",
    paragraphs: [
      "In my sixth year the school entered a national innovation competition. I led a team to build a smart modular planter: an ESP32, sensors and actuators regulating temperature, humidity, irrigation and indoor light, all traceable from a mobile app wired to Firebase.",
      "We placed well, but we didn't win. The real prize was the lesson. I couldn't carry everything myself. I had to find what each person was good at, hand them real ownership, set clear deadlines, and trust the process.",
      "The next year I put that to work at the Siemens LOGO! national competition, this time purely as the lead. Roles from day one, timelines and budgets in Notion, clean documentation, decisions made and everyone's context kept. I took only the data infrastructure: MQTT, APIs, a documented Postgres schema. We got much further than the year before, and I had barely written the most code on the team.",
    ],
    quote: "The year before, I did everything myself. This time I led. We went much further.",
    depth: 0.42,
  },
  {
    index: "05",
    year: "2025",
    kicker: "The Break",
    headline: "Someone took a chance on me.",
    paragraphs: [
      "Somewhere in there I started leaving a trail: LinkedIn, GitHub, a first portfolio. Certificates, projects, things I was learning out loud. That trail reached a former teacher of mine who now worked in the industry. We kept in touch, with advice and encouragement every few months. Then one day I heard there was a data engineering vacancy.",
      "I pivoted hard, and this time I studied differently. Not the trendiest tool, but the concept under it. Not 'I use Snowflake because everyone does', but what a data warehouse really is, why it exists, when not to use it, and where it fits. Once the concept was clear, the tools were just interchangeable details. That shift is what took me far, fast.",
      "Then came the technical interview, a long conversation about what I knew and what I didn't. In April 2025, still finishing school, I started at Wollen Labs, the company now called Luno. After years of wandering and doubting myself, it felt almost unreal.",
    ],
    quote: "Stop chasing tools. Understand the problem underneath. That changed everything.",
    aside: {
      label: "The redemption",
      text: "The concepts I'd skipped in data science became the exact reason I moved fast in data engineering.",
    },
    depth: 0.58,
  },
  {
    index: "06",
    year: "2025",
    kicker: "The Deep End",
    headline: "Straight into systems that mattered.",
    paragraphs: [
      "They gave me real trust and real scope, with two senior engineers I owe a lot watching over the work. I built APIs, ran ETL pipelines, and worked across Airflow, Snowflake and AWS, learning what security and scale actually demand.",
      "The hardest thing I did was a migration. More than 70,000 user accounts trapped in a legacy database: broken relations, missing data, barely any documentation, years of other people's decisions tangled together. I wrote parsing scripts, fallbacks and automatic backups, and ran it all in one long execution. It worked.",
      "Taking something broken and undocumented and turning it into something clean is patient, unglamorous work. I could only do it because of the data science and exploratory analysis I had taught myself years earlier. None of it was wasted.",
    ],
    quote: "70,000 users. One long run. Broken data turned clean. It held.",
    depth: 0.7,
  },
  {
    index: "07",
    year: "Late 2025",
    kicker: "The Send-off",
    headline: "Then it all arrived at once.",
    paragraphs: [
      "By the end of 2025 everything landed in the same stretch. My work at Luno became permanent and full-time. I finished the electronics degree as the best performing student in the entire school. And I crossed the line I had been walking toward for years: from student to professional.",
    ],
    highlights: ["Top of the institution", "Flag-bearer", "9.45 GPA", "Full-time at Luno"],
    depth: 0.82,
  },
  {
    index: "08",
    year: "2026",
    kicker: "Exos",
    headline: "I stopped just writing code.",
    paragraphs: [
      "In 2026 my scope at Luno kept growing: planning infrastructure, writing proposals, sitting in technical calls with clients. I went from closing tickets to explaining why a system should be built one way and not another.",
      "On the side, a close friend and I founded Exos, a small studio building software for Argentine businesses. Our first big build was Cortex Events: a platform for medical congresses, with three connected systems and a landing page for three completely different audiences.",
      "It also forced me to face something. I always told myself I wasn't creative, that I couldn't do design or frontend. It turned out that was just fear. I took on the frontend: brand identity, and a distinct voice and value for doctors, organizers and industry. With fundamentals, a clear structure and a lot of help from AI, two of us built something I would have sworn needed a whole studio.",
    ],
    quote: "I thought I wasn't creative. It was just fear.",
    aside: {
      label: "Not everything went smooth",
      text: "The project was paused before launch. We learned to agree on scope and terms earlier.",
    },
    depth: 0.92,
  },
  {
    index: "09",
    year: "Today",
    kicker: "Now",
    headline: "I'm not just a data engineer anymore.",
    paragraphs: [
      "These days most of my work is infrastructure. At Luno I led the redesign of the AWS environment behind a live-event platform, where the traffic doesn't build up gently: an event starts and everyone arrives at once.",
      "We tested it in staging with simulated load, failures and recoveries. The lesson I kept is that for that kind of peak, capacity you planned ahead beats capacity that reacts. I like that part of the job, finding where something breaks before a user does.",
      "I'm still building. Exos, and the businesses we work with. CapyThemAll, my own mix of collectible figures and a mobile pet game. And I'm deliberately growing the parts that aren't code: leadership, estimation, the way I communicate. I have a lot left to learn, and that is the best part.",
    ],
    quote: "Same instinct as the maps I made as a kid. Much bigger stakes.",
    depth: 1,
  },
];

/**
 * Closing reflection. Edit freely.
 */
export const storyReflection = {
  kicker: "What I actually believe",
  lines: [
    "I have the certificates. They opened doors. But they are not where any of this came from.",
    "It came from a kid who wanted his friends to have something to play, and never stopped wanting to build things people actually use.",
    "Especially now, with AI, the scarce part was never the syntax. It is the wanting: the curiosity, the creativity, and the will to turn a real problem into something that works.",
    "That is the part I am betting my career on.",
  ],
} as const;
