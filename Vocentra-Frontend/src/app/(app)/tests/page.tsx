"use client";

import Link from "next/link";
import { useState } from "react";
import SkillIcon from "@/components/SkillIcon";
import { SKILL_THEME } from "@/lib/skill-theme";
import { MOCK_TESTS, type Skill } from "@/lib/mock-data";

const FILTERS: { key: Skill | "ALL"; label: string }[] = [
  { key: "ALL", label: "Tất cả" },
  { key: "LISTENING", label: "Listening" },
  { key: "READING", label: "Reading" },
  { key: "WRITING", label: "Writing" },
  { key: "SPEAKING", label: "Speaking" },
];

export default function TestsPage() {
  const [filter, setFilter] = useState<Skill | "ALL">("ALL");
  const tests =
    filter === "ALL" ? MOCK_TESTS : MOCK_TESTS.filter((t) => t.skill === filter);

  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-10">
      <h1 className="text-2xl font-bold">Ngân hàng đề</h1>
      <p className="mt-1 text-zinc-500">Chọn kỹ năng và đề bạn muốn luyện.</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const active = filter === f.key;
          const activeClass =
            f.key === "ALL"
              ? "bg-indigo-600 text-white"
              : `${SKILL_THEME[f.key].solid} text-white`;
          return (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? activeClass
                  : "border border-zinc-300 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tests.map((t) => {
          const theme = SKILL_THEME[t.skill];
          const ready = t.skill === "READING" || t.skill === "LISTENING";
          return (
            <Link
              key={t.id}
              href={`/tests/${t.id}`}
              className={`group flex flex-col rounded-2xl border bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-md dark:bg-zinc-900 ${theme.border}`}
            >
              <div className="flex items-center gap-3">
                <SkillIcon skill={t.skill} />
                <span className={`text-sm font-semibold ${theme.label_text}`}>
                  {theme.label}
                </span>
                {!ready && (
                  <span className="ml-auto rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-500 dark:bg-zinc-800">
                    Sắp ra mắt
                  </span>
                )}
              </div>
              <h3 className="mt-3 line-clamp-2 font-semibold leading-snug">{t.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm text-zinc-500">{t.description}</p>
              <div className="mt-4 flex items-center gap-2 text-xs text-zinc-400">
                <span className="rounded-full bg-zinc-100 px-2 py-0.5 dark:bg-zinc-800">
                  {t.level}
                </span>
                <span>{t.durationMin} phút</span>
                <span>· {t.questionCount} câu</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
