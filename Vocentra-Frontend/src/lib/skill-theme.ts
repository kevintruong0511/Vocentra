import type { Skill } from "./mock-data";

// Hệ màu theo từng kỹ năng. Dùng full class literal để Tailwind quét được.
export interface SkillTheme {
  label: string;
  icon: string;
  chip: string; // ô icon: nền + chữ
  label_text: string; // màu chữ tên kỹ năng
  border: string; // viền nhấn
  soft: string; // nền tint rất nhạt
  solid: string; // nút đặc + hover
  gradient: string; // gradient cho band ring / accent
  ring: string; // màu focus ring
  bar: string; // thanh tiến trình / chấm
}

export const SKILL_THEME: Record<Skill, SkillTheme> = {
  LISTENING: {
    label: "Listening",
    icon: "🎧",
    chip: "bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-300",
    label_text: "text-blue-600 dark:text-blue-400",
    border: "border-blue-200 dark:border-blue-900",
    soft: "bg-blue-50 dark:bg-blue-950/40",
    solid: "bg-blue-600 hover:bg-blue-700",
    gradient: "from-blue-500 to-cyan-400",
    ring: "focus:ring-blue-200",
    bar: "bg-blue-500",
  },
  READING: {
    label: "Reading",
    icon: "📖",
    chip: "bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-300",
    label_text: "text-emerald-600 dark:text-emerald-400",
    border: "border-emerald-200 dark:border-emerald-900",
    soft: "bg-emerald-50 dark:bg-emerald-950/40",
    solid: "bg-emerald-600 hover:bg-emerald-700",
    gradient: "from-emerald-500 to-teal-400",
    ring: "focus:ring-emerald-200",
    bar: "bg-emerald-500",
  },
  WRITING: {
    label: "Writing",
    icon: "✍️",
    chip: "bg-orange-100 text-orange-600 dark:bg-orange-950 dark:text-orange-300",
    label_text: "text-orange-600 dark:text-orange-400",
    border: "border-orange-200 dark:border-orange-900",
    soft: "bg-orange-50 dark:bg-orange-950/40",
    solid: "bg-orange-600 hover:bg-orange-700",
    gradient: "from-orange-500 to-amber-400",
    ring: "focus:ring-orange-200",
    bar: "bg-orange-500",
  },
  SPEAKING: {
    label: "Speaking",
    icon: "🎤",
    chip: "bg-rose-100 text-rose-600 dark:bg-rose-950 dark:text-rose-300",
    label_text: "text-rose-600 dark:text-rose-400",
    border: "border-rose-200 dark:border-rose-900",
    soft: "bg-rose-50 dark:bg-rose-950/40",
    solid: "bg-rose-600 hover:bg-rose-700",
    gradient: "from-rose-500 to-pink-400",
    ring: "focus:ring-rose-200",
    bar: "bg-rose-500",
  },
};

export const READY_SKILLS: Skill[] = ["LISTENING", "READING", "WRITING", "SPEAKING"];
