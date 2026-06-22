import Link from "next/link";
import { notFound } from "next/navigation";
import BandRing from "@/components/BandRing";
import SkillIcon from "@/components/SkillIcon";
import { SKILL_THEME } from "@/lib/skill-theme";
import {
  getAttempt,
  getTest,
  type Skill,
  type MockQuestion,
} from "@/lib/mock-data";

// Đáp án giả lập của người dùng để minh hoạ màn review.
const FAKE_USER_ANSWERS: Record<string, string> = {
  rq1: "FALSE",
  rq2: "TRUE",
  rq3: "A",
  rq4: "lungs",
  rq5: "ii",
  lq1: "9",
  lq2: "B",
  lq3: "10",
  lq4: "A",
};

export default async function ResultsPage({
  params,
}: {
  params: Promise<{ attemptId: string }>;
}) {
  const { attemptId } = await params;

  const attempt = getAttempt(attemptId);
  const test = getTest(attempt?.testId ?? attemptId);
  if (!test) notFound();

  const skill = test.skill as Skill;
  const theme = SKILL_THEME[skill];
  const aiGraded = skill === "WRITING" || skill === "SPEAKING";
  const band = attempt?.band ?? (aiGraded ? 6.5 : 7.0);
  const rawScore = attempt?.rawScore ?? "32/40";

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-10">
      <Link href="/history" className="text-sm text-zinc-500 hover:underline">
        ← Lịch sử
      </Link>

      {/* Band score header */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className={`h-1.5 bg-gradient-to-r ${theme.gradient}`} />
        <div className="flex flex-col items-center p-8 text-center">
          <div className="flex items-center gap-2">
            <SkillIcon skill={skill} size="sm" />
            <span className={`text-sm font-semibold ${theme.label_text}`}>{theme.label}</span>
          </div>
          <h1 className="mt-2 text-lg font-semibold">{test.title}</h1>
          <div className="mt-6">
            <BandRing band={band} skill={skill} />
          </div>
          {!aiGraded && (
            <p className="mt-4 text-sm text-zinc-500">
              Số câu đúng:{" "}
              <span className="font-semibold text-zinc-700 dark:text-zinc-200">{rawScore}</span>
            </p>
          )}
        </div>
      </div>

      {aiGraded ? (
        <AiFeedback skill={skill} />
      ) : (
        <QuestionReview questions={test.questions} skill={skill} />
      )}

      <div className="mt-8 flex gap-3">
        <Link
          href={`/tests/${test.id}`}
          className={`flex-1 rounded-full py-3 text-center text-sm font-semibold text-white shadow-sm transition-colors ${theme.solid}`}
        >
          Làm lại đề này
        </Link>
        <Link
          href="/tests"
          className="flex-1 rounded-full border border-zinc-300 py-3 text-center text-sm font-semibold transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-900"
        >
          Đề khác
        </Link>
      </div>
    </div>
  );
}

function QuestionReview({
  questions,
  skill,
}: {
  questions: MockQuestion[];
  skill: Skill;
}) {
  return (
    <div className="mt-8">
      <h2 className="mb-3 text-lg font-semibold">Chi tiết đáp án</h2>
      <div className="flex flex-col gap-3">
        {questions.map((q, i) => {
          const userAns = FAKE_USER_ANSWERS[q.id] ?? "";
          const correct = userAns === q.correct;
          const labelOf = (key: string) =>
            q.options?.find((o) => o.key === key)?.label ?? key;
          return (
            <div
              key={q.id}
              className={`rounded-xl border bg-white p-4 dark:bg-zinc-900 ${
                correct
                  ? "border-green-200 dark:border-green-900"
                  : "border-red-200 dark:border-red-900"
              }`}
            >
              <div className="flex gap-3">
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${
                    correct ? "bg-green-600" : "bg-red-500"
                  }`}
                >
                  {correct ? "✓" : "✕"}
                </span>
                <p className="text-sm font-medium leading-6">
                  {i + 1}. {q.prompt}
                </p>
              </div>
              <div className="mt-2 pl-9 text-sm">
                <p className={correct ? "text-green-600" : "text-red-500"}>
                  Bạn chọn: {labelOf(userAns) || "(bỏ trống)"}
                </p>
                {!correct && (
                  <p className="text-green-600">Đáp án đúng: {labelOf(q.correct)}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const WRITING_CRITERIA = [
  { key: "Task Response", band: 6.5, note: "Trả lời đủ ý nhưng một số luận điểm chưa được phát triển sâu." },
  { key: "Coherence & Cohesion", band: 7.0, note: "Bố cục rõ ràng, dùng từ nối hợp lý." },
  { key: "Lexical Resource", band: 6.0, note: "Vốn từ ổn, còn lặp một số từ phổ biến." },
  { key: "Grammatical Range", band: 6.5, note: "Câu phức tốt, còn vài lỗi mạo từ và giới từ." },
];

const SPEAKING_CRITERIA = [
  { key: "Fluency & Coherence", band: 6.5, note: "Nói khá trôi chảy, đôi chỗ ngập ngừng tìm từ." },
  { key: "Lexical Resource", band: 6.5, note: "Dùng được một số collocation tự nhiên." },
  { key: "Grammatical Range", band: 6.0, note: "Chủ yếu câu đơn, cần thêm câu phức." },
  { key: "Pronunciation", band: 7.0, note: "Phát âm rõ, trọng âm từ tốt." },
];

function AiFeedback({ skill }: { skill: Skill }) {
  const theme = SKILL_THEME[skill];
  const criteria = skill === "WRITING" ? WRITING_CRITERIA : SPEAKING_CRITERIA;
  return (
    <div className="mt-8">
      <div className="mb-3 flex items-center gap-2">
        <h2 className="text-lg font-semibold">Nhận xét từ AI</h2>
        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-950 dark:text-amber-300">
          Demo — tính năng sắp ra mắt
        </span>
      </div>
      <div className="flex flex-col gap-3">
        {criteria.map((c) => (
          <div
            key={c.key}
            className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">{c.key}</span>
              <span className={`rounded-full px-2.5 py-0.5 text-sm font-semibold text-white ${theme.solid}`}>
                {c.band.toFixed(1)}
              </span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${theme.gradient}`}
                style={{ width: `${(c.band / 9) * 100}%` }}
              />
            </div>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{c.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
