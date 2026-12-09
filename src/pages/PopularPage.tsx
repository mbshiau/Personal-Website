import { Link, useParams } from "react-router";
import { findPopular, popular, profile } from "../content";
import { useBar } from "../components/bar";
import { Cover } from "../components/Cover";
import { DraftBadge, Eyebrow, Hero, TrackRow, useTitle } from "../components/ui";
import { NotFound } from "./NotFound";

export function PopularPage() {
  const item = findPopular(useParams().id);
  useTitle(item?.title);
  useBar({ title: item?.title, tint: item?.art.from });
  if (!item) return <NotFound />;

  const others = popular.filter((p) => p.id !== item.id);

  return (
    <>
      <Hero art={item.art}>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end">
          <div className="w-44 shrink-0 sm:w-56">
            <Cover art={item.art} alt={item.title} />
          </div>
          <div className="min-w-0">
            <Eyebrow>Single</Eyebrow>
            <h1 className="mt-1 text-4xl leading-tight font-black tracking-tight sm:text-6xl">
              {item.title}
              <DraftBadge show={item.draft} />
            </h1>
            <p className="mt-3 text-lg text-white/85">{item.subtitle}</p>
            <p className="mt-2 text-sm text-white/70">
              <Link to="/" className="font-bold text-white hover:underline">{profile.name}</Link>
              {item.meta && <> · {item.meta}</>}
            </p>
          </div>
        </div>
      </Hero>

      <article className="mx-auto max-w-3xl space-y-4 px-4 text-lg leading-relaxed text-white/85 sm:px-8">
        {item.body.map((p, i) => <p key={i}>{p}</p>)}
      </article>

      {others.length > 0 && (
        <section aria-labelledby="more-title" className="mx-auto mt-16 max-w-3xl px-4 sm:px-8">
          <h2 id="more-title" className="mb-3 text-xl font-bold">More from {profile.name}</h2>
          <ol>
            {others.map((p) => (
              <TrackRow
                key={p.id}
                to={`/popular/${p.id}`}
                index={popular.indexOf(p) + 1}
                art={p.art}
                title={p.title}
                subtitle={p.subtitle}
                meta={p.meta}
                draft={p.draft}
              />
            ))}
          </ol>
        </section>
      )}
    </>
  );
}
