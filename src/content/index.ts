import { discography as allAlbums } from "./discography";
import { friends as allFriends } from "./friends";
import { favoriteBooks, reading, songs, watching } from "./media";
import { popular as allPopular } from "./popular";
import type { Drafty } from "./types";

export { profile } from "./profile";
export type * from "./types";

/** Drafts show in dev (or with VITE_SHOW_DRAFTS=true) and are hidden in production. */
export const showDrafts =
  import.meta.env.DEV || import.meta.env.VITE_SHOW_DRAFTS === "true";

const live = <T extends Drafty>(items: T[]) =>
  showDrafts ? items : items.filter((item) => !item.draft);

export const popular = live(allPopular);

export const albums = allAlbums
  .map((album) => ({ ...album, entries: live(album.entries) }))
  .filter((album) => album.entries.length > 0);

export const current = { watching: live(watching), reading: live(reading) };
export const books = live(favoriteBooks);
export const rotation = live(songs);
export const friends = live(allFriends);

export const findAlbum = (id?: string) => albums.find((a) => a.id === id);
export const findPopular = (id?: string) => popular.find((p) => p.id === id);
