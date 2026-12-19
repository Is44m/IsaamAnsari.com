/**
 * The IΛ mark: an "I", a crossbar-less "A", and a signal dot where the crossbar
 * would be — the on-air light of someone who builds voice AI.
 */
export default function Mark({
  size = 28,
  tile = true,
  className,
  title = "Isaam Ansari",
}: Readonly<{ size?: number; tile?: boolean; className?: string; title?: string }>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label={title}
      className={className}
    >
      {tile && <rect width="64" height="64" rx="14" fill="var(--ink)" />}
      <g fill={tile ? "var(--paper)" : "currentColor"}>
        <rect x="13" y="17" width="7.5" height="30" />
        <path d="M24 47 33 17h8l9 30h-7.8L37 28.5 31.8 47z" />
      </g>
      <circle cx="37" cy="42" r="2.9" fill={tile ? "var(--signal)" : "currentColor"} />
    </svg>
  );
}
