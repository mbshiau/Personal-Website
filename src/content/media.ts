import type { MediaItem } from "./types";

/**
 * Personality sections. Entries marked `draft: true` are templates hidden on the live site.
 * For real covers, drop images in /public/images/... and set `art.image`.
 * Songs can link to Spotify with `href: "https://open.spotify.com/track/..."`.
 */

export const watching: MediaItem[] = [
  {
    id: "visionquest",
    title: "VisionQuest",
    creator: "Marvel Television",
    // Placeholder art: drop a poster in /public/images/shows/ and set image.
    art: { from: "#c9a227", to: "#5a1f2b", pattern: "rings", label: "VQ" },
  },
];

export const reading: MediaItem[] = [
  {
    id: "enshittification",
    title: "Enshittification",
    creator: "Cory Doctorow",
    art: { image: "/images/books/enshittification.jpg", from: "#111111", to: "#2a2a2a" },
  },
];

// Covers from Open Library (openlibrary.org).
export const favoriteBooks: MediaItem[] = [
  {
    id: "severance",
    title: "Severance",
    creator: "Ling Ma",
    art: { image: "/images/books/severance.jpg", from: "#f7c7d3", to: "#c98a9b" },
  },
  {
    id: "yellowface",
    title: "Yellowface",
    creator: "R. F. Kuang",
    art: { image: "/images/books/yellowface.jpg", from: "#e8c70a", to: "#8a7406" },
  },
  {
    id: "the-picture-of-dorian-gray",
    title: "The Picture of Dorian Gray",
    creator: "Oscar Wilde",
    art: { image: "/images/books/dorian-gray.jpg", from: "#424132", to: "#1e1e16" },
  },
  {
    id: "sunrise-on-the-reaping",
    title: "Sunrise on the Reaping",
    creator: "Suzanne Collins",
    art: { image: "/images/books/sunrise-on-the-reaping.jpg", from: "#635160", to: "#2e1f2c" },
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
