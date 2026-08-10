export interface TimelineStrataItem {
  id: string;
  tick: number;
  label: string;
  tone: "gold" | "blue" | "rust";
}

const DOT_CLASS: Record<TimelineStrataItem["tone"], string> = {
  gold: "bg-white border border-white",
  blue: "bg-white/55 border border-white/80",
  rust: "bg-black border border-white",
};

export function TimelineStrata({ items }: { items: TimelineStrataItem[] }) {
  if (items.length === 0) {
    return <p className="text-sm text-dust">No strata recorded yet.</p>;
  }

  return (
    <div className="flex flex-col">
      {items.map((item, idx) => (
        <div key={item.id} className="relative flex gap-3.5 py-3">
          {idx > 0 && (
            <span
              className="absolute left-[6px] top-0 h-full w-px bg-white/15"
              aria-hidden
            />
          )}
          <span
            className={`mt-0.5 h-[13px] w-[13px] flex-shrink-0 ${DOT_CLASS[item.tone]}`}
          />
          <div>
            <div className="mb-0.5 text-[0.65rem] text-dust">tick {item.tick}</div>
            <div className="text-[0.9375rem] leading-snug text-parchment">
              {item.label}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
