"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useVaultData } from "@/lib/useVaultData";
import { RippleShell, PanelLabel } from "@/components/ripple/RippleShell";
import { MemorySeal } from "@/components/ripple/MemorySeal";
import { ImpactAura } from "@/components/ripple/ImpactAura";
import { LegacyInscription } from "@/components/ripple/LegacyInscription";
import { FractureGlass } from "@/components/ripple/FractureGlass";
import { EvidenceShard } from "@/components/ripple/EvidenceShard";
import { VoiceTrace } from "@/components/ripple/VoiceTrace";
import {
  TimelineStrata,
  type TimelineStrataItem,
} from "@/components/ripple/TimelineStrata";

export default function VaultDetailPage() {
  const { vaultId } = useParams<{ vaultId: string }>();
  const { vault, evidence, memories, inscription, fractures, loading, error } =
    useVaultData(vaultId);

  if (error) {
    return (
      <p role="alert" className="border border-white/25 bg-white/[0.03] px-4 py-3 text-sm text-white">
        {error}
      </p>
    );
  }

  if (loading || !vault) {
    return <p className="text-xs uppercase tracking-[0.12em] text-dust">Opening the ripple…</p>;
  }

  const timelineItems: TimelineStrataItem[] = [
    ...evidence.map((e) => ({
      id: e.shardId,
      tick: e.createdAt,
      label: `Evidence attested: ${e.claimSupported}`,
      tone: "gold" as const,
    })),
    ...memories.map((m) => ({
      id: m.memoryId,
      tick: m.createdAt,
      label: `Voice traced by ${m.relationship || "a contributor"}`,
      tone: "blue" as const,
    })),
    ...fractures.map((f) => ({
      id: f.fractureId,
      tick: f.createdAt,
      label: `Fracture opened: ${f.fractureType.replace(/_/g, " ")}`,
      tone: "rust" as const,
    })),
  ].sort((a, b) => a.tick - b.tick);

  return (
    <RippleShell
      header={
        <div className="grid gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <div className="mb-4 text-[0.65rem] uppercase tracking-[0.14em] text-dust">
              Legacy Vault · {vault.vaultId}
            </div>
            <h1 className="mb-4 text-[clamp(2.4rem,7vw,5.5rem)] font-medium uppercase leading-none tracking-[-0.02em] text-bone">
              {vault.personName}
            </h1>
            <p className="max-w-2xl text-sm leading-6 text-parchment">
              {vault.identityLine} · {vault.lifePeriod}
            </p>
          </div>
          <div className="grid grid-cols-[auto_auto] items-start gap-8">
            <MemorySeal state={vault.state} size={88} />
            <ImpactAura
              impactScore={vault.impactScore}
              memoryConfidence={vault.memoryConfidence}
              controversyLevel={vault.controversyLevel}
            />
          </div>
        </div>
      }
      left={
        <>
          <PanelLabel>Timeline Strata</PanelLabel>
          <TimelineStrata items={timelineItems.slice(-6)} />
          <Link
            href={`/vaults/${vaultId}/timeline`}
            className="mt-4 block text-[0.625rem] uppercase tracking-[0.12em] text-white"
          >
            View full timeline →
          </Link>
        </>
      }
      center={
        <div className="relative">
          {vault.state === "DISPUTED" && <FractureGlass fractures={fractures} />}
          <PanelLabel>Consensus Inscription</PanelLabel>
          <LegacyInscription inscription={inscription} />
          <Link
            href={`/vaults/${vaultId}/consensus`}
            className="mt-6 inline-block text-[0.625rem] uppercase tracking-[0.12em] text-white"
          >
            Open Consensus Observatory →
          </Link>
        </div>
      }
      right={
        <>
          <PanelLabel>Evidence Shards</PanelLabel>
          <div className="flex flex-col gap-2.5 mb-8">
            {evidence.slice(0, 3).map((shard) => (
              <EvidenceShard key={shard.shardId} shard={shard} />
            ))}
            {evidence.length === 0 && (
              <p className="text-sm text-dust">No shards yet.</p>
            )}
          </div>
          <Link
            href={`/vaults/${vaultId}/archive`}
            className="mb-8 block text-[0.625rem] uppercase tracking-[0.12em] text-white"
          >
            View archive ({vault.evidenceCount}) →
          </Link>

          <PanelLabel>Voice Traces</PanelLabel>
          <div className="flex flex-col gap-2.5">
            {memories.slice(0, 2).map((memory) => (
              <VoiceTrace key={memory.memoryId} memory={memory} />
            ))}
            {memories.length === 0 && (
              <p className="text-sm text-dust">No traces yet.</p>
            )}
          </div>
          <Link
            href={`/vaults/${vaultId}/memories`}
            className="mt-4 block text-[0.625rem] uppercase tracking-[0.12em] text-white"
          >
            View memories ({vault.memoryCount}) →
          </Link>

          {vault.fractureCount > 0 && (
            <Link
              href={`/vaults/${vaultId}/fractures`}
              className="mt-8 block text-[0.625rem] uppercase tracking-[0.12em] text-white"
            >
              {vault.fractureCount} fracture{vault.fractureCount > 1 ? "s" : ""} →
            </Link>
          )}
        </>
      }
    />
  );
}
