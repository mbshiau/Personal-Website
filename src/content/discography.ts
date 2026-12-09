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
    detailStyle: "overview",
    entries: [
      {
        id: "15-112-ta",
        title: "Fundamentals of Programming (15-112) Teaching Assistant",
        org: "CMU School of Computer Science",
        role: "15-112 Teaching Assistant",
        dates: "Aug 2026 – Present",
        location: "Pittsburgh, PA",
        summary: "I'm a TA for 15-112, CMU's Fundamentals of Programming course, teaching 500+ students in Python.",
        highlights: [
          "Teach data structures, recursion, and object-oriented programming to 500+ students.",
          "Lead weekly recitations for 25+ students to reinforce course concepts.",
          "Facilitate hands-on labs of 5 students, introducing AI concepts and tools through interactive, exploratory activities.",
          "Host office hours and small group sessions to help students with homework and prepare for quizzes.",
        ],
        tools: ["Python", "Data structures", "Recursion", "Object-oriented programming", "Teaching & mentoring", "Communication"],
        links: [{ label: "15-112 course site", href: "https://www.cs.cmu.edu/~112/" }],
        // Placeholder cover: replace with art.image when you have one.
        art: { from: "#c41230", to: "#3b0510", pattern: "grid", label: "112" },
      },
      {
        id: "epifocus",
        title: "Data and Software Engineering Intern",
        org: "EpiFocus LLC",
        role: "Data and Software Engineering Intern",
        dates: "May 2026 – Aug 2026",
        summary: "I built data pipelines and analysis tools for physiological recordings from epilepsy mouse models.",
        highlights: [
          "Engineered an ETL data pipeline to process and manage 50+ six-hour recordings from physiological mouse models.",
          "Automated physiological data processing: removing recording artifacts, extracting relationships, and organizing files.",
          "Developed an ECG analysis tool that detects 230,000+ heartbeats per recording and calculates heart rate variability metrics.",
          "Scaled the analysis to batch process 30+ epilepsy mouse models, generating CSV reports and time-series visualizations to identify autonomic dysfunction during seizures.",
        ],
        // Skills drawn from the resume bullets; add the libraries you used (e.g. Python, pandas, SciPy).
        tools: ["Python", "NumPy", "Pandas", "Scipy", "Matplotlib", "ETL pipelines", "Time-series visualization"],
        art: { from: "#2f80c9", to: "#0b2440", pattern: "wave", label: "EF" },
      },
      {
        id: "cmu-pre-college-ra",
        title: "Pre-College Resident Assistant",
        org: "CMU Pre-College",
        role: "Resident Assistant",
        dates: "Summer 2026",
        location: "Pittsburgh, PA",
        summary: "I was a Resident Assistant for Carnegie Mellon's Pre-College summer program.",
        // TODO: add 2–4 bullets for the Description card, e.g. how many students, what you ran.
        highlights: [],
        tools: ["Mentorship", "Leadership", "Communication"],
        art: { from: "#b8892b", to: "#3a2a08", pattern: "stripes", label: "PRE" },
      },
      {
        id: "varsity-tutors",
        title: "SAT & AP Calculus AB Tutor",
        org: "Varsity Tutors",
        role: "SAT & AP Calculus AB Tutor",
        dates: "Sep 2025 – Jul 2026",
        summary: "I tutored students in SAT prep and AP Calculus AB through Varsity Tutors.",
        // TODO: add 2–4 bullets for the Description card, e.g. number of students, score improvements.
        highlights: [],
        tools: ["SAT prep", "AP Calculus AB", "Tutoring"],
        art: { from: "#2bb3a3", to: "#0a3a35", pattern: "dots", label: "VT" },
      },
    ],
  },
  {
    id: "research",
    title: "Research",
    kind: "Album",
    description: "Research experiences and academic collaborations.",
    art: { from: "#6c4fd6", to: "#1c1240", pattern: "dots", label: "LAB" },
    detailStyle: "overview",
    entries: [
      {
        id: "mclearn-lab",
        title: "AI for Intelligent Tutoring Systems",
        org: "McLearn Lab",
        artist: "Human-Computer Interaction Institute, CMU",
        role: "AI for Intelligent Tutoring Systems Research Assistant",
        dates: "May 2026 – Present",
        location: "Pittsburgh, PA",
        summary: "I evaluate how well LLM-supported Socratic tutoring works with K-12 students, and build the LLM pipelines that analyze student-tutor conversations.",
        highlights: [
          "Rigorously evaluated LLM-supported Socratic dialogue performance with K-12 students across 10+ dimensions.",
          "Modified and extended a multi-model LLM pipeline calling the OpenAI, Gemini, and Anthropic REST APIs to automatically code 700+ student-tutor conversations.",
          "Implemented and tested 5+ LLM workflows for coding conversations, evaluating them against baseline LLM-coded and human-coded data with metrics like Cohen's kappa.",
          "Diagnosed JSON parse errors in 13 of 432 API calls caused by responses truncated at the token limit, and fixed them by raising limits (verified on a 32-conversation subset).",
          "Built evaluation scripts to measure agreement, consistency, cost, and latency across workflows.",
        ],
        tools: ["Python", "OpenAI API", "Gemini API", "Anthropic API", "Cohen's kappa"],
        art: { from: "#7b5ce0", to: "#1c1240", pattern: "dots", label: "ITS" },
      },
    ],
  },
  {
    id: "projects",
    title: "Projects",
    kind: "Album",
    description: "Personal, academic, and technical projects.",
    art: { from: "#e0603a", to: "#4a160a", pattern: "grid", label: "BUILD" },
    detailStyle: "overview",
    entries: [
      {
        id: "verifyvault",
        title: "VerifyVault",
        org: "VerifyVault",
        artist: "AI-powered political fact-checking",
        summary: "An AI-powered political fact-checking platform that detects claims and verifies them across 25+ curated sources.",
        highlights: [
          "Lets users fact-check political text, videos, and social media links through one unified AI analysis system.",
          "Improved retrieval relevance by 60× by fixing a bug that returned irrelevant sources for complex claims.",
          "Cut fact-checking latency by 4× by parallelizing claim analysis across multiple concurrent workers.",
        ],
        tools: ["Python", "TypeScript", "FastAPI", "React", "PostgreSQL"],
        links: [{ label: "GitHub", href: "https://github.com/mbshiau/VerifyVault" }],
        art: { from: "#2e9e6a", to: "#0b2e1f", pattern: "rings", label: "VV" },
      },
      {
        id: "midterm-forecast",
        title: "2026 Midterm Election Forecasting Model",
        org: "2026 Midterm Forecast",
        artist: "Election forecasting model",
        summary: "A full-stack forecasting model for the 2026 midterms, running 10,000 Monte Carlo simulations across 500+ races.",
        highlights: [
          "Built resilient data pipelines that scrape 4 live data sources, with automated forecast updates twice a day.",
          "Wrote a 275+ test pytest suite to verify forecast accuracy, data reliability, and API consistency across edge cases and updates.",
          "Improved initial page load time by 48% by splitting the 878KB House district map out of the main app and loading it only when needed.",
        ],
        tools: ["Python", "TypeScript", "FastAPI", "PostgreSQL"],
        links: [{ label: "GitHub", href: "https://github.com/mbshiau/Midterms-26-Model" }],
        art: { from: "#3b5bdb", to: "#a61e4d", pattern: "stripes", label: "2026" },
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
