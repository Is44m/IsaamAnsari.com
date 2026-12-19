import { sections } from "@/lib/site";

/** Editorial running head: "(02) Work ............ 02 / 06" */
export default function SectionHead({
  id,
  inverted = false,
}: Readonly<{ id: (typeof sections)[number]["id"]; inverted?: boolean }>) {
  const i = sections.findIndex((s) => s.id === id);
  const n = String(i + 1).padStart(2, "0");
  return (
    <div
      className={`mono flex items-baseline justify-between border-t pt-3 ${
        inverted ? "border-line-ink text-on-ink-3" : "border-line text-ink-3"
      }`}
    >
      <span>
        ({n})&nbsp;&nbsp;{sections[i].label}
      </span>
      <span className="tabular-nums">
        {n} / {String(sections.length).padStart(2, "0")}
      </span>
    </div>
  );
}
