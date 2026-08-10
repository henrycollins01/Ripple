"use client";

import { useState } from "react";
import { useWallet } from "@/lib/useWallet";
import { resolveFracture } from "@/lib/contract";
import type { FractureRecord } from "@/lib/formatters";
import { TxHashLink } from "@/components/chain/TxHashLink";
import { ConsensusProgress } from "@/components/chain/ConsensusProgress";
import { truncateHash } from "@/lib/formatters";

export function FractureCard({
  fracture,
  onResolved,
}: {
  fracture: FractureRecord;
  onResolved?: () => void;
}) {
  const { address, connect } = useWallet();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [pendingHash, setPendingHash] = useState<string | null>(null);

  const canResolve = fracture.status === "OPEN" || fracture.status === "UNDER_REVIEW";

  async function handleResolve() {
    setError(null);
    if (!address) {
      await connect();
      return;
    }
    try {
      setBusy(true);
      setPendingHash(null);
      const result = await resolveFracture(fracture.fractureId, (hash) => setPendingHash(hash));
      setTxHash(result.txHash);
      onResolved?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to resolve fracture.");
    } finally {
      setBusy(false);
      setPendingHash(null);
    }
  }

  return (
    <div className="border border-white/15 bg-black px-5 py-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[0.575rem] uppercase tracking-[0.14em] text-white">
          {fracture.fractureType.replace(/_/g, " ")} · {fracture.status}
        </span>
        <span className="text-[0.6rem] text-dust">{fracture.fractureId}</span>
      </div>
      <p className="mb-2 text-[0.9375rem] leading-relaxed text-parchment">
        {fracture.claim}
      </p>
      <div className="mb-3 text-[0.625rem] text-dust">
        target: {fracture.targetType} · {fracture.targetId} · opened by{" "}
        {truncateHash(fracture.openedBy)}
      </div>

      {fracture.evidenceRef && (
        <div className="mb-3 truncate text-[0.6rem] text-dust opacity-70">
          evidence_ref: {fracture.evidenceRef}
        </div>
      )}

      {fracture.status === "RESOLVED" && (
        <div className="mt-2 border-t border-white/15 pt-3">
          <div className="mb-1 text-[0.575rem] uppercase tracking-[0.14em] text-white">
            Resolution: {fracture.resolution.replace(/_/g, " ")}
          </div>
          <p className="text-sm leading-6 text-parchment">{fracture.resolutionSummary}</p>
        </div>
      )}

      {canResolve && (
        <div className="mt-3 flex flex-col gap-2">
          <button
            onClick={handleResolve}
            disabled={busy}
            className="btn-explore self-start text-sm py-2 px-5 disabled:opacity-50"
          >
            {address ? (busy ? "Validators adjudicating…" : "Resolve via Consensus") : "Connect Wallet"}
          </button>
          {error && (
            <p role="alert" className="text-xs text-white">
              {error}
            </p>
          )}
          {busy && <ConsensusProgress txHash={pendingHash} />}
          {!busy && txHash && <TxHashLink hash={txHash} label="Resolved ·" />}
        </div>
      )}
    </div>
  );
}
