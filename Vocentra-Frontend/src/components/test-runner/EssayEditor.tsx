"use client";

import { useState } from "react";

export default function EssayEditor({ minWords = 250 }: { minWords?: number }) {
  const [text, setText] = useState("");
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const enough = words >= minWords;

  return (
    <div className="flex flex-1 flex-col">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Bắt đầu viết bài luận của bạn ở đây..."
        className="min-h-[360px] flex-1 resize-none rounded-2xl border border-zinc-200 bg-white p-5 text-sm leading-7 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-200 dark:border-zinc-800 dark:bg-zinc-900"
      />
      <div className="mt-2 flex items-center justify-between text-sm">
        <span className={enough ? "text-green-600" : "text-zinc-500"}>
          {words} từ {enough ? "✓" : `(tối thiểu ${minWords})`}
        </span>
        <span className="text-zinc-400">Tự lưu nháp</span>
      </div>
    </div>
  );
}
