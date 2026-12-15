import { discography as allAlbums } from "./discography";
import { friends as allFriends } from "./friends";
import { favoriteBooks, reading, songs, watching } from "./media";
import { popular as allPopular } from "./popular";
import { skills as allSkills } from "./skills";
import { spotifyTop } from "./spotify.generated";
import type { Drafty } from "./types";

export { profile } from "./profile";
export type * from "./types";

/** Drafts show in dev (or with VITE_SHOW_DRAFTS=true) and are hidden in production. */
export const showDrafts =
  import.meta.env.DEV || import.meta.env.VITE_SHOW_DRAFTS === "true";

const live = <T extends Drafty>(items: T[]) =>
  showDrafts ? items : items.filter((item) => !item.draft);


export const albums = allAlbums
  .map((album) => ({ ...album, entries: live(album.entries) }))
  .filter((album) => album.entries.length > 0);

export const current = { watching: live(watching), reading: live(reading) };
export const books = live(favoriteBooks);
/** Your Spotify top 5 when the deploy fetched it; otherwise the hand-picked songs. */
export const rotation = spotifyTop.length > 0 ? spotifyTop : live(songs);
export const friends = live(allFriends);
export const skills = live(allSkills).filter((g) => g.items.length > 0);

export const findAlbum = (id?: string) => albums.find((a) => a.id === id);

/** Popular rows, resolved to live songs. A row whose song is missing or a hidden draft is skipped. */
export const popular = allPopular.flatMap((ref) => {
  const album = albums.find((a) => a.id === ref.album);
  const entry = album?.entries.find((e) => e.id === ref.song);
  if (!album || !entry) {
    if (import.meta.env.DEV) console.warn(`popular.ts: no song "${ref.song}" in album "${ref.album}"`);
    return [];
  }
  return [{
    key: `${album.id}/${entry.id}`,
    to: `/album/${album.id}?track=${entry.id}`,
    title: entry.org ?? entry.title,
    subtitle: entry.role ?? entry.artist ?? album.title,
    dates: entry.dates,
    meta: ref.meta ?? album.title,
    art: entry.art ?? { ...album.art, label: undefined },
    draft: entry.draft,
  }];
});
