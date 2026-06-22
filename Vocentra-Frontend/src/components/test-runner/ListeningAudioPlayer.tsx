"use client";

import { useEffect, useRef, useState } from "react";

// Mock audio player: mô phỏng nghe một lần. Phase 1 sẽ stream audio thật.
const TOTAL = 90; // giây (giả lập)

export default function ListeningAudioPlayer() {
  const [playing, setPlaying] = useState(false);
  const [played, setPlayed] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (playing) {
      timer.current = setInterval(() => {
        setElapsed((e) => {
          if (e >= TOTAL) {
            setPlaying(false);
            return TOTAL;
          }
          return e + 1;
        });
      }, 1000);
    }
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [playing]);

  function start() {
    if (played) return;
    setPlaying(true);
    setPlayed(true);
  }

  const pct = Math.round((elapsed / TOTAL) * 100);
  const done = elapsed >= TOTAL;

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-center gap-4">
        <button
          onClick={start}
          disabled={played}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-600 text-lg text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {done ? "✓" : playing ? "❚❚" : "▶"}
        </button>
        <div className="flex-1">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">Section 1 — Library Orientation</span>
            <span className="tabular-nums text-zinc-500">
              {String(Math.floor(elapsed / 60)).padStart(2, "0")}:
              {String(elapsed % 60).padStart(2, "0")} / 01:30
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
            <div
              className="h-full bg-blue-600 transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>
      <p className="mt-3 text-xs text-amber-600 dark:text-amber-400">
        ⚠ Audio chỉ phát một lần và không thể tua lại — giống thi thật.
      </p>
    </div>
  );
}
