/**
 * Content model for the whole site. Every section reads from src/content/*,
 * so adding a project, book, or song never requires touching components.
 *
 * Anything marked `draft: true` shows in `npm run dev` (with a DRAFT badge)
 * but is left out of production builds. Remove the flag once it's real.
 */

/** Generated album-style artwork. Pass `image` to use a real picture instead. */
export interface Art {
  /** Path under /public (e.g. "/images/books/dune.jpg") or a full URL. */
  image?: string;
  /** Gradient colors used when there's no image (and as the page tint). */
  from: string;
  to: string;
  pattern?: "grid" | "rings" | "stripes" | "wave" | "dots" | "plain";
  /** Big text printed on the generated cover. */
  label?: string;
}

export interface ExternalLink {
  label: string;
  href: string;
}

export interface Drafty {
  draft?: boolean;
}

export interface Profile {
  name: string;
  /** Small badge above the name, like a "verified artist" check. */
  badge: string;
  /** The "monthly listeners" line under the name. */
  stat: string;
  /** 2–3 conversational sentences. */
  bio: string[];
  /** Gradient tint under the header. With a photo, pick colors sampled from it. */
  hero: Art;
  /** Full-bleed header photo, like an artist banner. Replaces the avatar circle. */
  photo?: {
    src: string;
    srcSet?: string;
    alt: string;
    /** CSS object-position on desktop, e.g. "center 40%". */
    position?: string;
    /** CSS object-position on phones; keep yourself in frame when the sides get cropped. */
    mobilePosition?: string;
    /** Show the photo in black and white (the tint band turns neutral gray too). */
    grayscale?: boolean;
  };
  /** Optional portrait shown in the header circle (used when there's no photo). */
  avatar?: string;
  links: {
    kind: "github" | "linkedin" | "email" | "resume" | "website";
    label: string;
    href: string;
  }[];
}

export interface PopularItem {
  /** Album id from discography.ts, e.g. "work". */
  album: string;
  /** Song (entry) id inside that album, e.g. "epifocus". */
  song: string;
  /** Optional right-hand column; defaults to the album title. */
  meta?: string;
}

/**
 * One "song" in an album. On the album page the song title is `org` (falls back
 * to `title`), the artist line is `artist` (falls back to `org`), and `summary`
 * plus `highlights` are shown as the lyrics.
 */
export interface Entry extends Drafty {
  id: string;
  title: string;
  role?: string;
  /** Company, lab, or organization. Shown as the song title. */
  org?: string;
  /** Artist line under the song title. Defaults to `org`. */
  artist?: string;
  dates?: string;
  location?: string;
  /** One or two sentences: the Overview card, or the first lyric. Optional for "journal" albums. */
  summary?: string;
  /** Bullet points: what you built, found, or contributed. */
  highlights?: string[];
  /** "Why I built it": paragraphs shown between Overview and Description. Optional. */
  motivation?: string[];
  /** Paragraphs for the Description card ("overview" albums) or the Reflection card ("journal" albums). */
  description?: string[];
  /** Free-form sections: Context, Architecture, Results, Lessons… */
  sections?: { heading: string; body: string[] }[];
  tools?: string[];
  links?: ExternalLink[];
  images?: { src: string; alt: string; caption?: string }[];
  /** Optional per-entry artwork; falls back to the album's. */
  art?: Art;
}

export interface Album {
  id: string;
  title: string;
  /** Short line under the cover, like "Album · 2025". */
  kind: string;
  description: string;
  art: Art;
  /**
   * How each song's details read on the album page:
   * "lyrics" (default): summary + highlights as big lyric lines.
   * "overview": an Overview card (summary) and a Description card
   * (`description` paragraphs, then highlights as bullets).
   */
  detailStyle?: "lyrics" | "overview" | "journal";
  /** Heading for the Description card on "overview" albums. Defaults to "Description". */
  descriptionTitle?: string;
  entries: Entry[];
}

export interface MediaItem extends Drafty {
  id: string;
  title: string;
  creator: string;
  note?: string;
  href?: string;
  art: Art;
}

export interface Friend extends Drafty {
  id: string;
  name: string;
  /** Their website. */
  href: string;
  /** Square photo; shown as a circle. */
  photo: string;
  /** Line under the name. Defaults to "Artist". */
  caption?: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
  draft?: boolean;
}
