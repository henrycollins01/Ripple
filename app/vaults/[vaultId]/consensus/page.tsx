"use client";

import { useParams } from "next/navigation";
import { useVaultData } from "@/lib/useVaultData";
import { ConsensusInscription } from "@/components/ripple/ConsensusInscription";

export default function ConsensusPage() {
  const { vaultId } = useParams<{ vaultId: string }>();
  const { vault, inscription, loading, error, refetch } = useVaultData(vaultId);

  if (error) return <p className="border border-white/25 bg-white/[0.03] px-4 py-3 text-sm text-white">{error}</p>;
  if (loading || !vault) return <p className="text-xs uppercase tracking-[0.12em] text-dust">Opening consensus…</p>;

  return (
    <div className="grid border border-white/15 lg:grid-cols-[0.55fr_1.45fr]">
      <aside className="border-b border-white/15 p-5 sm:p-6 lg:border-b-0 lg:border-r">
        <h2 className="mb-6 text-2xl text-bone">Consensus</h2>
        <p className="text-sm leading-6 text-parchment">
          Validators independently interpret the evidence packet and agree on
          the essential shape of the record.
        </p>
      </aside>
      <section className="p-5 sm:p-6">
        <ConsensusInscription vault={vault} inscription={inscription} onRequested={refetch} />
      </section>
    </div>
  );
}
