import type { MemoryTrace } from "@/lib/formatters";
import { truncateHash } from "@/lib/formatters";

export function VoiceTrace({ memory }: { memory: MemoryTrace }) {
  return (
    <div className="group border border-white/15 bg-black px-4 py-3.5 transition-colors hover:bg-white hover:text-black">
      <div className="mb-1.5 text-[0.575rem] uppercase tracking-[0.14em] text-white group-hover:text-black">
        {memory.relationship || "Voice Trace"}
      </div>
      <div className="text-[0.9375rem] leading-relaxed text-parchment group-hover:text-black/70">
        “{memory.memoryText}”
      </div>
      {memory.context && (
        <p className="mt-1.5 text-xs leading-relaxed text-dust group-hover:text-black/60">{memory.context}</p>
      )}
      <div className="flex items-center justify-between mt-2.5">
        <span className="text-[0.575rem] text-dust opacity-60 group-hover:text-black">
          {memory.memoryId} · {truncateHash(memory.submitter)}
        </span>
        <span className="text-[0.575rem] uppercase tracking-[0.1em] text-white group-hover:text-black">
          {memory.status}
        </span>
      </div>
    </div>
  );
}
