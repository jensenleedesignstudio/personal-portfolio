"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Sketch, { Ink, type Stroke } from "./Sketch";
import confetti from "canvas-confetti";

const rule = "linear-gradient(#fff2 1px, transparent 1px)";
const papers = [
  { name: "lined", background: rule, icon: "M4 6h16M4 12h16M4 18h16" },
  { name: "grid", background: `${rule}, linear-gradient(90deg, #fff2 1px, transparent 1px)`, icon: "M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18" },
  { name: "blank", background: "none", icon: "M4 3h16v18H4z" },
];

type Entry = { name: string; note: string; paper: string; strokes: Stroke[] };

export default function GuestbookPage() {
  const [paper, setPaper] = useState(papers[2]);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [count, setCount] = useState(0);
  const [saved, setSaved] = useState<{ page: number; entry: Entry } | null>(null);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function refresh() {
      try {
        const response = await fetch("/api/guestbook", { signal: controller.signal });
        if (!response.ok) throw new Error();
        const data = await response.json();
        setCount(previous => Math.max(previous, data.count));
      } catch {
        if (!controller.signal.aborted) setStatus("couldn’t load the guestbook.");
      }
    }
    refresh();
    window.addEventListener("focus", refresh);
    return () => {
      controller.abort();
      window.removeEventListener("focus", refresh);
    };
  }, []);

  async function openPage(page: number) {
    setStatus("");
    if (page > count) {
      setSaved(null);
      return;
    }
    setBusy(true);
    try {
      const response = await fetch(`/api/guestbook?page=${page}`);
      const data = await response.json();
      if (!response.ok || !data.entry) throw new Error();
      setCount(data.count);
      setSaved({ page, entry: data.entry });
    } catch {
      setStatus("couldn’t load that page. try again.");
    } finally {
      setBusy(false);
    }
  }

  async function sign() {
    const entry = { name: name.trim() || "anonymous", note, strokes, paper: paper.name };
    setBusy(true);
    setStatus("signing…");
    try {
      const response = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
      });
      const data = await response.json();
      if (!response.ok) {
        setStatus(data.error);
        return;
      }
      setCount(data.count);
      setSaved({ page: data.count, entry });
      setStatus("");

      confetti({
        particleCount: 65,
        spread: 100,
        startVelocity: 28,
        gravity: 0.7,
        ticks: 120,
        scalar: 0.85,
        shapes: ["star", "circle"],
        colors: ["#fff5e5", "#fff18c", "#ffa4db", "#99efaa", "#a2bdfa"],
        origin: { x: 0.75, y: 0.7 },
        disableForReducedMotion: true,
      });

      
      setName("");
      setNote("");
      setStrokes([]);
      setPaper(papers[2]);
    } catch {
      setStatus("couldn’t confirm your signature. your draft is still here.");
    } finally {
      setBusy(false);
    }
  }

  const page = saved?.page ?? count + 1;
  const current = saved ? papers.find(p => p.name === saved.entry.paper)! : paper;
  const readOnly = Boolean(saved) || busy;

  return (
    <main className="guestbook flex min-w-0 flex-col gap-8 md:contents">
      <div className="text-sm leading-relaxed text-stone-200 md:col-start-1 md:row-start-2 md:pt-6 lg:text-[15px]">
        <p>leave a note, a doodle, or a song i should hear.</p>
        <p role="status" className="text-sm">{status}</p>
      </div>

      <section aria-label="Guestbook page" className="relative mx-auto w-full max-w-[480px] -rotate-2 text-[#f5e8e4] md:col-start-2 md:row-start-1 md:row-span-2">
        <Image src="/guestbook.webp" alt="" width={1157} height={1360} unoptimized loading="eager"
          className="pointer-events-none w-full drop-shadow-[5px_18px_20px_#1807108c] select-none" />

        <div inert={busy} className="absolute left-[14%] top-[7%] right-[10.6%] bottom-[6.3%] @container flex flex-col gap-3">
          <div className="grid grid-cols-2 items-baseline text-stone-200">
            <input aria-label={saved ? "Signed by" : "Your name"} value={saved?.entry.name ?? name}
              onChange={event => setName(event.target.value)} readOnly={readOnly} placeholder="your name" maxLength={32}
              className="w-full border-b border-white/35 pb-1 placeholder:text-stone-300 focus:border-white focus:outline-none" />
            <span className="justify-self-end text-xs">no. {String(page).padStart(2, "0")}</span>
            <div role="group" aria-label="Browse signed pages" className="col-span-2 flex items-center justify-self-end gap-1 text-xs">
              <button type="button" aria-label="Previous page" disabled={busy || page === 1}
                onClick={() => openPage(page - 1)} className="size-7 cursor-pointer rounded hover:enabled:bg-white/10 disabled:cursor-default disabled:opacity-40">←</button>
              <span>{count} signed {count === 1 ? "page" : "pages"}</span>
              <button type="button" aria-label="Next page" disabled={busy || !saved}
                onClick={() => openPage(page + 1)} className="size-7 cursor-pointer rounded hover:enabled:bg-white/10 disabled:cursor-default disabled:opacity-40">→</button>
            </div>
          </div>
          <div className="relative mb-24 min-h-0 flex-1 bg-[size:28px_28px] @[346px]:mb-14"
            style={{ backgroundImage: current.background }}>
            <textarea aria-label={saved ? "Guest note" : "Your note"} maxLength={500}
              value={saved?.entry.note ?? note} onChange={event => setNote(event.target.value)} readOnly={readOnly}
              className="size-full resize-none leading-7 focus-visible:outline-1 focus-visible:outline-white/35" />
            {saved ? (
              <>
                <svg viewBox="0 0 360 400" preserveAspectRatio="none" aria-label="Guest drawing" className="pointer-events-none absolute inset-0 size-full">
                  <Ink strokes={saved.entry.strokes} />
                </svg>
                <div className="absolute top-full mt-2 flex w-full justify-end border-t border-white/20 pt-2">
                  <button type="button" className="cursor-pointer py-1 text-sm hover:underline" disabled={busy}
                    onClick={() => openPage(count + 1)}>back to my page →</button>
                </div>
              </>
            ) : (
              <Sketch strokes={strokes} onChange={setStrokes}>
                <button type="button" aria-label="Sign and publish page" onClick={sign}
                  disabled={busy || (!note.trim() && !strokes.length)}
                  className="rounded bg-[#fae8d2] px-2 py-2 text-sm text-[#301925] hover:!bg-white disabled:opacity-70">
                  sign
                </button>
              </Sketch>
            )}
          </div>
        </div>

        <div role="group" aria-label="Paper style" className="absolute top-[9.5%] left-[96.7%] flex h-[24.5%] w-8 -translate-x-1/2 flex-col text-stone-900">
          {papers.map(option => (
            <button key={option.name} type="button" title={`${option.name} paper`} aria-label={`${option.name} paper`}
              aria-pressed={current === option} disabled={readOnly} onClick={() => setPaper(option)}
              className="grid flex-1 cursor-pointer place-items-center rounded-sm opacity-60 hover:opacity-100 aria-pressed:opacity-100">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth={current === option ? 2.8 : 1.7} aria-hidden="true">
                <path d={option.icon} />
              </svg>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
