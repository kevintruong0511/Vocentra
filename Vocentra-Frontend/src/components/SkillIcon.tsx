import { SKILL_THEME } from "@/lib/skill-theme";
import type { Skill } from "@/lib/mock-data";

const SIZES = {
  sm: "h-8 w-8 text-base rounded-lg",
  md: "h-11 w-11 text-xl rounded-xl",
  lg: "h-14 w-14 text-2xl rounded-2xl",
};

export default function SkillIcon({
  skill,
  size = "md",
}: {
  skill: Skill;
  size?: keyof typeof SIZES;
}) {
  const t = SKILL_THEME[skill];
  return (
    <span className={`flex shrink-0 items-center justify-center ${SIZES[size]} ${t.chip}`}>
      {t.icon}
    </span>
  );
}
