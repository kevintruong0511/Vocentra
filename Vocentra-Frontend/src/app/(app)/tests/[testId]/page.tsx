import Link from "next/link";
import { notFound } from "next/navigation";
import SkillIcon from "@/components/SkillIcon";
import { SKILL_THEME } from "@/lib/skill-theme";
import { getTest } from "@/lib/mock-data";

export default async function TestIntroPage({
  params,
}: {
  params: Promise<{ testId: string }>;
}) {
  const { testId } = await params;
  const test = getTest(testId);
  if (!test) notFound();

  const theme = SKILL_THEME[test.skill];

  const instructions: Record<string, string[]> = {
    READING: [
      "Đọc kỹ passage rồi trả lời các câu hỏi bên phải.",
      "Đồng hồ đếm ngược; bài tự lưu khi bạn chọn đáp án.",
      "Nộp bài để xem band điểm và đáp án đúng/sai.",
    ],
    LISTENING: [
      "Audio chỉ phát MỘT lần, hãy chuẩn bị sẵn sàng.",
      "Vừa nghe vừa điền đáp án; không tua lại được.",
      "Nộp bài để xem band điểm tự động.",
    ],
    WRITING: [
      "Viết tối thiểu 250 từ trong thời gian quy định.",
      "Bài sẽ được AI chấm theo 4 tiêu chí IELTS.",
      "(Tính năng chấm AI thuộc giai đoạn sắp ra mắt.)",
    ],
    SPEAKING: [
      "Có 1 phút chuẩn bị, sau đó ghi âm 1-2 phút.",
      "Ghi âm được chuyển thành văn bản và AI đánh giá.",
      "(Tính năng chấm AI thuộc giai đoạn sắp ra mắt.)",
    ],
  };

  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-12">
      <Link href="/tests" className="text-sm text-zinc-500 hover:underline">
        ← Ngân hàng đề
      </Link>

      <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className={`h-1.5 bg-gradient-to-r ${theme.gradient}`} />
        <div className="p-8">
          <div className="flex items-center gap-3">
            <SkillIcon skill={test.skill} size="lg" />
            <div>
              <p className={`text-sm font-semibold ${theme.label_text}`}>{theme.label}</p>
              <span className="text-xs text-zinc-400">{test.level}</span>
            </div>
          </div>

          <h1 className="mt-5 text-2xl font-bold leading-snug">{test.title}</h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">{test.description}</p>

          <div className="mt-6 grid grid-cols-3 gap-4 rounded-xl border border-zinc-100 bg-zinc-50 p-4 text-sm dark:border-zinc-800 dark:bg-zinc-950">
            <Stat label="Thời gian" value={`${test.durationMin} phút`} />
            <Stat label="Số câu" value={String(test.questionCount)} />
            <Stat label="Dạng" value={theme.label} />
          </div>

          <h2 className="mt-6 text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Hướng dẫn
          </h2>
          <ul className="mt-2 space-y-2">
            {instructions[test.skill].map((line, i) => (
              <li key={i} className="flex gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                <span className={theme.label_text}>•</span>
                {line}
              </li>
            ))}
          </ul>

          <Link
            href={`/tests/${test.id}/attempt`}
            className={`mt-8 flex h-12 w-full items-center justify-center rounded-full text-base font-semibold text-white shadow-sm transition-colors ${theme.solid}`}
          >
            Bắt đầu làm bài
          </Link>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-zinc-400">{label}</p>
      <p className="mt-0.5 font-semibold">{value}</p>
    </div>
  );
}
