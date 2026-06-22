import { SKILL_THEME } from "@/lib/skill-theme";
import type { Skill } from "@/lib/mock-data";

// Vòng tròn band score với gradient theo kỹ năng.
export default function BandRing({
  band,
  skill,
}: {
  band: number;
  skill: Skill;
}) {
  const t = SKILL_THEME[skill];
  return (
    <div
      className={`flex h-28 w-28 flex-col items-center justify-center rounded-full bg-gradient-to-br ${t.gradient} text-white shadow-lg`}
    >
      <span className="text-4xl font-bold leading-none">{band.toFixed(1)}</span>
      <span className="mt-1 text-xs font-medium opacity-90">Band</span>
    </div>
  );
}
