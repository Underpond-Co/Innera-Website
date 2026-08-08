/**
 * Organski talas kao u header-u aplikacije — razdvaja tamnoplavu sekciju
 * od svetlog sadržaja. `flip` okreće talas za prelaz svetlo → tamno.
 */
export default function Wave({
  className = "",
  fill = "#ffffff",
  flip = false,
}: {
  className?: string;
  fill?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      aria-hidden
      className={`block w-full relative z-10 ${flip ? "rotate-180" : ""} ${className}`}
    >
      <path
        d="M0,52 C180,88 420,10 720,26 C1020,42 1260,84 1440,38 L1440,90 L0,90 Z"
        fill={fill}
      />
    </svg>
  );
}
