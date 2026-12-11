import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import { findAlbum, profile, type Album, type Entry } from "../content";
import { useBar } from "../components/bar";
import { Cover } from "../components/Cover";
import { ArrowUpRight, BackIcon } from "../components/Icons";
import { DraftBadge, useTitle } from "../components/ui";
import { NotFound } from "./NotFound";
import { asset } from "../lib/asset";

/** How an entry reads as a song: company as the title, company (or `artist`) as the artist. */
const songTitle = (e: Entry) => e.org ?? e.title;
const songArtist = (e: Entry) => e.artist ?? e.org ?? profile.name;
/** The artist line, or undefined when it would just repeat the song title. */
const artistLine = (e: Entry) => (songArtist(e) === songTitle(e) ? undefined : songArtist(e));
const songArt = (e: Entry, album: Album) => e.art ?? { ...album.art, label: undefined };

function Card({ title, action, children, style, className = "bg-elevated" }: {
  title: string; action?: ReactNode; children: ReactNode; style?: CSSProperties; className?: string;
}) {
  return (
    <section className={`rounded-2xl p-5 sm:p-6 ${className}`} style={style}>
      <div className="mb-4 flex items-center justify-between gap-4">
        <h3 className="text-lg font-bold">{title}</h3>
        {action}
      </div>
      {children}
    </section>
  );
}

/** Horizontally scrollable row of covers. The one snapped to the center is the active song. */
function CoverCarousel({ album, active, onActive }: { album: Album; active: number; onActive: (i: number) => void }) {
  const scroller = useRef<HTMLDivElement>(null);
  const settling = useRef(false);
  const fromScroll = useRef(false);
  const activeRef = useRef(active);
  activeRef.current = active;

  const scrollTo = useCallback((i: number, smooth = true) => {
    const el = scroller.current?.children[i] as HTMLElement | undefined;
    if (!el || !scroller.current) return;
    const box = scroller.current;
    settling.current = smooth;
    box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.clientWidth) / 2, behavior: smooth ? "smooth" : "auto" });
  }, []);

  // Bring the active cover to the center whenever it changes from outside the
  // scroller (arrows, keyboard, "Up next", a shared ?track= link).
  const first = useRef(true);
  useEffect(() => {
    const box = scroller.current;
    const el = box?.children[active] as HTMLElement | undefined;
    if (!box || !el) return;
    if (fromScroll.current) {
      fromScroll.current = false; // the user scrolled here; don't fight them
      return;
    }
    const target = el.offsetLeft - (box.clientWidth - el.clientWidth) / 2;
    if (Math.abs(box.scrollLeft - target) > 4) scrollTo(active, !first.current);
    first.current = false;
  }, [active, scrollTo]);

  // Whichever cover is closest to the center becomes active.
  useEffect(() => {
    const box = scroller.current;
    if (!box) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const center = box.scrollLeft + box.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      Array.from(box.children).forEach((c, i) => {
        const el = c as HTMLElement;
        const d = Math.abs(el.offsetLeft + el.clientWidth / 2 - center);
        if (d < bestDist) { bestDist = d; best = i; }
      });
      if (bestDist < 8) settling.current = false;
      if (!settling.current && best !== activeRef.current) {
        fromScroll.current = true;
        onActive(best);
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(measure); };
    box.addEventListener("scroll", onScroll, { passive: true });
    return () => { box.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [onActive]);

  const go = (i: number) => onActive(Math.max(0, Math.min(album.entries.length - 1, i)));

  return (
    <div className="relative" role="region" aria-roledescription="carousel" aria-label={`${album.title} songs`}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); go(active + 1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); go(active - 1); }
      }}
    >
      <div
        ref={scroller}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-[calc(50%-min(36vw,190px))] pt-4 pb-12 -mt-4 -mb-10 [scrollbar-width:none] sm:gap-6 [&::-webkit-scrollbar]:hidden"
      >
        {album.entries.map((e, i) => {
          const isActive = i === active;
          return (
            <button
              key={e.id}
              type="button"
              onClick={() => go(i)}
              aria-label={`${songTitle(e)}${isActive ? " (now showing)" : ""}`}
              aria-current={isActive ? "true" : undefined}
              className={`w-[min(72vw,380px)] shrink-0 snap-center rounded-xl transition duration-300 ${
                isActive ? "scale-100 opacity-100" : "scale-[0.88] opacity-45 hover:opacity-70"
              }`}
            >
              <Cover art={songArt(e, album)} alt="" className="!rounded-xl shadow-[0_16px_48px_rgba(0,0,0,0.55)]" />
            </button>
          );
        })}
      </div>

      {album.entries.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(active - 1)}
            disabled={active === 0}
            aria-label="Previous song"
            className="absolute top-1/2 left-2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-black/60 transition hover:bg-black/80 disabled:opacity-0 sm:grid"
          >
            <BackIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => go(active + 1)}
            disabled={active === album.entries.length - 1}
            aria-label="Next song"
            className="absolute top-1/2 right-2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-black/60 transition hover:bg-black/80 disabled:opacity-0 sm:grid"
          >
            <BackIcon className="h-5 w-5 rotate-180" />
          </button>
          <div className="mt-4 flex justify-center gap-1.5" aria-hidden="true">
            {album.entries.map((e, i) => (
              <span key={e.id} className={`h-1.5 rounded-full transition-all ${i === active ? "w-5 bg-white" : "w-1.5 bg-white/35"}`} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function SongDetails({ album, entry, index, onPick }: { album: Album; entry: Entry; index: number; onPick: (i: number) => void }) {
  const tint = songArt(entry, album).from;
  const lyrics = [entry.summary, ...(entry.highlights ?? [])].filter((l): l is string => Boolean(l));
  const tinted = { backgroundColor: `color-mix(in srgb, ${tint} 78%, #000)` };
  const next = album.entries[index + 1];
  const credits = [
    ["Role", entry.role],
    [entry.org ? "Organization" : undefined, entry.org],
    ["Dates", entry.dates],
    ["Location", entry.location],
  ].filter((c): c is [string, string] => Boolean(c[0] && c[1]));

  return (
    <div className="mx-auto mt-8 flex max-w-2xl flex-col gap-5">
      <div aria-live="polite">
        <h2 className="text-3xl leading-tight font-black tracking-tight sm:text-4xl">
          {songTitle(entry)}
          <DraftBadge show={entry.draft} />
        </h2>
        {artistLine(entry) && <p className="mt-1 text-lg text-white/70">{artistLine(entry)}</p>}
        {(entry.role || entry.dates || entry.location) && (
          <p className={`mt-1 ${artistLine(entry) ? "text-sm text-white/50" : "text-lg text-white/70"}`}>
            {[entry.role, entry.dates, entry.location].filter(Boolean).join(" · ")}
          </p>
        )}
      </div>

      {album.detailStyle === "journal" ? (
        <Card title="Reflection" className="" style={tinted}>
          {entry.description?.some((p) => p.trim()) ? (
            <div className="space-y-4 text-[1.05rem] leading-relaxed text-white/90">
              {entry.description.filter((p) => p.trim()).map((p, i) => <p key={i} className="whitespace-pre-line">{p}</p>)}
            </div>
          ) : (
            <p className="text-white/60">Reflection coming soon.</p>
          )}
        </Card>
      ) : album.detailStyle === "overview" ? (
        <>
          {entry.summary && (
            <Card title="Overview" className="" style={tinted}>
              <p className="text-xl leading-snug font-bold tracking-tight whitespace-pre-line sm:text-2xl">{entry.summary}</p>
            </Card>
          )}
          {entry.motivation?.some((p) => p.trim()) && (
            <Card title="Why I built it">
              <div className="space-y-3 leading-relaxed text-white/85">
                {entry.motivation.filter((p) => p.trim()).map((p, i) => <p key={i} className="whitespace-pre-line">{p}</p>)}
              </div>
            </Card>
          )}
          {(entry.description?.length || entry.highlights?.length) ? (
            <Card title={album.descriptionTitle ?? "Description"}>
              <div className="space-y-3 leading-relaxed text-white/85">
                {entry.description?.map((p, i) => <p key={i} className="whitespace-pre-line">{p}</p>)}
              </div>
              {entry.highlights && entry.highlights.length > 0 && (
                <ul className={`space-y-2.5 ${entry.description?.length ? "mt-4" : ""}`}>
                  {entry.highlights.map((h, i) => (
                    <li key={i} className="flex gap-3 text-white/85">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: tint }} aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          ) : null}
          {entry.tools && entry.tools.length > 0 && (
            <Card title="Skills">
              <ul className="flex flex-wrap gap-2">
                {entry.tools.map((t) => (
                  <li key={t} className="rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-medium">{t}</li>
                ))}
              </ul>
            </Card>
          )}
        </>
      ) : (
        <Card title="Lyrics" className="" style={tinted}>
          <div className="space-y-4 text-2xl leading-snug font-bold tracking-tight sm:text-[1.7rem]">
            {lyrics.map((line, i) => <p key={i} className="whitespace-pre-line">{line}</p>)}
          </div>
        </Card>
      )}

      {entry.sections?.map((s) => (
        <Card key={s.heading} title={s.heading}>
          <div className="space-y-3 leading-relaxed text-white/80">
            {s.body.map((p, i) => <p key={i} className="whitespace-pre-line">{p}</p>)}
          </div>
        </Card>
      ))}

      {entry.images && entry.images.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2">
          {entry.images.map((img) => (
            <figure key={img.src}>
              <img src={asset(img.src)} alt={img.alt} loading="lazy" decoding="async" className="w-full rounded-2xl" />
              {img.caption && <figcaption className="mt-2 text-sm text-muted">{img.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}

      {!album.detailStyle?.match(/^(overview|journal)$/) && (credits.length > 0 || (entry.tools && entry.tools.length > 0)) && (
        <Card title="Credits">
          <dl className="space-y-3">
            {credits.map(([k, v]) => (
              <div key={k}>
                <dt className="text-sm text-muted">{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          {entry.tools && entry.tools.length > 0 && (
            <>
              <p className="mt-4 mb-2 text-sm text-muted">Tools & methods</p>
              <ul className="flex flex-wrap gap-2">
                {entry.tools.map((t) => (
                  <li key={t} className="rounded-full bg-white/10 px-3 py-1 text-sm font-medium">{t}</li>
                ))}
              </ul>
            </>
          )}
        </Card>
      )}

      {entry.links && entry.links.length > 0 && (
        <div className="flex flex-wrap gap-3">
          {entry.links.map((l) => (
            <a key={l.href} href={asset(l.href)} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-sm font-bold text-black transition hover:scale-[1.03]">
              {l.label} <ArrowUpRight className="h-4 w-4" />
            </a>
          ))}
        </div>
      )}

      {next && (
        <Card title="Up next">
          <button type="button" onClick={() => onPick(index + 1)} className="-m-2 flex w-[calc(100%+1rem)] items-center gap-4 rounded-lg p-2 text-left transition hover:bg-white/10">
            <div className="w-16 shrink-0"><Cover art={songArt(next, album)} alt="" className="!rounded" /></div>
            <div className="min-w-0">
              <p className="truncate text-lg font-semibold">{songTitle(next)}</p>
              <p className="truncate text-muted">{artistLine(next) ?? next.role ?? next.dates}</p>
            </div>
          </button>
        </Card>
      )}
    </div>
  );
}

export function AlbumPage() {
  const album = findAlbum(useParams().albumId);
  const [params, setParams] = useSearchParams();
  const requested = album ? album.entries.findIndex((e) => e.id === params.get("track")) : -1;
  const [active, setActive] = useState(Math.max(0, requested));

  const entry = album?.entries[active];
  useTitle(album?.title);
  useBar({ title: album?.title, tint: entry ? songArt(entry, album!).from : undefined });

  // Keep ?track= in the URL in sync so each song is shareable.
  const onActive = useCallback((i: number) => setActive(i), []);
  useEffect(() => {
    if (!album || !entry) return;
    if (params.get("track") !== entry.id) setParams({ track: entry.id }, { replace: true, preventScrollReset: true });
  }, [album, entry, params, setParams]);

  if (!album || !entry) return <NotFound />;
  const tint = songArt(entry, album).from;

  return (
    <div className="relative isolate">
      {/* Background glow in the active song's color, like Spotify's Now Playing screen. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[900px] transition-colors duration-700"
        style={{ backgroundColor: tint, opacity: 0.55, maskImage: "linear-gradient(180deg, #000 0%, transparent 100%)" }}
      />

      <section id="page-hero" className="pt-20">
        <div className="mx-auto mb-6 max-w-2xl px-4 text-center">
          <p className="text-xs font-semibold tracking-widest text-white/70 uppercase">Playing from album</p>
          <h1 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">{album.title}</h1>
          <p className="mt-1 text-sm text-white/60">
            <Link to="/" className="hover:underline">{profile.name}</Link> · {album.entries.length}{" "}
            {album.entries.length === 1 ? "song" : "songs"}
          </p>
        </div>
        <CoverCarousel
          album={album}
          active={active}
          onActive={onActive}
        />
      </section>

      <div className="px-4 sm:px-8">
        <SongDetails
          album={album}
          entry={entry}
          index={active}
          onPick={(i) => {
            onActive(i);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />
      </div>
    </div>
  );
}
