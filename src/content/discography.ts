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
    descriptionTitle: "Highlights",
    entries: [
      {
        id: "15-112-ta",
        title: "Fundamentals of Programming (15-112) Teaching Assistant",
        org: "CMU School of Computer Science",
        role: "15-112 Teaching Assistant",
        dates: "Aug 2026 – Present",
        location: "Pittsburgh, PA",
        summary: "I'm a TA for 15-112, CMU's Fundamentals of Programming course, teaching 500+ students in Python.\n\n Having taken this course as a high schooler through CMU's pre-college programs, I really enjoyed the the concepts and gained a lot of valuable skills. So to TA a course where many students are programming for the first time in hopes of giving them the same amazing experiences I enjoyed is truly a privilege.",
        highlights: [
          "Teach data structures, recursion, and object-oriented programming to 500+ students.",
          "Lead weekly recitations for 25+ students to reinforce course concepts.",
          "Facilitate hands-on labs, introducing AI concepts and tools through interactive, exploratory activities.",
          "Host office hours and small group sessions to help students with homework and prepare for quizzes.",
          "Evalauate and grade quizzes, exams, and projects, providing fair and construtive feedback",
          "Mentor 10+ students in developing their own personal projects"
        ],
        tools: ["Python", "Data structures", "Recursion", "Object-oriented programming", "Teaching & mentoring", "Communication"],
        links: [{ label: "15-112 course site", href: "https://www.cs.cmu.edu/~112/" }],
        art: { image: "/images/work/112-tas.jpg", from: "#2a6fd1", to: "#173a2a" },
      },
      {
        id: "epifocus",
        title: "Data and Software Engineering Intern",
        org: "EpiFocus LLC",
        role: "Data and Software Engineering Intern",
        dates: "May 2026 – Aug 2026",
        summary: "As an data/software engineer at EpiFocus, I helped manage and analyze their raw data from physicological mouse models. I built data pipelines and analysis tools to steer their research centering around how heart-rate variability can predict seizure events and reduce sudden death from epilepsy (SUDEP).",
        highlights: [
          "Engineered an ETL data pipeline to process and manage 50+ six-hour recordings from physiological mouse models.",
          "Automated physiological data processing: removing recording artifacts, extracting relationships, and organizing files.",
          "Developed an ECG analysis tool that detects 230,000+ heartbeats per recording and calculates heart rate variability metrics.",
          "Scaled the analysis to batch process 30+ epilepsy mouse models, generating CSV reports and time-series visualizations to identify autonomic dysfunction during seizures.",
          "Expanded and combined the heart rate variability analysis with respiratory rate variability to model epileptic events",
        ],
        // Skills drawn from the resume bullets; add the libraries you used (e.g. Python, pandas, SciPy).
        tools: ["Python", "NumPy", "Pandas", "Scipy", "Matplotlib", "ETL pipelines", "Time-series visualization"],
        links: [{ label: "EpiFocus Website", href: "https://www.epifocus.org/" }],
        art: { image: "/images/work/epifocus.jpg", from: "#1f6a9a", to: "#0b2440" },
      },
      {
        id: "cmu-pre-college-ra",
        title: "Pre-College Resident Assistant",
        org: "CMU Pre-College",
        role: "Resident Assistant",
        dates: "Jun – Aug 2026",
        location: "Pittsburgh, PA",
        summary: "I was a Resident Assistant for Carnegie Mellon's Pre-College summer program.",
        highlights: [
          "Led a tennis club for Pre-College students, coordinating meetings and managing equipment.",
          "Planned and hosted weekly floor events to build community among residents.",
          "Ran nightly curfew check-ins for residents.",
          "Conducted scheduled building walkthroughs to check safety, security, and policy compliance.",
        ],
        tools: ["Crisis-Management", "Mediation", "Leadership", "Communication"],
        art: { image: "/images/work/cmu-precollege.jpg", from: "#2b3a8f", to: "#0e1433" },
      },
      {
        id: "varsity-tutors",
        title: "SAT & AP Calculus AB Tutor",
        org: "Varsity Tutors",
        role: "SAT & AP Calculus AB Tutor",
        dates: "Sep 2025 – Jul 2026",
        summary: "I tutored students in SAT prep and AP Calculus AB through Varsity Tutors.",
        highlights: [
          "Tutored 10+ high school students in SAT Math, SAT Reading, and AP Calculus AB.",
          "Designed custom worksheets targeting specific SAT topics.",
          "Maintained a 5/5 star rating across 150+ sessions",
        ],
        tools: ["SAT prep", "AP Calculus AB", "Tutoring"],
        art: { image: "/images/work/varsity-tutors.jpg", from: "#7a9a1a", to: "#2a3308" },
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
    descriptionTitle: "Highlights",
    entries: [
      {
        id: "mclearn-lab",
        title: "AI for Intelligent Tutoring Systems",
        org: "McLearn Lab",
        artist: "Human-Computer Interaction Institute, CMU",
        role: "Research Assistant",
        dates: "May 2026 – Present",
        location: "Pittsburgh, PA",
        summary: "I wanted to combine my interests in teaching and data analysis, so I joined the McLearn Lab to work on the AI for Intelligent Tutoring Systems project! \n\n I evaluate how well LLM-supported Socratic tutoring works with K-12 students in teaching mathematics. Since manual labeling of conversations is inefficient, we are building LLM pipelines that can accurately analyze student-tutor conversations. \n\n So I worked with LLMS on two fronts: one was analyzing the conversations of LLM tutors and the other was developing the infrastructure needed for the \"LLM-as-a-judge\" approach in analyzing data.",
        highlights: [
          "Rigorously evaluated LLM-supported Socratic dialogue performance with K-12 students across 10+ dimensions.",
          "Modified and extended a multi-model LLM pipeline calling the OpenAI, Gemini, and Anthropic REST APIs to automatically code 700+ student-tutor conversations.",
          "Implemented and tested 5+ LLM workflows for coding conversations, evaluating them against baseline LLM-coded and human-coded data with metrics like Cohen's kappa.",
          "Diagnosed JSON parse errors in 13 of 432 API calls caused by responses truncated at the token limit, and fixed them by raising limits (verified on a 32-conversation subset).",
          "Built evaluation scripts to measure agreement, consistency, cost, and latency across workflows.",
        ],
        tools: ["Python", "OpenAI API", "Gemini API", "Anthropic API", "Cohen's kappa"],
        links: [{ label: "McLearn Lab", href: "https://www.cs.cmu.edu/~bmclaren/mclearnlab/" }],
        art: { image: "/images/research/its.jpg", from: "#1e7fd0", to: "#0a1a3a" },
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
    descriptionTitle: "Highlights",
    entries: [
      {
        id: "verifyvault",
        title: "VerifyVault",
        org: "VerifyVault",
        artist: "AI-powered political fact-checking",
        summary: "An AI-enhanced political fact-checking platform that detects claims and verifies them across 25+ curated sources.",
        // "Why I built it": write 2-3 sentences between the quotes. Add more
        // quoted strings, separated by commas, for extra paragraphs. Left empty, the card stays hidden.
        motivation: [
          "Regular, everyday people do not have the time to sit down and watch hours worth of debates and speeches, let alone keep track of what their politicians are saying. To resolve this, I developed VerifyVault, where users can input any form of political speech to see what their politicans are saying along with the sources that support/reject their claims.",
        ],
        highlights: [
          "Lets users fact-check political text, videos, and social media links through one unified AI analysis system.",
          "Improved retrieval relevance by 60× by fixing a bug that returned irrelevant sources for complex claims.",
          "Cut fact-checking latency by 4× by parallelizing claim analysis across multiple concurrent workers.",
        ],
        tools: ["Python", "TypeScript", "FastAPI", "React", "PostgreSQL"],
        links: [{ label: "GitHub", href: "https://github.com/mbshiau/VerifyVault" }],
        art: { image: "/images/projects/verifyvault.jpg", from: "#4a55d0", to: "#1c1f4a" },
      },
      {
        id: "midterm-forecast",
        title: "2026 Midterm Election Forecasting Model",
        org: "2026 Midterm Forecast",
        artist: "Election forecasting model",
        summary: "A full-stack forecasting model for the 2026 midterms, running 10,000 Monte Carlo simulations across 500+ races.",
        // "Why I built it": write 2-3 sentences between the quotes. Add more
        // quoted strings, separated by commas, for extra paragraphs. Left empty, the card stays hidden.
        motivation: [
          "Inspired by Nate Silver's 538 model (rip) and VoteHub, I wanted to create my own projection model for the upcoming midterm elections. I added my own touches, like an information hub for each race, so users can see what's trending in each election and how that corresponds to changes in the model.",
        ],
        highlights: [
          "Built resilient data pipelines that scrape 4 live data sources, with automated forecast updates twice a day.",
          "Wrote a 275+ test pytest suite to verify forecast accuracy, data reliability, and API consistency across edge cases and updates.",
          "Improved initial page load time by 48% by splitting the 878KB House district map out of the main app and loading it only when needed.",
        ],
        tools: ["Python", "TypeScript", "FastAPI", "PostgreSQL"],
        links: [{ label: "GitHub", href: "https://github.com/mbshiau/Midterms-26-Model" }],
        art: { image: "/images/projects/midterm-forecast.jpg", from: "#3d6fd6", to: "#7a2030" },
      },
    ],
  },
  {
    id: "cmu",
    title: "Life at CMU",
    kind: "Album",
    description: "One song per semester: classes, people, and everything in between.",
    art: { from: "#c41230", to: "#3b0510", pattern: "wave", label: "CMU" },
    detailStyle: "journal",
    // Each semester is a song. Write your reflection in `description`: one
    // quoted string per paragraph, separated by commas. Use curly quotes (“ ”)
    // or \" inside your text. Left empty, the page says "Reflection coming soon."
    entries: [
      {
        id: "fall-2025",
        title: "Fall 2025",
        artist: "new beginnings",
        dates: "Aug – Dec 2025",
        description: [
          "This was definitely my favorite semester so far at CMU — I had a great balance of school and social life. I sometimes felt like I had too much free time, but looking back, that gave me room to ease into college life, find my people, and explore clubs.",
        ],
        art: { image: "/images/cmu/fall-2025.jpg", from: "#c8693a", to: "#3a1a0c" },
      },
      {
        id: "spring-2026",
        title: "Spring 2026",
        artist: "snowed in",
        dates: "Jan – May 2026",
        description: [
          "This semester chewed me up and spit me out. I was constantly working on programming assignments for 122 and 150 and had little time for finding my own interests outside of academics.",
        ],
        art: { image: "/images/cmu/spring-2026.jpg", from: "#7a6a64", to: "#1e1a1a" },
      },
      {
        id: "fall-2026",
        title: "Fall 2026",
        artist: "lost in the haze",
        dates: "Aug – Dec 2026",
        description: [
          "I think the workload last semester prepared me for what I was about to face this semester. But somehow this semester still ended up being worse, in part because I was taking 59 units (compared to 48 my first semester and 44 my second semester) and TAing 112. Academically, mentally, and physically I hope I never have to experience another semester like this. But it showed me how much I can handle, and I'm proud I made it through.",
        ],
        art: { image: "/images/cmu/fall-2026.jpg", from: "#a2487a", to: "#2a1030" },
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
        id: "avis-budget-group",
        title: "Avis Budget Group",
        org: "Avis Budget Group",
        role: "AI Enablement Intern",
        dates: "Summer 2027",
        summary: "Joining Avis Budget Group as an AI Enablement Intern this summer.",
        art: { image: "/images/future/avis.jpg", from: "#c8102e", to: "#1a0508" },
      },
      {
        id: "social-ai-group",
        title: "Social AI Group",
        org: "Social AI Group",
        artist: "Human-Computer Interaction Institute, CMU",
        role: "Research Assistant",
        dates: "Jan 2027 – Present",
        summary: "I've been increasingly interested in how to apply AI to serve the interests of the people. I will be investigating how AI can help increase civic participation next semester.",
        art: { image: "/images/research/social-ai.jpg", from: "#7a3fd0", to: "#24104a" },
      },
      {
        id: "sample-goal",
        title: "Long-term Aspirations",
        summary: "A goal, a field you want to explore, or a skill you're building, and why.",
      },
    ],
  },
];
