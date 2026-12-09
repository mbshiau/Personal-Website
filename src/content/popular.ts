import type { PopularItem } from "./types";

/**
 * "Popular" tracks: a quick read on who you are. Keep it to 3–5 strong entries.
 * These are DRAFT templates: replace the text, then delete `draft: true`.
 */
export const popular: PopularItem[] = [
  {
    id: "my-roman-empire",
    title: "My Roman Empire",
    subtitle: "Something I think about unusually often",
    meta: "Daily",
    art: { from: "#b8442c", to: "#3d0f08", pattern: "rings", label: "RE" },
    body: [
      "Write one to three short paragraphs here. What's the thing, and why does it keep pulling you back?",
      "A concrete detail or a small story works better than a summary.",
    ],
    draft: true,
  },
  {
    id: "direction-not-found",
    title: "404: Direction Not Found",
    subtitle: "A detour that ended up mattering",
    meta: "1 time",
    art: { from: "#3a3a3a", to: "#0e0e0e", pattern: "grid", label: "404" },
    body: ["What was the plan, what happened instead, and what did you take from it?"],
    draft: true,
  },
  {
    id: "a-hill-ill-die-on",
    title: "A Hill I'll Die On",
    subtitle: "An opinion I will defend at dinner",
    meta: "Non-negotiable",
    art: { from: "#4b5fd1", to: "#141a45", pattern: "wave", label: "HILL" },
    body: ["State the opinion in one sentence, then make the case."],
    draft: true,
  },
  {
    id: "side-quest",
    title: "Side Quest",
    subtitle: "A hobby or adventure nobody asked me to start",
    meta: "In progress",
    art: { from: "#d9a520", to: "#4a3404", pattern: "dots", label: "SQ" },
    body: ["What is it, how did it start, and where is it now?"],
    draft: true,
  },
];
