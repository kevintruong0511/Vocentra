"use client";

import { useEffect, useRef, useState } from "react";

type Phase = "idle" | "recording" | "done";

// Mock recorder: mô phỏng giao diện ghi âm. Phase 2 dùng MediaRecorder API thật.
export default function AudioRecorder() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [elapsed, setElapsed] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (phase === "recording") {
      timer.current = setInterval(() => setElapsed((e) => e + 1), 1000);
    }
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [phase]);

  const mm = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const ss = String(elapsed % 60).padStart(2, "0");

  return (
    <div className="flex flex-col items-center rounded-2xl border border-zinc-200 bg-white p-10 dark:border-zinc-800 dark:bg-zinc-900">
      <div
        className={`flex h-24 w-24 items-center justify-center rounded-full text-3xl text-white transition-colors ${
          phase === "recording" ? "animate-pulse bg-red-500" : "bg-rose-600"
        }`}
      >
        {phase === "done" ? "✓" : "🎤"}
      </div>

      <p className="mt-4 text-2xl font-bold tabular-nums">
        {mm}:{ss}
      </p>

      {phase === "idle" && (
        <button
          onClick={() => setPhase("recording")}
          className="mt-6 rounded-full bg-rose-600 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-rose-700"
        >
          Bắt đầu ghi âm
        </button>
      )}
      {phase === "recording" && (
        <button
          onClick={() => setPhase("done")}
          className="mt-6 rounded-full bg-red-500 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-600"
        >
          ■ Dừng ghi âm
        </button>
      )}
      {phase === "done" && (
        <div className="mt-6 flex flex-col items-center gap-3">
          <p className="text-sm text-zinc-500">Đã ghi âm xong. Sẵn sàng nộp để AI chấm.</p>
          <button
            onClick={() => {
              setPhase("idle");
              setElapsed(0);
            }}
            className="text-sm font-medium text-rose-600 hover:underline"
          >
            Ghi âm lại
          </button>
        </div>
      )}
    </div>
  );
}
