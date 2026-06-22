"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import CountdownTimer from "@/components/test-runner/CountdownTimer";
import QuestionCard from "@/components/test-runner/QuestionCard";
import ListeningAudioPlayer from "@/components/test-runner/ListeningAudioPlayer";
import EssayEditor from "@/components/test-runner/EssayEditor";
import AudioRecorder from "@/components/test-runner/AudioRecorder";
import { getTest } from "@/lib/mock-data";
import { SKILL_THEME } from "@/lib/skill-theme";

export default function AttemptPage() {
  const params = useParams<{ testId: string }>();
  const router = useRouter();
  const test = getTest(params.testId);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  if (!test) {
    return <div className="p-10">Không tìm thấy đề.</div>;
  }

  const theme = SKILL_THEME[test.skill];
  const answered = Object.values(answers).filter(Boolean).length;
  const total = test.questions.length;
  const pct = total ? Math.round((answered / total) * 100) : 0;

  function submit() {
    router.push(`/results/${test!.id}`);
  }

  return (
    <div className="flex min-h-screen flex-1 flex-col bg-zinc-50 dark:bg-zinc-950">
      {/* Top bar (TestRunnerShell) */}
      <div className={`h-1 bg-gradient-to-r ${theme.gradient}`} />
      <header className="sticky top-0 z-10 flex items-center gap-4 border-b border-zinc-200 bg-white px-6 py-3 dark:border-zinc-800 dark:bg-zinc-900">
        <Link href={`/tests/${test.id}`} className="text-sm text-zinc-500 hover:underline">
          ← Thoát
        </Link>
        <h1 className="hidden flex-1 truncate text-sm font-semibold sm:block">
          {test.title}
        </h1>
        <CountdownTimer minutes={test.durationMin} />
        <button
          onClick={submit}
          className={`rounded-full px-5 py-1.5 text-sm font-semibold text-white transition-colors ${theme.solid}`}
        >
          Nộp bài
        </button>
      </header>

      {total > 0 && (
        <div className="border-b border-zinc-200 bg-white px-6 py-2 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mx-auto flex max-w-6xl items-center gap-3 text-xs text-zinc-500">
            <span>
              Đã trả lời {answered}/{total}
            </span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
              <div className={`h-full transition-all ${theme.bar}`} style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>
      )}

      <main className="flex-1">
        {test.skill === "READING" && (
          <ReadingLayout test={test} answers={answers} setAnswers={setAnswers} />
        )}
        {test.skill === "LISTENING" && (
          <ListeningLayout test={test} answers={answers} setAnswers={setAnswers} />
        )}
        {test.skill === "WRITING" && <WritingLayout test={test} />}
        {test.skill === "SPEAKING" && <SpeakingLayout test={test} />}
      </main>
    </div>
  );
}

type LayoutProps = {
  test: NonNullable<ReturnType<typeof getTest>>;
  answers: Record<string, string>;
  setAnswers: React.Dispatch<React.SetStateAction<Record<string, string>>>;
};

function Questions({ test, answers, setAnswers }: LayoutProps) {
  return (
    <div className="flex flex-col gap-3">
      {test.questions.map((q, i) => (
        <QuestionCard
          key={q.id}
          index={i + 1}
          question={q}
          skill={test.skill}
          value={answers[q.id] ?? ""}
          onChange={(v) => setAnswers((prev) => ({ ...prev, [q.id]: v }))}
        />
      ))}
    </div>
  );
}

function ReadingLayout(props: LayoutProps) {
  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-6 py-6 lg:grid-cols-2">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 lg:max-h-[calc(100vh-160px)] lg:overflow-y-auto dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-400">
          Reading Passage
        </h2>
        {props.test.passage?.split("\n\n").map((para, i) => (
          <p key={i} className="mb-4 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
            {para}
          </p>
        ))}
      </div>
      <div className="lg:max-h-[calc(100vh-160px)] lg:overflow-y-auto">
        <Questions {...props} />
      </div>
    </div>
  );
}

function ListeningLayout(props: LayoutProps) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-6">
      <ListeningAudioPlayer />
      <Questions {...props} />
    </div>
  );
}

function PromptBox({ text }: { text: string }) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-400">
        Đề bài
      </h2>
      <p className="whitespace-pre-line text-sm leading-7 text-zinc-700 dark:text-zinc-300">
        {text}
      </p>
    </div>
  );
}

function WritingLayout({ test }: { test: LayoutProps["test"] }) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4 px-6 py-6">
      <PromptBox text={test.prompt ?? ""} />
      <EssayEditor minWords={250} />
    </div>
  );
}

function SpeakingLayout({ test }: { test: LayoutProps["test"] }) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-6">
      <PromptBox text={test.prompt ?? ""} />
      <AudioRecorder />
    </div>
  );
}
