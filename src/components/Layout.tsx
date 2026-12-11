import { useCallback, useEffect, useRef, useState } from "react";
import { Link, Outlet, ScrollRestoration, useLocation, useNavigate, useNavigationType } from "react-router";
import { profile } from "../content";
import { useBarState, useHeroScroll, BarProvider } from "./bar";
import { BackIcon, PlayIcon } from "./Icons";

function TopBar() {
  const { pathname, key } = useLocation();
  const navigate = useNavigate();
  const bar = useBarState();
  const [el, setEl] = useState<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(false);
  const onProgress = useCallback((p: number) => setRevealed(p > 0.92), []);
  useHeroScroll(el, onProgress, pathname);

  const isHome = pathname === "/";
  // "default" means this page was the first one loaded, so there's no in-app history to go back to.
  const goBack = () => (key === "default" ? navigate("/") : navigate(-1));
  const tint = bar.tint ?? "#121212";

  return (
    <div ref={setEl} className="fixed inset-x-0 top-0 z-30">
      {/* Fills in with the page color as the header scrolls away, like Spotify's bar. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 shadow-lg"
        style={{
          backgroundColor: `color-mix(in srgb, ${tint} 45%, #101010)`,
          opacity: "clamp(0, calc((var(--p, 0) - 0.55) / 0.35), 1)",
        }}
      />
      <nav aria-label="Primary" className="relative mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-8">
        {!isHome && (
          <button
            type="button"
            onClick={goBack}
            aria-label="Go back"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-black/60 transition hover:bg-black/80"
          >
            <BackIcon className="h-4 w-4" />
          </button>
        )}
        <div className="relative flex min-w-0 items-center">
          <Link
            to="/"
            className={`text-lg font-bold tracking-tight ${revealed && bar.title ? "pointer-events-none" : ""}`}
            style={bar.title ? { opacity: "clamp(0, calc((0.92 - var(--p, 0)) * 12.5), 1)" } : undefined}
            tabIndex={revealed && bar.title ? -1 : undefined}
          >
            {profile.name}
          </Link>
          {bar.title && (
            <div
              className={`absolute left-0 flex items-center gap-3 ${revealed ? "" : "pointer-events-none"}`}
              style={{ opacity: "clamp(0, calc((var(--p, 0) - 0.9) * 12.5), 1)" }}
              aria-hidden={!revealed}
            >
              {bar.playTo && <MiniPlay to={bar.playTo} label={`Play ${bar.title}`} hidden={!revealed} />}
              <span className="truncate text-xl font-bold tracking-tight whitespace-nowrap">{bar.title}</span>
            </div>
          )}
        </div>
        <div className="ml-auto hidden gap-1 text-sm font-semibold text-white/80 sm:flex">
          <Link to="/#popular" className="rounded-full px-3 py-1 transition hover:bg-white/10 hover:text-white">Popular</Link>
          <Link to="/#discography" className="rounded-full px-3 py-1 transition hover:bg-white/10 hover:text-white">Discography</Link>
          <Link to="/#favorite-books" className="rounded-full px-3 py-1 transition hover:bg-white/10 hover:text-white">Favorites</Link>
        </div>
      </nav>
    </div>
  );
}

function MiniPlay({ to, label, hidden }: { to: string; label: string; hidden: boolean }) {
  const cls = "grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent text-black transition hover:scale-105 hover:bg-accent-bright";
  const icon = <PlayIcon className="h-5 w-5" />;
  const tab = hidden ? -1 : undefined;
  return to.startsWith("#") ? (
    <a href={to} aria-label={label} className={cls} tabIndex={tab}>{icon}</a>
  ) : (
    <Link to={to} aria-label={label} className={cls} tabIndex={tab}>{icon}</Link>
  );
}

/**
 * Scrolls to #hash targets after clicking a link (e.g. /album/x → /#discography)
 * and on first load. Skipped on back/forward, so ScrollRestoration can return
 * you to exactly where you were instead of jumping to the old #section.
 */
function HashScroll() {
  const { hash, pathname, key } = useLocation();
  const navType = useNavigationType();
  const firstRun = useRef(true);
  useEffect(() => {
    const isFirst = firstRun.current;
    firstRun.current = false;
    if (!hash) return;
    if (navType === "POP" && !isFirst) return;
    const el = document.getElementById(decodeURIComponent(hash.slice(1)));
    el?.scrollIntoView();
  }, [hash, pathname, key, navType]);
  return null;
}

export function Layout() {
  return (
    <BarProvider>
      <a href="#main" className="sr-only z-50 rounded bg-accent px-3 py-2 font-semibold text-black focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <TopBar />
      <main id="main">
        <Outlet />
      </main>
      <footer className="mx-auto mt-24 max-w-6xl border-t border-white/10 px-4 py-10 text-sm text-muted sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}. Inspired by Spotify.</p>
        </div>
      </footer>
      <ScrollRestoration />
      <HashScroll />
    </BarProvider>
  );
}
