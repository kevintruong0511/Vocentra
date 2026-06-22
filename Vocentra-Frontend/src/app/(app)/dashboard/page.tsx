import Link from "next/link";
import BandPill from "@/components/BandPill";
import SkillIcon from "@/components/SkillIcon";
import { SKILL_THEME } from "@/lib/skill-theme";
import { MOCK_HISTORY, MOCK_TESTS, MOCK_USER } from "@/lib/mock-data";

export default function DashboardPage() {
  const graded = MOCK_HISTORY.filter((a) => a.band !== null);
  const avgBand =
    graded.reduce((sum, a) => sum + (a.band ?? 0), 0) / (graded.length || 1);
  const recommended = MOCK_TESTS.filter(
    (t) => t.skill === "READING" || t.skill === "LISTENING",
  ).slice(0, 3);

  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-10">
      <h1 className="text-2xl font-bold">
        Chào, {MOCK_USER.name.split(" ").slice(-1)} 👋
      </h1>
      <p className="mt-1 text-zinc-500">Hôm nay luyện kỹ năng nào?</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <StatCard label="Bài đã làm" value={String(MOCK_HISTORY.length)} hint="trên tổng số đề" accent="from-indigo-500 to-violet-500" />
        <StatCard label="Band trung bình" value={avgBand.toFixed(1)} hint="các bài đã chấm" accent="from-emerald-500 to-teal-400" />
        <StatCard label="Mục tiêu" value={MOCK_USER.targetBand.toFixed(1)} hint="band kỳ vọng" accent="from-orange-500 to-amber-400" />
      </div>

      <div className="mt-10 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Đề gợi ý cho bạn</h2>
        <Link href="/tests" className="text-sm font-medium text-indigo-600 hover:underline">
          Xem tất cả
        </Link>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {recommended.map((t) => {
          const theme = SKILL_THEME[t.skill];
          return (
            <Link
              key={t.id}
              href={`/tests/${t.id}`}
              className={`group rounded-2xl border bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-md dark:bg-zinc-900 ${theme.border}`}
            >
              <div className="flex items-center gap-3">
                <SkillIcon skill={t.skill} />
                <span className={`text-sm font-semibold ${theme.label_text}`}>
                  {theme.label}
                </span>
                <span className="ml-auto rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-500 dark:bg-zinc-800">
                  {t.level}
                </span>
              </div>
              <h3 className="mt-3 line-clamp-2 font-semibold leading-snug">{t.title}</h3>
              <p className="mt-2 text-xs text-zinc-500">
                {t.durationMin} phút · {t.questionCount} câu
              </p>
            </Link>
          );
        })}
      </div>

      <h2 className="mt-10 text-lg font-semibold">Hoạt động gần đây</h2>
      <div className="mt-4 overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        {MOCK_HISTORY.map((a, i) => (
          <Link
            key={a.id}
            href={`/results/${a.id}`}
            className={`flex items-center gap-4 px-5 py-4 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800 ${
              i > 0 ? "border-t border-zinc-100 dark:border-zinc-800" : ""
            }`}
          >
            <SkillIcon skill={a.skill} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{a.title}</p>
              <p className="text-xs text-zinc-500">{a.date}</p>
            </div>
            <BandPill band={a.band} />
          </Link>
        ))}
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  hint,
  accent,
}: {
  label: string;
  value: string;
  hint: string;
  accent: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accent}`} />
      <p className="text-sm text-zinc-500">{label}</p>
      <p className="mt-1 text-3xl font-bold">{value}</p>
      <p className="mt-1 text-xs text-zinc-400">{hint}</p>
    </div>
  );
}
