import type { Art } from "../content";
import { asset } from "../lib/asset";

const stroke = { stroke: "white", strokeOpacity: 0.16, fill: "none" } as const;

function Pattern({ kind }: { kind: Art["pattern"] }) {
  switch (kind) {
    case "grid":
      return (
        <g {...stroke} strokeWidth={0.6}>
          {Array.from({ length: 9 }, (_, i) => (
            <g key={i}>
              <line x1={(i + 1) * 10} y1={0} x2={(i + 1) * 10} y2={100} />
              <line x1={0} y1={(i + 1) * 10} x2={100} y2={(i + 1) * 10} />
            </g>
          ))}
        </g>
      );
    case "rings":
      return (
        <g {...stroke} strokeWidth={0.8}>
          {Array.from({ length: 9 }, (_, i) => (
            <circle key={i} cx={78} cy={22} r={(i + 1) * 11} />
          ))}
        </g>
      );
    case "stripes":
      return (
        <g {...stroke} strokeWidth={5} strokeOpacity={0.09}>
          {Array.from({ length: 14 }, (_, i) => (
            <line key={i} x1={i * 16 - 100} y1={100} x2={i * 16} y2={0} />
          ))}
        </g>
      );
    case "wave":
      return (
        <g {...stroke} strokeWidth={0.9}>
          {Array.from({ length: 8 }, (_, i) => {
            const y = 18 + i * 9;
            return <path key={i} d={`M-5 ${y} Q 20 ${y - 12} 45 ${y} T 95 ${y} T 145 ${y}`} />;
          })}
        </g>
      );
    case "dots":
      return (
        <g fill="white" fillOpacity={0.18}>
          {Array.from({ length: 64 }, (_, i) => (
            <circle key={i} cx={8 + (i % 8) * 12} cy={8 + Math.floor(i / 8) * 12} r={1.4} />
          ))}
        </g>
      );
    default:
      return null;
  }
}

interface CoverProps {
  art: Art;
  /** Accessible text for real images. Generated art is decorative. */
  alt?: string;
  className?: string;
  round?: boolean;
  /** "square" for albums and songs, "portrait" (2:3) for books and posters. */
  shape?: "square" | "portrait";
}

/** Square album-style artwork: a real image, or generated gradient art. */
export function Cover({ art, alt = "", className = "", round = false, shape = "square" }: CoverProps) {
  const corners = round ? "rounded-full" : "rounded-md";
  const base = `@container relative ${shape === "portrait" ? "aspect-[2/3]" : "aspect-square"} w-full overflow-hidden ${corners} shadow-[0_8px_24px_rgba(0,0,0,0.5)] ${className}`;
  const gradient = { backgroundImage: `linear-gradient(135deg, ${art.from}, ${art.to})` };

  if (art.image) {
    return (
      <div className={base} style={gradient}>
        <img
          src={asset(art.image)}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className={base} style={gradient} aria-hidden="true">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        <Pattern kind={art.pattern} />
      </svg>
      {art.label && (
        <span className="absolute bottom-[6%] left-[8%] text-[18cqw] leading-none font-black tracking-tight text-white/90">
          {art.label}
        </span>
      )}
    </div>
  );
}
