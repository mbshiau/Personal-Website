import { useState, type CSSProperties } from "react";
import { useBar, useHeroScroll } from "../components/bar";
import { albums, books, current, friends, popular, profile, rotation, skills, type MediaItem } from "../content";
import { Cover } from "../components/Cover";
import { VerifiedIcon } from "../components/Icons";
import { asset, assetSrcSet } from "../lib/asset";
import {
  AlbumCard, ArtistCard, CardGrid, DraftBadge, Equalizer, Hero, MediaCard, PlayButton, ProfileLinks, RichText, Section, TrackRow, useTitle,
} from "../components/ui";

function NowList({ label, items }: { label: string; items: MediaItem[] }) {
  if (!items.length) return null;
  return (
    <div className="rounded-lg bg-surface p-4">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-bold tracking-wide text-muted uppercase">
        <Equalizer /> {label}
      </h3>
      <ul className="space-y-3">
        {items.map((item) => {
          const inner = (
            <>
              <div className="w-14 shrink-0"><Cover art={item.art} alt={`Cover of ${item.title}`} shape="portrait" className="!rounded" /></div>
              <div className="min-w-0">
                <p className="truncate font-semibold">{item.title}<DraftBadge show={item.draft} /></p>
                <p className="truncate text-sm text-muted">{item.creator}</p>
                {item.note && <p className="mt-1 line-clamp-2 text-sm text-subtle">{item.note}</p>}
              </div>
            </>
          );
          return (
            <li key={item.id}>
              {item.href ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="-m-2 flex gap-3 rounded-md p-2 transition hover:bg-white/10">{inner}</a>
              ) : (
                <div className="flex gap-3">{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function PhotoHero() {
  const photo = profile.photo!;
  const [el, setEl] = useState<HTMLElement | null>(null);
  useHeroScroll(el);
  const pos = {
    "--pos": photo.position ?? "center",
    "--pos-sm": photo.mobilePosition ?? photo.position ?? "center",
  } as CSSProperties;
  return (
    <header id="page-hero" ref={setEl} className="relative isolate h-[58vh] max-h-[620px] min-h-[380px] overflow-hidden">
      {/* The photo drifts down at under half the scroll speed (parallax) while a dark layer fades in over it. */}
      <div className="absolute inset-0 -z-10 will-change-transform" style={{ transform: "translate3d(0, var(--shift, 0px), 0)" }}>
        <img
          src={asset(photo.src)}
          srcSet={assetSrcSet(photo.srcSet)}
          sizes="100vw"
          alt={photo.alt}
          fetchPriority="high"
          decoding="async"
          style={pos}
          className={`h-full w-full object-cover [object-position:var(--pos-sm)] sm:[object-position:var(--pos)] ${photo.grayscale ? "brightness-110 contrast-115 grayscale" : ""}`}
        />
        {/* Darken the top for the nav and the bottom for the name. */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.45)_0%,rgba(0,0,0,0)_28%,rgba(0,0,0,0)_50%,rgba(0,0,0,0.6)_100%)]" />
        <div className="absolute inset-0 bg-[#121212]" style={{ opacity: "calc(var(--p, 0) * 0.9)" }} />
      </div>
      <div
        className="mx-auto flex h-full max-w-6xl flex-col justify-end px-4 pb-6 sm:px-8 sm:pb-10"
        style={{ opacity: "calc(1 - var(--p, 0) * 1.8)" }}
      >
        <h1 className="text-7xl leading-none font-black tracking-tighter [text-shadow:0_2px_30px_rgba(0,0,0,0.35)] sm:text-8xl lg:text-9xl">
          {profile.name}
        </h1>
        <p className="mt-4 flex items-center gap-1.5 text-sm font-semibold sm:text-base">
          <VerifiedIcon className="h-6 w-6" /> {profile.badge}
        </p>
        <p className="mt-2 text-white/85">{profile.stat}</p>
      </div>
    </header>
  );
}

function AvatarHero() {
  return (
    <Hero art={profile.hero}>
      <div className="flex flex-col gap-6 pt-10 sm:flex-row sm:items-end sm:pt-16">
        <div className="w-36 shrink-0 sm:w-52">
          {profile.avatar ? (
            <Cover art={{ ...profile.hero, image: profile.avatar }} alt={`Photo of ${profile.name}`} round />
          ) : (
            <div className="@container grid aspect-square place-items-center rounded-full bg-black/30 shadow-[0_8px_40px_rgba(0,0,0,0.5)] ring-1 ring-white/10">
              <span className="text-[45cqw] font-black text-white/90">{profile.name[0]}</span>
            </div>
          )}
        </div>
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-sm font-medium">
            <VerifiedIcon className="h-6 w-6" /> {profile.badge}
          </p>
          <h1 className="mt-1 text-6xl leading-none font-black tracking-tighter sm:text-8xl lg:text-9xl">{profile.name}</h1>
          <p className="mt-4 text-muted">{profile.stat}</p>
        </div>
      </div>
    </Hero>
  );
}

export function Home() {
  useTitle();
  const tint = profile.photo?.grayscale ? "#3a3a3a" : profile.hero.from;
  useBar({ title: profile.name, tint, playTo: popular.length ? "#popular" : "#discography" });
  const hasCurrent = current.watching.length + current.reading.length > 0;

  return (
    <>
      {profile.photo ? <PhotoHero /> : <AvatarHero />}

      {/* Spotify-style tint band: the header color fading into the page. */}
      <div
        style={profile.photo ? { backgroundImage: `linear-gradient(180deg, ${tint}b3 0, var(--color-canvas) 320px)` } : undefined}
        className={profile.photo ? "pt-6 sm:pt-8" : ""}
      >
      <div className="mx-auto max-w-6xl space-y-14 px-4 sm:px-8">
        {/* Action bar + bio */}
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-10">
          <div className="flex items-center gap-4">
            <PlayButton to={popular.length ? "#popular" : "#discography"} label="Start exploring" />
          </div>
          <div className="max-w-2xl space-y-4">
            <div className="space-y-2 text-lg leading-relaxed text-white/90">
              {profile.bio.map((p, i) => <p key={i}><RichText text={p} /></p>)}
            </div>
            <ProfileLinks links={profile.links} />
          </div>
        </div>

        {popular.length > 0 && (
          <Section id="popular" title="Popular">
            <ol className="max-w-4xl">
              {popular.map((item, i) => (
                <TrackRow
                  key={item.key}
                  to={item.to}
                  index={i + 1}
                  art={item.art}
                  title={item.title}
                  subtitle={item.subtitle}
                  dates={item.dates}
                  meta={item.meta}
                  draft={item.draft}
                />
              ))}
            </ol>
          </Section>
        )}

        {albums.length > 0 && (
          <Section id="discography" title="Discography">
            <CardGrid>
              {albums.map((album) => <AlbumCard key={album.id} album={album} />)}
            </CardGrid>
          </Section>
        )}

        {skills.length > 0 && (
          <Section id="skills" title="Skills">
            <div className="divide-y divide-white/10 rounded-xl border border-white/10 bg-surface px-5 sm:px-6">
              {skills.map((group) => (
                <div key={group.title} className="py-5">
                  <h3 className="mb-3 text-lg font-bold">{group.title}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item} className="rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-medium">{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Section>
        )}

        {hasCurrent && (
          <Section id="currently" title="Currently">
            <div className="grid gap-4 md:grid-cols-2">
              <NowList label="Watching" items={current.watching} />
              <NowList label="Reading" items={current.reading} />
            </div>
          </Section>
        )}

        {books.length > 0 && (
          <Section id="favorite-books" title="Favorite Books">
            <CardGrid>
              {books.map((b) => <MediaCard key={b.id} item={b} linkLabel="Learn more" shape="portrait" />)}
            </CardGrid>
          </Section>
        )}

        {rotation.length > 0 && (
          <Section id="on-rotation" title="On Rotation">
            <CardGrid>
              {rotation.map((s) => <MediaCard key={s.id} item={s} linkLabel="Listen" />)}
            </CardGrid>
          </Section>
        )}

        {friends.length > 0 && (
          <Section id="fans-also-like" title="Fans also like">
            <CardGrid>
              {friends.map((f) => <ArtistCard key={f.id} friend={f} />)}
            </CardGrid>
          </Section>
        )}
      </div>
      </div>
    </>
  );
}
