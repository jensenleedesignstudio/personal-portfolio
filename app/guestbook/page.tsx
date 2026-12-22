"use client";

import Image from "next/image";
import { useState } from "react";
import Sketch, { type Stroke } from "./Sketch";

const rule = "linear-gradient(#fff2 1px, transparent 1px)";
const papers = [
  { name: "lined", background: rule, icon: "M4 6h16M4 12h16M4 18h16" },
  { name: "grid", background: `${rule}, linear-gradient(90deg, #fff2 1px, transparent 1px)`, icon: "M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18" },
  { name: "blank", background: "none", icon: "M4 3h16v18H4z" },
];

export default function GuestbookPage() {
  const [paper, setPaper] = useState(papers[2]);
  const [strokes, setStrokes] = useState<Stroke[]>([]);

  return (
    <main className="guestbook flex min-w-0 flex-col gap-8 md:contents">
      <div className="text-sm leading-relaxed text-stone-200 md:col-start-1 md:row-start-2 md:pt-6 lg:text-[15px]">
        <p>leave a note, a doodle, or a song i should hear.</p>
        <p className="mt-2 text-xs text-stone-300">draft only · notes aren&apos;t saved yet</p>
      </div>

      <section aria-label="Guestbook page" className="relative mx-auto w-full max-w-[480px] -rotate-2 text-[#f5e8e4] md:col-start-2 md:row-start-1 md:row-span-2">
        <Image src="/guestbook.webp" alt="" width={1157} height={1360} unoptimized loading="eager"
          className="pointer-events-none w-full drop-shadow-[5px_18px_20px_#1807108c] select-none" />

        <div className="absolute left-[14%] top-[7%] right-[10.6%] bottom-[6.3%] @container flex flex-col gap-3">
          <div className="flex items-baseline justify-between text-stone-200">
            <input aria-label="Your name" placeholder="your name" maxLength={32}
              className="w-1/2 border-b border-white/35 pb-1 placeholder:text-stone-300 focus:border-white focus:outline-none" />
            <span className="text-xs">no. 01</span>
          </div>
          <div className="relative mb-24 min-h-0 flex-1 bg-[size:28px_28px] @[320px]:mb-14"
            style={{ backgroundImage: paper.background }}>
            <textarea aria-label="Your note" maxLength={500}
              className="size-full resize-none leading-7 focus-visible:outline-1 focus-visible:outline-white/35" />
            <Sketch strokes={strokes} onChange={setStrokes} />
          </div>
        </div>

        <div role="group" aria-label="Paper style" className="absolute top-[9.5%] left-[96.7%] flex h-[24.5%] w-8 -translate-x-1/2 flex-col text-stone-900">
          {papers.map(option => (
            <button key={option.name} type="button" title={`${option.name} paper`} aria-label={`${option.name} paper`}
              aria-pressed={paper === option} onClick={() => setPaper(option)}
              className="grid flex-1 cursor-pointer place-items-center rounded-sm opacity-60 hover:opacity-100 aria-pressed:opacity-100">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth={paper === option ? 2.8 : 1.7} aria-hidden="true">
                <path d={option.icon} />
              </svg>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
