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
  {
    id: "they-both-die-at-the-end",
    title: "They Both Die at the End",
    creator: "Adam Silvera",
    art: { image: "/images/books/they-both-die-at-the-end.jpg", from: "#1f3fbf", to: "#0b1240" },
  },
];

// Artwork via the iTunes Search API. Links open a Spotify search; swap in the
// exact track link (Share → Copy Song Link in Spotify) if you like.
export const songs: MediaItem[] = [
  {
    id: "my-body-isnt-ready",
    title: "My Body Isn't Ready",
    creator: "sombr",
    href: "https://open.spotify.com/search/My%20Body%20Isn't%20Ready%20sombr",
    art: { image: "/images/songs/my-body-isnt-ready.jpg", from: "#929088", to: "#4a4844" },
  },
  {
    id: "housewife",
    title: "Housewife",
    creator: "Tate McRae",
    href: "https://open.spotify.com/search/Housewife%20Tate%20McRae",
    art: { image: "/images/songs/housewife.jpg", from: "#875b4c", to: "#3a2a1e" },
  },
  {
    id: "ultraviolence",
    title: "Ultraviolence",
    creator: "Lana Del Rey",
    href: "https://open.spotify.com/search/Ultraviolence%20Lana%20Del%20Rey",
    art: { image: "/images/songs/ultraviolence.jpg", from: "#3b3b3d", to: "#1a1a1b" },
  },
  {
    id: "the-best",
    title: "The Best",
    creator: "Conan Gray",
    href: "https://open.spotify.com/search/The%20Best%20Conan%20Gray",
    art: { image: "/images/songs/the-best.jpg", from: "#073045", to: "#071d2b" },
  },
  {
    id: "freudian",
    title: "Freudian",
    creator: "Daniel Caesar",
    href: "https://open.spotify.com/search/Freudian%20Daniel%20Caesar",
    art: { image: "/images/songs/freudian.jpg", from: "#7f97a3", to: "#3a3b39" },
  },
];
