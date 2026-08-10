import type { LegacyInscription as LegacyInscriptionT } from "@/lib/formatters";

export function LegacyInscription({
  inscription,
}: {
  inscription: LegacyInscriptionT | null;
}) {
  if (!inscription) {
    return (
      <div className="border border-white/15 p-5 text-sm leading-6 text-dust">
        No inscription has been carved for this vault yet. The record awaits consensus.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="border border-white/15 p-5 text-[1.0625rem] leading-7 text-bone">
        {inscription.legacySummary}
      </div>
      {inscription.contestedLines && (
        <div className="border border-white/15 bg-white/[0.03] px-3 py-2">
          <div className="mb-1 text-[0.575rem] uppercase tracking-[0.14em] text-white">
            Contested Lines
          </div>
          <div className="text-sm leading-6 text-parchment">
            {inscription.contestedLines}
          </div>
        </div>
      )}
      <div className="grid gap-4 text-sm md:grid-cols-2">
        <div className="border border-white/15 p-4">
          <div className="mb-1 text-[0.575rem] uppercase tracking-[0.14em] text-dust">
            Contribution Assessment
          </div>
          <p className="leading-6 text-parchment">
            {inscription.contributionAssessment}
          </p>
        </div>
        <div className="border border-white/15 p-4">
          <div className="mb-1 text-[0.575rem] uppercase tracking-[0.14em] text-dust">
            Historical Profile
          </div>
          <p className="leading-6 text-parchment">
            {inscription.historicalProfile}
          </p>
        </div>
      </div>
      <div className="border border-white/15 p-4">
        <div className="mb-1 text-[0.575rem] uppercase tracking-[0.14em] text-dust">
          Reasoning Summary
        </div>
        <p className="text-sm leading-6 text-parchment">
          {inscription.reasoningSummary}
        </p>
      </div>
      <div className="text-[0.6rem] tracking-[0.08em] text-dust">
        Preservation: <span className="text-white">{inscription.preservationRecommendation}</span>
        {" · "}
        Inscription {inscription.inscriptionId}
      </div>
    </div>
  );
}
