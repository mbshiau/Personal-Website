import { Link, useParams } from "react-router";
import { findAlbum } from "../content";
import { useBar } from "../components/bar";
import { Cover } from "../components/Cover";
import { ArrowUpRight } from "../components/Icons";
import { DraftBadge, Eyebrow, Hero, useTitle } from "../components/ui";
import { NotFound } from "./NotFound";

export function EntryPage() {
  const { albumId, entryId } = useParams();
  const album = findAlbum(albumId);
  const index = album?.entries.findIndex((e) => e.id === entryId) ?? -1;
  const entry = album?.entries[index];
  useTitle(entry?.title);
  useBar({ title: entry?.title, tint: (entry?.art ?? album?.art)?.from });
  if (!album || !entry) return <NotFound />;

  const art = entry.art ?? album.art;
  const next = album.entries[index + 1];
  const prev = album.entries[index - 1];
  const meta = [entry.org, entry.dates, entry.location].filter(Boolean);

  return (
    <>
      <Hero art={art}>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end">
          <div className="w-36 shrink-0 sm:w-48">
            <Cover art={art} alt={entry.title} />
          </div>
          <div className="min-w-0">
            <Eyebrow>
              Track {index + 1} ·{" "}
              <Link to={`/album/${album.id}`} className="hover:underline">{album.title}</Link>
            </Eyebrow>
            <h1 className="mt-1 text-4xl leading-tight font-black tracking-tight sm:text-5xl lg:text-6xl">
              {entry.title}
              <DraftBadge show={entry.draft} />
            </h1>
            {entry.role && <p className="mt-3 text-lg font-semibold text-white/90">{entry.role}</p>}
            {meta.length > 0 && <p className="mt-1 text-sm text-white/70">{meta.join(" · ")}</p>}
          </div>
        </div>
      </Hero>

      <article className="mx-auto max-w-3xl space-y-10 px-4 sm:px-8">
        <p className="text-xl leading-relaxed text-white/90">{entry.summary}</p>

        {entry.highlights && entry.highlights.length > 0 && (
          <section>
            <h2 className="mb-3 text-xl font-bold">Highlights</h2>
            <ul className="space-y-2">
              {entry.highlights.map((h, i) => (
                <li key={i} className="flex gap-3 text-white/85">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {entry.sections?.map((s) => (
          <section key={s.heading}>
            <h2 className="mb-3 text-xl font-bold">{s.heading}</h2>
            <div className="space-y-3 leading-relaxed text-white/80">
              {s.body.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </section>
        ))}

        {entry.images && entry.images.length > 0 && (
          <section className="grid gap-4 sm:grid-cols-2">
            {entry.images.map((img) => (
              <figure key={img.src}>
                <img src={img.src} alt={img.alt} loading="lazy" decoding="async" className="w-full rounded-lg" />
                {img.caption && <figcaption className="mt-2 text-sm text-muted">{img.caption}</figcaption>}
              </figure>
            ))}
          </section>
        )}

        {entry.tools && entry.tools.length > 0 && (
          <section>
            <h2 className="mb-3 text-xl font-bold">Tools & methods</h2>
            <ul className="flex flex-wrap gap-2">
              {entry.tools.map((t) => (
                <li key={t} className="rounded-full bg-elevated px-3 py-1 text-sm font-medium text-white/90">{t}</li>
              ))}
            </ul>
          </section>
        )}

        {entry.links && entry.links.length > 0 && (
          <section className="flex flex-wrap gap-3">
            {entry.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-sm font-bold text-black transition hover:scale-[1.03]"
              >
                {l.label} <ArrowUpRight className="h-4 w-4" />
              </a>
            ))}
          </section>
        )}

        <nav aria-label="More from this album" className="flex justify-between gap-4 border-t border-white/10 pt-6 text-sm">
          {prev ? (
            <Link to={`/album/${album.id}/${prev.id}`} className="text-muted hover:text-white">← {prev.title}</Link>
          ) : (
            <Link to={`/album/${album.id}`} className="text-muted hover:text-white">← All of {album.title}</Link>
          )}
          {next && (
            <Link to={`/album/${album.id}/${next.id}`} className="text-right text-muted hover:text-white">{next.title} →</Link>
          )}
        </nav>
      </article>
    </>
  );
}
