import type { Album } from "./types";

/**
 * The discography: one album per major area. Each entry is a "song": on the album
 * page the song title is the company (`org`), the artist line is `artist` (or the
 * company), and the summary + highlights are the lyrics.
 * Albums whose entries are all drafts are hidden in production.
 * The sample entries below are DRAFT templates that show every available field.
 */
export const discography: Album[] = [
  {
    id: "work",
    title: "Work Experience",
    kind: "Album",
    description: "Internships and professional roles.",
    art: { from: "#1ed760", to: "#0a4a24", pattern: "stripes", label: "WORK" },
    entries: [
      {
        id: "sample-internship",
        title: "Software Engineering Intern",
        org: "Company Name",
        role: "Team / focus area",
        dates: "Summer 2026",
        location: "City, ST",
        summary: "One or two sentences on what the team does and what you owned.",
        highlights: [
          "Built X, which let Y do Z (add a number if you have one).",
          "Shipped or improved something concrete.",
          "Worked across teams on something worth mentioning.",
        ],
        sections: [
          { heading: "Context", body: ["Why the work existed and what problem it solved."] },
          { heading: "What I learned", body: ["One or two honest takeaways."] },
        ],
        tools: ["TypeScript", "React", "PostgreSQL"],
        links: [{ label: "Company site", href: "https://example.com" }],
        art: { from: "#e07a2e", to: "#5a2a08", pattern: "rings", label: "CO." },
        draft: true,
      },
      {
        id: "sample-role-2",
        title: "Data Science Intern",
        org: "Another Company",
        role: "Analytics team",
        dates: "Summer 2025",
        summary: "What the role was, in one line.",
        highlights: ["Something you analyzed or built.", "What it led to."],
        tools: ["Python", "SQL"],
        art: { from: "#2f80c9", to: "#0b2440", pattern: "grid", label: "AC" },
        draft: true,
      },
    ],
  },
  {
    id: "research",
    title: "Research",
    kind: "Album",
    description: "Research experiences and academic collaborations.",
    art: { from: "#6c4fd6", to: "#1c1240", pattern: "dots", label: "LAB" },
    entries: [
      {
        id: "sample-research",
        title: "Research Project Title",
        org: "Lab name, Carnegie Mellon University",
        role: "Undergraduate Researcher · Advisor: Prof. Name",
        dates: "2025 – Present",
        summary: "The research question in one sentence, and your part in it.",
        highlights: ["Method or experiment you ran.", "Result, finding, or artifact."],
        sections: [
          { heading: "Question", body: ["What were you trying to find out, and why does it matter?"] },
          { heading: "Approach", body: ["Methods, data, models, or experiments."] },
          { heading: "Results", body: ["What you found. Link the paper or poster if there is one."] },
        ],
        tools: ["Python", "PyTorch"],
        draft: true,
      },
    ],
  },
  {
    id: "projects",
    title: "Projects",
    kind: "Album",
    description: "Personal, academic, and technical projects.",
    art: { from: "#e0603a", to: "#4a160a", pattern: "grid", label: "BUILD" },
    entries: [
      {
        id: "sample-project",
        title: "Project Name",
        role: "Solo project",
        dates: "Fall 2026",
        summary: "What it is and who it's for, in one sentence.",
        highlights: ["The most interesting technical decision.", "A result: users, speed, accuracy, or a demo."],
        sections: [
          { heading: "Problem", body: ["What was broken, missing, or interesting?"] },
          { heading: "Architecture", body: ["How the pieces fit together. A diagram or screenshot helps."] },
          { heading: "Key decisions", body: ["Trade-offs you made and why."] },
          { heading: "Results", body: ["What happened, and what you'd do next."] },
        ],
        tools: ["React", "TypeScript"],
        links: [
          { label: "GitHub", href: "https://github.com" },
          { label: "Live demo", href: "https://example.com" },
        ],
        draft: true,
      },
      {
        id: "sample-project-2",
        title: "Another Project",
        role: "Team of 3 · Course project",
        dates: "Spring 2026",
        summary: "A smaller entry: just a summary, a couple of highlights, and a link is plenty.",
        highlights: ["What you built.", "What you'd improve next time."],
        tools: ["Python"],
        draft: true,
      },
    ],
  },
  {
    id: "cmu",
    title: "Life at CMU",
    kind: "Album",
    description: "University experiences, communities, and memorable moments.",
    art: { from: "#c41230", to: "#3b0510", pattern: "wave", label: "CMU" },
    entries: [
      {
        id: "sample-club",
        title: "Club or Community",
        role: "Member → Officer",
        dates: "2024 – Present",
        summary: "What the group is and what you do there.",
        draft: true,
      },
    ],
  },
  {
    id: "future",
    title: "Future",
    kind: "Upcoming release",
    description: "Goals, interests I want to explore, and what I'm working toward.",
    art: { from: "#2a2a2a", to: "#000000", pattern: "plain", label: "SOON" },
    entries: [
      {
        id: "sample-goal",
        title: "Something I'm working toward",
        summary: "A goal, a field you want to explore, or a skill you're building, and why.",
        draft: true,
      },
    ],
  },
];
