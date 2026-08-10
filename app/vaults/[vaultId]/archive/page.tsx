"use client";

import { useParams } from "next/navigation";
import { useVaultData } from "@/lib/useVaultData";
import { EvidenceShard } from "@/components/ripple/EvidenceShard";
import { EvidenceForm } from "@/components/forms/EvidenceForm";

export default function ArchivePage() {
  const { vaultId } = useParams<{ vaultId: string }>();
  const { vault, evidence, loading, error, refetch } = useVaultData(vaultId);

  if (error) {
    return <p className="border border-white/25 bg-white/[0.03] px-4 py-3 text-sm text-white">{error}</p>;
  }

  return (
    <div className="grid border border-white/15 lg:grid-cols-[1.3fr_1fr]">
      <section className="border-b border-white/15 p-5 sm:p-6 lg:border-b-0 lg:border-r">
        <h2 className="mb-6 text-2xl text-bone">Evidence Archive</h2>
        {loading && <p className="text-xs uppercase tracking-[0.12em] text-dust">Reading shards…</p>}
        <div className="flex flex-col gap-3">
          {evidence.map((shard) => (
            <EvidenceShard key={shard.shardId} shard={shard} />
          ))}
          {!loading && evidence.length === 0 && (
            <p className="text-sm text-dust">No evidence shards yet.</p>
          )}
        </div>
      </section>
      <section className="p-5 sm:p-6">
        <h2 className="mb-6 text-2xl text-bone">Attest New Evidence</h2>
        {vault?.sealed ? (
          <p className="text-sm leading-6 text-dust">
            This vault is sealed. No further evidence may be attested.
          </p>
        ) : (
          <EvidenceForm vaultId={vaultId} onSubmitted={refetch} />
        )}
      </section>
    </div>
  );
}
