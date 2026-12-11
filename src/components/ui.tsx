import { useEffect, type ReactNode } from "react";
import { Link } from "react-router";
import type { Album, Art, Friend, MediaItem, Profile } from "../content";
import { Cover } from "./Cover";
import { ArrowUpRight, FileIcon, GitHubIcon, GlobeIcon, LinkedInIcon, MailIcon, PlayIcon } from "./Icons";
import { asset } from "../lib/asset";

export function useTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · Mark Shiau` : "Mark Shiau";
  }, [title]);
}

export function DraftBadge({ show }: { show?: boolean }) {
  if (!show) return null;
  return (
    <span className="ml-2 inline-block rounded-sm border border-amber-400/60 px-1 py-px align-middle text-[10px] font-bold tracking-wider text-amber-300">
      DRAFT
    </span>
  );
}

export function Section({ id, title, action, children }: { id: string; title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20">
      <div className="mb-4 flex items-end justify-between gap-4">
        <h2 id={`${id}-title`} className="text-2xl font-bold tracking-tight">
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function PlayButton({ to, label, size = "lg" }: { to: string; label: string; size?: "lg" | "md" }) {
  const dims = size === "lg" ? "h-14 w-14" : "h-12 w-12";
  const isHash = to.startsWith("#");
  const cls = `grid ${dims} shrink-0 place-items-center rounded-full bg-accent text-black shadow-lg transition hover:scale-105 hover:bg-accent-bright active:scale-100`;
  const icon = <PlayIcon className="h-6 w-6" />;
  return isHash ? (
    <a href={to} aria-label={label} title={label} className={cls}>{icon}</a>
  ) : (
    <Link to={to} aria-label={label} title={label} className={cls}>{icon}</Link>
  );
}

/** A big gradient header used on the home page and every detail page. */
export function Hero({ art, children }: { art: Art; children: ReactNode }) {
  return (
    <header id="page-hero" className="relative isolate overflow-hidden">
      <div
        className="absolute inset-0 -z-10"
        style={{ backgroundImage: `linear-gradient(180deg, ${art.from} 0%, ${art.to} 70%, var(--color-canvas) 100%)` }}
      />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.12),transparent_60%)]" />
      <div className="mx-auto max-w-6xl px-4 pt-24 pb-8 sm:px-8">{children}</div>
    </header>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-xs font-semibold tracking-wide text-white/80 sm:text-sm">{children}</p>;
}

const linkIcons = { github: GitHubIcon, linkedin: LinkedInIcon, email: MailIcon, resume: FileIcon, website: GlobeIcon };

export function ProfileLinks({ links }: { links: Profile["links"] }) {
  const visible = links.filter((l) => l.href);
  if (!visible.length) return null;
  return (
    <ul className="flex flex-wrap items-center gap-2">
      {visible.map((l) => {
        const Icon = linkIcons[l.kind];
        const external = /^https?:/.test(l.href);
        return (
          <li key={l.kind}>
            <a
              href={asset(l.href)}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-1.5 text-sm font-semibold transition hover:scale-[1.03] hover:border-white"
            >
              <Icon className="h-4 w-4" />
              {l.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/** A row in a Spotify-style tracklist. The whole row is the link. */
export function TrackRow({
  to, index, art, title, subtitle, dates, meta, draft,
}: { to: string; index: number; art?: Art; title: string; subtitle?: string; dates?: string; meta?: string; draft?: boolean }) {
  return (
    <li>
      <Link
        to={to}
        className="group grid grid-cols-[1.5rem_auto_1fr] items-center gap-4 rounded-md px-3 py-2 transition-colors hover:bg-white/10 focus-visible:bg-white/10 sm:grid-cols-[1.5rem_auto_1fr_11rem_9rem]"
      >
        <span className="relative text-right text-muted tabular-nums">
          <span className="group-hover:invisible group-focus-visible:invisible">{index}</span>
          <PlayIcon className="invisible absolute top-1/2 right-0 h-4 w-4 -translate-y-1/2 text-white group-hover:visible group-focus-visible:visible" />
        </span>
        {art ? <div className="w-10 sm:w-12"><Cover art={art} className="!rounded" /></div> : <span />}
        <span className="min-w-0">
          <span className="block truncate font-medium group-hover:underline">
            {title}
            <DraftBadge show={draft} />
          </span>
          {subtitle && <span className="block truncate text-sm text-muted">{subtitle}</span>}
        </span>
        <span className="hidden truncate text-sm text-muted sm:block">{dates}</span>
        <span className="hidden truncate text-right text-sm text-muted sm:block">{meta}</span>
      </Link>
    </li>
  );
}

const cardCls =
  "group block rounded-lg bg-surface p-3 transition-colors hover:bg-elevated focus-visible:bg-elevated sm:p-4";

/** Transparent until hovered or focused, like Spotify's shelf cards. */
const shelfCardCls =
  "group block rounded-lg p-3 transition-colors hover:bg-surface focus-visible:bg-surface sm:p-4";

export function AlbumCard({ album }: { album: Album }) {
  const drafts = album.entries.every((e) => e.draft);
  return (
    <Link to={`/album/${album.id}`} className={cardCls}>
      <div className="relative">
        <Cover art={album.art} />
        <span className="absolute right-2 bottom-2 translate-y-2 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-accent text-black shadow-xl">
            <PlayIcon className="h-5 w-5" />
          </span>
        </span>
      </div>
      <p className="mt-3 truncate font-semibold">
        {album.title}
        <DraftBadge show={drafts} />
      </p>
      <p className="mt-1 line-clamp-2 text-sm text-muted">
        {album.kind} · {album.entries.length} {album.entries.length === 1 ? "track" : "tracks"}
      </p>
    </Link>
  );
}

/** Book / song card. Links out when `href` is set. */
export function MediaCard({ item, linkLabel, shape }: { item: MediaItem; linkLabel: string; shape?: "square" | "portrait" }) {
  const body = (
    <>
      <Cover art={item.art} alt={`Cover of ${item.title}`} shape={shape} />
      <p className="mt-3 line-clamp-2 font-semibold">
        {item.title}
        <DraftBadge show={item.draft} />
      </p>
      <p className="truncate text-sm text-muted">{item.creator}</p>
      {item.note && <p className="mt-2 line-clamp-3 text-sm text-subtle">{item.note}</p>}
      {item.href && (
        <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-accent opacity-80 group-hover:opacity-100">
          {linkLabel} <ArrowUpRight className="h-3 w-3" />
        </span>
      )}
    </>
  );
  return item.href ? (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className={shelfCardCls}>{body}</a>
  ) : (
    <div className="block rounded-lg p-3 transition-colors hover:bg-surface sm:p-4">{body}</div>
  );
}

export function ArtistCard({ friend }: { friend: Friend }) {
  return (
    <a href={friend.href} target="_blank" rel="noopener noreferrer" className={shelfCardCls}>
      <img
        src={asset(friend.photo)}
        alt=""
        loading="lazy"
        className="aspect-square w-full rounded-full object-cover shadow-[0_8px_24px_rgba(0,0,0,.5)]"
      />
      <p className="mt-3 truncate font-semibold">
        {friend.name}
        <DraftBadge show={friend.draft} />
      </p>
      <p className="truncate text-sm text-muted">{friend.caption ?? "Artist"}</p>
    </a>
  );
}

export function CardGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">{children}</div>;
}

export function Equalizer() {
  return (
    <span className="eq inline-flex h-3 items-end gap-[2px]" aria-hidden="true">
      <span className="h-full w-[3px] rounded-sm bg-accent" />
      <span className="h-full w-[3px] rounded-sm bg-accent" />
      <span className="h-full w-[3px] rounded-sm bg-accent" />
    </span>
  );
}

/** Renders text with inline [label](url) links. External links open in a new tab. */
export function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    const i = m.index ?? 0;
    if (i > last) parts.push(text.slice(last, i));
    const [, label, href] = m;
    const external = /^https?:/.test(href);
    parts.push(
      <a
        key={i}
        href={asset(href)}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="font-semibold text-white underline decoration-white/40 underline-offset-4 transition hover:text-accent hover:decoration-accent"
      >
        {label}
      </a>,
    );
    last = i + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
