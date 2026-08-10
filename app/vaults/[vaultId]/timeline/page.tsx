"use client";

import { useParams } from "next/navigation";
import { useVaultData } from "@/lib/useVaultData";
import {
  TimelineStrata,
  type TimelineStrataItem,
} from "@/components/ripple/TimelineStrata";

export default function TimelinePage() {
  const { vaultId } = useParams<{ vaultId: string }>();
  const { vault, evidence, memories, fractures, loading, error } = useVaultData(vaultId);

  if (error) return <p className="border border-white/25 bg-white/[0.03] px-4 py-3 text-sm text-white">{error}</p>;
  if (loading || !vault) return <p className="text-xs uppercase tracking-[0.12em] text-dust">Reading timeline…</p>;

  const items: TimelineStrataItem[] = [
    {
      id: vault.vaultId,
      tick: vault.createdAt,
      label: `Legacy Vault opened for ${vault.personName}`,
      tone: "gold" as const,
    },
    ...evidence.map((e) => ({
      id: e.shardId,
      tick: e.createdAt,
      label: `[${e.evidenceType}] ${e.claimSupported}`,
      tone: "gold" as const,
    })),
    ...memories.map((m) => ({
      id: m.memoryId,
      tick: m.createdAt,
      label: `Voice trace from ${m.relationship || "a contributor"}: “${m.memoryText.slice(0, 90)}${m.memoryText.length > 90 ? "…" : ""}”`,
      tone: "blue" as const,
    })),
    ...fractures.map((f) => ({
      id: f.fractureId,
      tick: f.createdAt,
      label: `Fracture opened — ${f.fractureType.replace(/_/g, " ")}: ${f.claim.slice(0, 90)}`,
      tone: "rust" as const,
    })),
  ].sort((a, b) => a.tick - b.tick);

  return (
    <div className="grid border border-white/15 lg:grid-cols-[0.55fr_1.45fr]">
      <aside className="border-b border-white/15 p-5 sm:p-6 lg:border-b-0 lg:border-r">
        <h2 className="mb-6 text-2xl text-bone">Timeline</h2>
        <p className="text-sm leading-6 text-parchment">
          Ordered by protocol tick. Every attestation, trace, and fracture as
          it entered the chain.
        </p>
      </aside>
      <div className="p-5 sm:p-6">
        <TimelineStrata items={items} />
      </div>
    </div>
  );
}
