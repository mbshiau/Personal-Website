import { useParams } from "react-router";
import { findAlbum, profile } from "../content";
import { useBar } from "../components/bar";
import { Cover } from "../components/Cover";
import { Eyebrow, Hero, PlayButton, TrackRow, useTitle } from "../components/ui";
import { NotFound } from "./NotFound";

export function AlbumPage() {
  const album = findAlbum(useParams().albumId);
  useTitle(album?.title);
  useBar({ title: album?.title, tint: album?.art.from, playTo: album ? `/album/${album.id}/${album.entries[0].id}` : undefined });
  if (!album) return <NotFound />;

  return (
    <>
      <Hero art={album.art}>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end">
          <div className="w-44 shrink-0 sm:w-56">
            <Cover art={album.art} alt={album.title} />
          </div>
          <div className="min-w-0">
            <Eyebrow>{album.kind}</Eyebrow>
            <h1 className="mt-1 text-4xl leading-none font-black tracking-tighter sm:text-6xl lg:text-7xl">{album.title}</h1>
            <p className="mt-4 max-w-2xl text-white/80">{album.description}</p>
            <p className="mt-2 text-sm text-white/70">
              <span className="font-bold text-white">{profile.name}</span> · {album.entries.length}{" "}
              {album.entries.length === 1 ? "track" : "tracks"}
            </p>
          </div>
        </div>
      </Hero>

      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mb-6">
          <PlayButton to={`/album/${album.id}/${album.entries[0].id}`} label={`Open ${album.entries[0].title}`} />
        </div>
        <div className="mb-2 hidden grid-cols-[1.5rem_1fr_auto] gap-4 border-b border-white/10 px-3 pb-2 text-sm text-muted sm:grid">
          <span className="text-right">#</span>
          <span>Title</span>
          <span>Dates</span>
        </div>
        <ol>
          {album.entries.map((e, i) => (
            <TrackRow
              key={e.id}
              to={`/album/${album.id}/${e.id}`}
              index={i + 1}
              art={e.art}
              title={e.title}
              subtitle={[e.org, e.role].filter(Boolean).join(" · ") || e.summary}
              meta={e.dates}
              draft={e.draft}
            />
          ))}
        </ol>
      </div>
    </>
  );
}
