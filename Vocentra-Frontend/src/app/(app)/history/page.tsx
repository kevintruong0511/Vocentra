import Link from "next/link";
import BandPill from "@/components/BandPill";
import SkillIcon from "@/components/SkillIcon";
import { SKILL_THEME } from "@/lib/skill-theme";
import { MOCK_HISTORY } from "@/lib/mock-data";

export default function HistoryPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-10">
      <h1 className="text-2xl font-bold">Lịch sử làm bài</h1>
      <p className="mt-1 text-zinc-500">Xem lại kết quả và tiến bộ của bạn.</p>

      <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="grid grid-cols-12 gap-2 border-b border-zinc-100 px-5 py-3 text-xs font-semibold uppercase tracking-wide text-zinc-400 dark:border-zinc-800">
          <span className="col-span-6">Đề thi</span>
          <span className="col-span-2">Kỹ năng</span>
          <span className="col-span-2">Ngày</span>
          <span className="col-span-2 text-right">Band</span>
        </div>
        {MOCK_HISTORY.map((a) => (
          <Link
            key={a.id}
            href={`/results/${a.id}`}
            className="grid grid-cols-12 items-center gap-2 border-t border-zinc-100 px-5 py-4 text-sm transition-colors first:border-t-0 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800"
          >
            <span className="col-span-6 flex min-w-0 items-center gap-3">
              <SkillIcon skill={a.skill} size="sm" />
              <span className="truncate font-medium">{a.title}</span>
            </span>
            <span className={`col-span-2 text-sm font-medium ${SKILL_THEME[a.skill].label_text}`}>
              {SKILL_THEME[a.skill].label}
            </span>
            <span className="col-span-2 text-zinc-500">{a.date}</span>
            <span className="col-span-2 flex justify-end">
              <BandPill band={a.band} />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
