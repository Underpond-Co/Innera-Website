/**
 * Animirane SVG ikonice u line stilu sajta — bez pozadine, boja se
 * nasleđuje kroz `currentColor` (text-navy, text-gold...). Animacije su
 * definisane u globals.css i poštuju prefers-reduced-motion.
 */
export type AnimatedIconName =
  | "journal"
  | "sparkle"
  | "users"
  | "calendar"
  | "chart"
  | "shield";

const strokeProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.1,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export default function AnimatedIcon({
  name,
  className = "",
}: {
  name: AnimatedIconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={`shrink-0 ${className}`}
      {...strokeProps}
    >
      {name === "journal" && (
        <>
          <path d="M4 5a2 2 0 0 1 2-2h9l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5Z" />
          <path d="M15 3v5h5" className="icon-fade-1" />
          <path d="M8 13h8" pathLength={1} className="icon-write icon-write-1" />
          <path d="M8 16.5h8" pathLength={1} className="icon-write icon-write-2" />
          <path d="M8 9.5h4" pathLength={1} className="icon-write icon-write-3" />
        </>
      )}

      {name === "sparkle" && (
        <>
          <g className="icon-rays">
            <path d="M12 2.5v2.4m0 14.2v2.4M2.5 12h2.4m14.2 0h2.4M5.2 5.2l1.7 1.7m10.2 10.2 1.7 1.7M5.2 18.8l1.7-1.7M17.1 6.9l1.7-1.7" />
          </g>
          <circle cx="12" cy="12" r="3.2" className="icon-pulse" />
        </>
      )}

      {name === "users" && (
        <>
          <g className="icon-bob">
            <circle cx="8.5" cy="7.5" r="3" />
            <path d="M2.5 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" />
          </g>
          <g className="icon-bob icon-bob-delay">
            <circle cx="16.5" cy="8.5" r="2.6" />
            <path d="M16.8 15c2.8.3 4.7 2.4 4.7 5" />
          </g>
        </>
      )}

      {name === "calendar" && (
        <>
          <path d="M7 3v3m10-3v3M4 8.5h16M6 5h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
          <path
            d="m9 14.5 2 2 4-4.5"
            pathLength={1}
            className="icon-check"
          />
        </>
      )}

      {name === "shield" && (
        <>
          <path d="M12 2.8 5 5.6v5.2c0 4.6 2.9 8.2 7 10.4 4.1-2.2 7-5.8 7-10.4V5.6L12 2.8Z" />
          <path
            d="m8.8 11.8 2.3 2.3 4.3-4.8"
            pathLength={1}
            className="icon-check"
          />
        </>
      )}

      {name === "chart" && (
        <>
          <path d="M4 4v15a1 1 0 0 0 1 1h15" />
          <path d="M9 16v-5" className="icon-bar icon-bar-1" />
          <path d="M13.5 16V8" className="icon-bar icon-bar-2" />
          <path d="M18 16v-3.5" className="icon-bar icon-bar-3" />
        </>
      )}
    </svg>
  );
}
