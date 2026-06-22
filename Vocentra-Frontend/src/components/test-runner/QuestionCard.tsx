"use client";

import { SKILL_THEME } from "@/lib/skill-theme";
import type { MockQuestion, Skill } from "@/lib/mock-data";

interface Props {
  index: number;
  question: MockQuestion;
  value: string;
  skill: Skill;
  onChange: (value: string) => void;
}

export default function QuestionCard({ index, question, value, skill, onChange }: Props) {
  const t = SKILL_THEME[skill];
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 transition-shadow hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex gap-3">
        <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${t.bar}`}>
          {index}
        </span>
        <p className="text-sm font-medium leading-6">{question.prompt}</p>
      </div>

      <div className="mt-3 pl-9">
        {question.type === "FILL_IN_BLANK" ? (
          <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Nhập đáp án..."
            className={`w-full max-w-xs rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm outline-none focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 ${t.ring}`}
          />
        ) : (
          <div className="flex flex-col gap-2">
            {question.options?.map((opt) => {
              const selected = value === opt.key;
              return (
                <label
                  key={opt.key}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 text-sm transition-colors ${
                    selected
                      ? `${t.border} ${t.soft}`
                      : "border-zinc-200 hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800"
                  }`}
                >
                  <input
                    type="radio"
                    name={question.id}
                    checked={selected}
                    onChange={() => onChange(opt.key)}
                    className="h-4 w-4"
                  />
                  {opt.label}
                </label>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
