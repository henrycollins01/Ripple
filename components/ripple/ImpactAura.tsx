import type { ControversyLevel } from "@/lib/constants";

const CONTROVERSY_COLOR: Record<ControversyLevel, string> = {
  LOW: "var(--muted)",
  MEDIUM: "var(--white)",
  HIGH: "var(--white)",
  SEVERE: "var(--white)",
};

function ScoreBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="mt-2 h-px w-[150px] overflow-hidden bg-white/20">
      <div
        className="h-full"
        style={{ width: `${Math.max(0, Math.min(100, value))}%`, background: color }}
      />
    </div>
  );
}

export function ImpactAura({
  impactScore,
  memoryConfidence,
  controversyLevel,
}: {
  impactScore: number;
  memoryConfidence: number;
  controversyLevel: ControversyLevel;
}) {
  const controversyColor = CONTROVERSY_COLOR[controversyLevel] ?? "var(--dust)";

  return (
    <div className="grid gap-4 text-right">
      <div>
        <div className="text-[0.575rem] uppercase tracking-[0.14em] text-dust">
          Impact Score
        </div>
        <div className="text-3xl font-medium text-white">{impactScore}</div>
        <ScoreBar value={impactScore} color="var(--white)" />
      </div>
      <div>
        <div className="text-[0.575rem] uppercase tracking-[0.14em] text-dust">
          Memory Confidence
        </div>
        <div className="text-3xl font-medium text-white">{memoryConfidence}%</div>
        <ScoreBar value={memoryConfidence} color="var(--white)" />
      </div>
      <div>
        <div className="text-[0.575rem] uppercase tracking-[0.14em] text-dust">
          Controversy
        </div>
        <div
          className="text-sm tracking-[0.1em] uppercase"
          style={{ color: controversyColor }}
        >
          {controversyLevel}
        </div>
      </div>
    </div>
  );
}
