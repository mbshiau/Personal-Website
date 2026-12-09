import type { MediaItem } from "./types";

/**
 * Personality sections. All entries below are DRAFT templates.
 * For real covers, drop images in /public/images/... and set `art.image`.
 * Songs can link to Spotify with `href: "https://open.spotify.com/track/..."`.
 */

export const watching: MediaItem[] = [
  {
    id: "sample-show",
    title: "Show Title",
    creator: "Season 1",
    note: "A one-line reaction.",
    art: { from: "#2b6cb0", to: "#0c1e33", pattern: "stripes" },
    draft: true,
  },
];

export const reading: MediaItem[] = [
  {
    id: "sample-current-book",
    title: "Book Title",
    creator: "Author Name",
    note: "Halfway through. One line on how it's going.",
    art: { from: "#8a5a2b", to: "#2b1a0a", pattern: "plain" },
    draft: true,
  },
];

export const favoriteBooks: MediaItem[] = [
  {
    id: "sample-book-1",
    title: "Favorite Book",
    creator: "Author Name",
    note: "Why it stuck with you.",
    art: { from: "#3c8d7a", to: "#0d2a24", pattern: "rings", label: "I" },
    draft: true,
  },
  {
    id: "sample-book-2",
    title: "Another Favorite",
    creator: "Author Name",
    note: "Optional note.",
    art: { from: "#b0578d", to: "#331427", pattern: "wave", label: "II" },
    draft: true,
  },
];

export const songs: MediaItem[] = [
  {
    id: "sample-song-1",
    title: "Song Title",
    creator: "Artist",
    note: "Why it's on repeat.",
    href: "https://open.spotify.com",
    art: { from: "#e3b341", to: "#4d3807", pattern: "dots" },
    draft: true,
  },
  {
    id: "sample-song-2",
    title: "Another Song",
    creator: "Artist",
    art: { from: "#5a67d8", to: "#161a42", pattern: "grid" },
    draft: true,
  },
];
