import type { SkillGroup } from "./types";

/** Skills shelf under Discography. Groups and chips show in this order. */
export const skills: SkillGroup[] = [
  { title: "Languages", items: ["Python", "TypeScript", "JavaScript", "Java", "C", "SQL", "R", "HTML/CSS"] },
  { title: "Frameworks & Backend", items: ["React", "Next.js", "Tailwind", "FastAPI", "SQLAlchemy"] },
  { title: "Data & Analytics", items: ["NumPy", "pandas", "SciPy", "Matplotlib", "scikit-learn", "BeautifulSoup"] },
  { title: "Tools", items: ["Git", "Docker", "PostgreSQL", "Playwright", "VS Code", "Visual Studio"] },
];
