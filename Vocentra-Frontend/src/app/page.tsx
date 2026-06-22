import Link from "next/link";
import SkillIcon from "@/components/SkillIcon";
import { SKILL_THEME } from "@/lib/skill-theme";
import type { Skill } from "@/lib/mock-data";

const SKILLS: { skill: Skill; desc: string; ready: boolean }[] = [
  {
    skill: "LISTENING",
    desc: "Nghe audio gốc, làm trắc nghiệm và điền từ. Chấm điểm tự động ra band.",
    ready: true,
  },
  {
    skill: "READING",
    desc: "True/False/Not Given, matching headings. Chấm tự động kèm giải thích.",
    ready: true,
  },
  {
    skill: "WRITING",
    desc: "Task 1 & Task 2. AI chấm band và feedback theo từng tiêu chí IELTS.",
    ready: false,
  },
  {
    skill: "SPEAKING",
    desc: "Part 1/2/3. Ghi âm, chuyển lời nói thành văn bản, AI đánh giá band.",
    ready: false,
  },
];

const STEPS = [
  { n: "1", title: "Chọn đề", desc: "Lọc theo kỹ năng và độ khó." },
  { n: "2", title: "Làm bài", desc: "Có đồng hồ đếm giờ, tự lưu tiến trình." },
  { n: "3", title: "Xem kết quả", desc: "Band điểm, đáp án đúng/sai, lịch sử." },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <header className="sticky top-0 z-10 border-b border-zinc-100 bg-white/80 backdrop-blur dark:border-zinc-900 dark:bg-zinc-950/80">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
          <span className="text-xl font-bold tracking-tight">
            Voc<span className="text-indigo-600">entra</span>
          </span>
          <nav className="flex items-center gap-2 text-sm font-medium">
            <Link
              href="/login"
              className="rounded-full px-4 py-2 text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
            >
              Đăng nhập
            </Link>
            <Link
              href="/register"
              className="rounded-full bg-indigo-600 px-4 py-2 text-white transition-colors hover:bg-indigo-700"
            >
              Bắt đầu miễn phí
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex flex-1 flex-col">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-indigo-50 via-white to-white dark:from-indigo-950/30 dark:via-zinc-950 dark:to-zinc-950" />
          <div className="relative mx-auto w-full max-w-5xl px-6 py-24 text-center">
            <span className="inline-block rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950 dark:text-indigo-300">
              Luyện IELTS 4 kỹ năng · Miễn phí
            </span>
            <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl">
              Học tiếng Anh và luyện đề IELTS,
              <br />
              chấm điểm tức thì với{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent">
                AI
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              Listening và Reading chấm tự động ra band điểm. Writing và Speaking
              sẽ có feedback chi tiết từ AI theo đúng tiêu chí IELTS.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/register"
                className="flex h-12 w-full items-center justify-center rounded-full bg-indigo-600 px-8 text-base font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 sm:w-auto"
              >
                Tạo tài khoản miễn phí
              </Link>
              <Link
                href="/tests"
                className="flex h-12 w-full items-center justify-center rounded-full border border-zinc-200 bg-white px-8 text-base font-semibold transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800 sm:w-auto"
              >
                Xem ngân hàng đề
              </Link>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="mx-auto w-full max-w-5xl px-6 py-6">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SKILLS.map(({ skill, desc, ready }) => {
              const t = SKILL_THEME[skill];
              return (
                <div
                  key={skill}
                  className={`group rounded-2xl border bg-white p-6 transition-all hover:-translate-y-0.5 hover:shadow-md dark:bg-zinc-900 ${t.border}`}
                >
                  <SkillIcon skill={skill} size="lg" />
                  <div className="mt-4 flex items-center gap-2">
                    <h3 className={`text-lg font-bold ${t.label_text}`}>{t.label}</h3>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        ready
                          ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300"
                          : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
                      }`}
                    >
                      {ready ? "Có sẵn" : "Sắp ra mắt"}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    {desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Steps */}
        <section className="mx-auto w-full max-w-5xl px-6 py-20">
          <h2 className="text-center text-2xl font-bold tracking-tight">
            Luyện đề trong 3 bước
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {STEPS.map((step) => (
              <div key={step.n} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-500 text-lg font-bold text-white shadow-sm">
                  {step.n}
                </div>
                <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-100 dark:border-zinc-900">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-2 px-6 py-6 text-sm text-zinc-500 sm:flex-row">
          <span>© {new Date().getFullYear()} Vocentra</span>
          <span>Đề luyện tập do Vocentra biên soạn — không sao chép đề thi thật.</span>
        </div>
      </footer>
    </div>
  );
}
