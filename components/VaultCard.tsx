import Link from "next/link";
import type { LegacyVault } from "@/lib/formatters";
import { MemorySeal } from "@/components/ripple/MemorySeal";

export function VaultCard({ vault }: { vault: LegacyVault }) {
  return (
    <Link
      href={`/vaults/${vault.vaultId}`}
      className="group relative block min-h-[26rem] border border-white/15 bg-black px-5 py-5 transition-colors hover:bg-white hover:text-black"
    >
      <div className="mb-8 flex items-start justify-between gap-4">
        <div className="text-[0.625rem] uppercase tracking-[0.14em] text-dust group-hover:text-black/60">
          {vault.lifePeriod || "Undated"}
        </div>
        <MemorySeal state={vault.state} size={54} />
      </div>
      <div className="text-2xl leading-tight text-bone group-hover:text-black">{vault.personName}</div>
      <div className="mt-3 min-h-16 text-sm leading-6 text-parchment line-clamp-3 group-hover:text-black/70">
        {vault.identityLine}
      </div>
      <div className="my-8 h-px bg-white/15 group-hover:bg-black/20" />
      <div className="flex flex-col gap-2 mb-7">
        <Row label="Impact Score" value={`${vault.impactScore} / 100`} tone="gold" />
        <Row label="Memory Confidence" value={`${vault.memoryConfidence}%`} tone="blue" />
        <Row label="Controversy" value={vault.controversyLevel} tone="verd" />
        <Row label="Evidence Shards" value={String(vault.evidenceCount)} />
        <Row label="Voice Traces" value={String(vault.memoryCount)} />
        {vault.fractureCount > 0 && (
          <Row label="Fractures" value={String(vault.fractureCount)} tone="rust" />
        )}
      </div>
      <StateBadge state={vault.state} fractureCount={vault.fractureCount} />
    </Link>
  );
}

function Row({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "gold" | "blue" | "rust" | "verd";
}) {
  const toneClass =
    tone === "gold"
      ? "text-bone group-hover:text-black"
      : tone === "blue"
      ? "text-parchment group-hover:text-black/70"
      : tone === "rust"
      ? "text-bone group-hover:text-black"
      : tone === "verd"
      ? "text-parchment group-hover:text-black/70"
      : "text-bone group-hover:text-black";
  return (
    <div className="flex justify-between items-center">
      <span className="text-[0.575rem] uppercase tracking-[0.14em] text-dust group-hover:text-black/50">
        {label}
      </span>
      <span className={`text-[0.7rem] ${toneClass}`}>{value}</span>
    </div>
  );
}

function StateBadge({
  state,
  fractureCount,
}: {
  state: LegacyVault["state"];
  fractureCount: number;
}) {
  const tone =
    state === "DISPUTED"
      ? "text-white bg-black border-white/30 group-hover:text-black group-hover:bg-white group-hover:border-black/30"
      : state === "AWAITING_CONSENSUS"
      ? "text-white bg-black border-white/30 group-hover:text-black group-hover:bg-white group-hover:border-black/30"
      : "text-white bg-black border-white/30 group-hover:text-black group-hover:bg-white group-hover:border-black/30";

  return (
    <div
      className={`inline-flex items-center gap-2 border px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.16em] ${tone}`}
    >
      <span className="h-[5px] w-[5px] rounded-full bg-current" />
      {state.replace(/_/g, " ")}
      {state === "DISPUTED" && fractureCount > 0 ? ` · ${fractureCount} fractures` : ""}
    </div>
  );
}
