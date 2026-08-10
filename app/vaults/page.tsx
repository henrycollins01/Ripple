"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { readVaults } from "@/lib/contract";
import { CONTRACT_ADDRESS } from "@/lib/constants";
import type { LegacyVault } from "@/lib/formatters";
import { VaultCard } from "@/components/VaultCard";

export default function VaultsPage() {
  const [vaults, setVaults] = useState<LegacyVault[] | null>(null);
  const [error, setError] = useState<string | null>(
    CONTRACT_ADDRESS ? null : "RIPPLE contract address is not configured."
  );

  useEffect(() => {
    if (!CONTRACT_ADDRESS) return;
    readVaults()
      .then(setVaults)
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to read vaults."));
  }, []);

  return (
    <div className="px-4 sm:px-8 py-8">
      <header className="mb-8 grid border border-white/15 lg:grid-cols-[0.55fr_1.45fr]">
        <div className="border-b border-white/15 p-5 sm:p-6 lg:border-b-0 lg:border-r">
          <div className="text-[0.625rem] uppercase tracking-[0.14em] text-dust">
            Archive Index
          </div>
        </div>
        <div className="p-5 sm:p-8">
          <h1 className="text-[clamp(2.25rem,7vw,5.5rem)] font-medium uppercase leading-none tracking-[-0.02em] text-bone">
            Ripple Chambers
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-6 text-parchment">
            Each vault is a sealed memory record read from the RIPPLE contract.
            Consensus does not erase disagreement; it classifies it.
          </p>
        </div>
      </header>

      {error && (
        <p role="alert" className="max-w-xl border border-white/25 bg-white/[0.03] px-4 py-3 text-sm text-white">
          {error}
        </p>
      )}

      {!error && vaults === null && (
        <p className="text-xs uppercase tracking-[0.12em] text-dust">
          Reading the archive from chain…
        </p>
      )}

      {vaults && vaults.length === 0 && (
        <div className="border border-white/15 p-6 text-sm text-parchment">
          No vaults have been opened yet.{" "}
          <Link href="/vaults/new" className="border-b border-white text-white">
            Open the first Legacy Vault
          </Link>
          .
        </div>
      )}

      {vaults && vaults.length > 0 && (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3">
          {vaults.map((vault) => (
            <VaultCard key={vault.vaultId} vault={vault} />
          ))}
        </div>
      )}
    </div>
  );
}
