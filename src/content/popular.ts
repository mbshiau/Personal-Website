import type { PopularItem } from "./types";

/**
 * "Popular": shortcuts to songs in your discography, in this order. Each one
 * names an album id and a song id from discography.ts. Clicking a row opens
 * that song on its album page.
 */
export const popular: PopularItem[] = [
  { album: "work", song: "epifocus" },
  { album: "research", song: "mclearn-lab" },
  { album: "work", song: "15-112-ta" },
  { album: "projects", song: "verifyvault" },
  { album: "future", song: "sample-goal" },
];
