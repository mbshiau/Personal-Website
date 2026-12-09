/**
 * Prefixes site-relative paths ("/images/x.jpg") with the deploy base, so the
 * site works both at a domain root and under a subfolder such as
 * https://mbshiau.github.io/Personal-Website/. Full URLs and mailto: pass through.
 */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export const asset = (path: string) => (path.startsWith("/") && !path.startsWith("//") ? BASE + path : path);

/** Same as `asset`, for every URL in an <img srcset> string. */
export const assetSrcSet = (srcSet?: string) =>
  srcSet
    ?.split(",")
    .map((part) => {
      const [url, ...rest] = part.trim().split(/\s+/);
      return [asset(url), ...rest].join(" ");
    })
    .join(", ");
