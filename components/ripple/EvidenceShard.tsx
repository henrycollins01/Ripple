import type { EvidenceShard as EvidenceShardT } from "@/lib/formatters";
import { truncateHash } from "@/lib/formatters";

const TYPE_LABEL: Record<string, string> = {
  WRITING: "Writing",
  ACHIEVEMENT: "Achievement",
  TESTIMONIAL_SUPPORT: "Testimonial",
  PUBLIC_RECORD: "Public Record",
  MEDIA_REFERENCE: "Media Reference",
  AWARD: "Award",
  CONTROVERSY: "Controversy",
  CORRECTION: "Correction",
  COUNTER_CONTEXT: "Counter-Context",
  OTHER: "Evidence",
};

const TYPE_BORDER: Record<string, string> = {
  CONTROVERSY: "border-white/25",
  CORRECTION: "border-white/20",
  COUNTER_CONTEXT: "border-white/20",
  AWARD: "border-white/20",
  ACHIEVEMENT: "border-white/20",
};

export function EvidenceShard({ shard }: { shard: EvidenceShardT }) {
  const border = TYPE_BORDER[shard.evidenceType] ?? "border-white/15";

  return (
    <div
      className={`group border ${border} bg-black px-4 py-3.5 transition-colors hover:bg-white hover:text-black`}
    >
      <div className="mb-1.5 text-[0.575rem] uppercase tracking-[0.14em] text-dust group-hover:text-black/60">
        {TYPE_LABEL[shard.evidenceType] ?? shard.evidenceType}
      </div>
      <div className="text-[0.9375rem] leading-snug text-parchment group-hover:text-black">
        {shard.claimSupported}
      </div>
      <p className="mt-1.5 text-xs leading-relaxed text-dust group-hover:text-black/60">{shard.description}</p>
      <div className="flex items-center justify-between mt-2.5">
        <span className="text-[0.575rem] text-dust opacity-60 group-hover:text-black">
          {shard.shardId} · {truncateHash(shard.submitter)}
        </span>
        <span className="text-[0.575rem] uppercase tracking-[0.1em] text-white group-hover:text-black">
          {shard.status}
        </span>
      </div>
      {shard.sourceRef && (
        <div className="mt-1 truncate text-[0.625rem] text-dust opacity-70 group-hover:text-black">
          {shard.sourceRef}
        </div>
      )}
    </div>
  );
}
