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

type Entry = { name: string; note: string; paper: string; strokes: Stroke[]; removed?: boolean };

type SavedPage = { page: number; entry: Entry } | null;

export default function GuestbookPage() {
  const [paper, setPaper] = useState(papers[2]);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [admin, setAdmin] = useState(false);
  const [count, setCount] = useState(0);
  const [saved, setSaved] = useState<SavedPage>(null);
  const [turn, setTurn] = useState<{ previous: SavedPage; backwards: boolean } | null>(null);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function refresh() {
      try {
        const response = await fetch("/api/guestbook", { signal: controller.signal });
        if (!response.ok) throw new Error();
        const data = await response.json();
        setAdmin(data.admin);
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

  function showPage(next: SavedPage) {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const backwards = next !== null && (!saved || next.page < saved.page);
      setTurn({ previous: saved, backwards });
    }
    setSaved(next);
  }

  async function openPage(page: number) {
    setStatus("");
    if (page > count) {
      showPage(null);
      return;
    }
    setBusy(true);
    try {
      const response = await fetch(`/api/guestbook?page=${page}`);
      const data = await response.json();
      if (!response.ok || !data.entry) throw new Error();
      setAdmin(data.admin);
      setCount(data.count);
      showPage({ page, entry: data.entry });
    } catch {
      setStatus("couldn’t load that page. try again.");
    } finally {
      setBusy(false);
    }
  }

  async function deletePage(page: number) {
    if (!window.confirm(`Permanently delete the name, note and drawing on page ${page}? This can’t be undone.`)) return;
    setBusy(true);
    setStatus("");
    try {
      const response = await fetch(`/api/guestbook?page=${page}`, { method: "DELETE" });
      const data = await response.json();
      if (!response.ok) {
        if (response.status === 403) setAdmin(false);
        setStatus(data.error);
        return;
      }
      setSaved({ page, entry: data.entry });
      setStatus("page deleted.");
    } catch {
      setStatus("couldn’t confirm deletion. refresh to check.");
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    setBusy(true);
    try {
      const response = await fetch("/guestbook/admin", { method: "DELETE" });
      if (!response.ok) throw new Error();
      setAdmin(false);
      setStatus("signed out.");
    } catch {
      setStatus("couldn’t sign out. try again.");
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

  const paperFor = (view: SavedPage) => view ? papers.find(p => p.name === view.entry.paper)! : paper;
  const current = paperFor(saved);
  const locked = busy || !!turn;

  function renderSheet(view: SavedPage, layer: "old" | "new") {
    const page = view?.page ?? count + 1;
    const readOnly = Boolean(view) || locked;
    const moving = turn && (turn.backwards ? layer === "new" : layer === "old");

    return (
      <div key={view?.page ?? "draft"} aria-hidden={turn && layer === "old" ? true : undefined}
        className={moving ? "guest-sheet turning" : "guest-sheet"}
        onAnimationEnd={moving ? event => {
          if (event.animationName === "turn-sheet") setTurn(null);
        } : undefined}>
        <div inert={locked} className="absolute left-[14%] top-[7%] right-[10.6%] bottom-[6.3%] @container flex flex-col gap-3">
          <div className="grid grid-cols-2 items-baseline text-stone-200">
            <input aria-label={view ? "Signed by" : "Your name"} value={view?.entry.name ?? name}
              onChange={event => setName(event.target.value)} readOnly={readOnly} placeholder={view?.entry.removed ? "" : "your name"} maxLength={32}
              className="w-full border-b border-white/35 pb-1 placeholder:text-stone-300 focus:border-white focus:outline-none" />
            <span className="justify-self-end text-xs">no. {String(page).padStart(2, "0")}</span>
            <div role="group" aria-label="Browse signed pages" className="col-span-2 flex items-center justify-self-end gap-1 text-xs">
              <button type="button" aria-label="Previous page" disabled={locked || page === 1}
                onClick={() => openPage(page - 1)} className="size-7 cursor-pointer rounded hover:enabled:bg-white/10 disabled:cursor-default disabled:opacity-40">←</button>
              <span>{count} signed {count === 1 ? "page" : "pages"}</span>
              <button type="button" aria-label="Next page" disabled={locked || !view}
                onClick={() => openPage(page + 1)} className="size-7 cursor-pointer rounded hover:enabled:bg-white/10 disabled:cursor-default disabled:opacity-40">→</button>
            </div>
          </div>
          <div className="relative mb-24 min-h-0 flex-1 bg-[size:28px_28px] @[346px]:mb-14"
            style={{ backgroundImage: paperFor(view).background }}>
            {view?.entry.removed ? (
              <p className="grid h-full place-items-center text-center text-xs italic text-stone-400">
                this page has been torn out.
              </p>
            ) : (
              <textarea aria-label={view ? "Guest note" : "Your note"} maxLength={500}
                value={view?.entry.note ?? note} onChange={event => setNote(event.target.value)} readOnly={readOnly}
                className="size-full resize-none leading-7 focus-visible:outline-1 focus-visible:outline-white/35" />
            )}
            {view ? (
              <>
                <svg viewBox="0 0 360 400" preserveAspectRatio="none" aria-label="Guest drawing" className="pointer-events-none absolute inset-0 size-full">
                  <Ink strokes={view.entry.strokes} />
                </svg>
                <div className="absolute top-full mt-2 flex w-full justify-end border-t border-white/20 pt-2">
                  {admin && !view.entry.removed && (
                    <button type="button" aria-label={`Delete page ${page}`} title="delete page" disabled={locked}
                      onClick={() => deletePage(page)}
                      className="mr-auto grid size-8 cursor-pointer place-items-center rounded text-pink-200 hover:bg-white/10">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7" />
                      </svg>
                    </button>
                  )}
                  <button type="button" className="cursor-pointer py-1 text-sm hover:underline" disabled={locked}
                    onClick={() => openPage(count + 1)}>back to my page →</button>
                </div>
              </>
            ) : (
              <Sketch strokes={strokes} onChange={setStrokes}>
                <button type="button" aria-label="Sign and publish page" onClick={sign}
                  disabled={locked || (!note.trim() && !strokes.length)}
                  className="rounded bg-[#fae8d2] px-2 py-2 text-sm text-[#301925] hover:!bg-white disabled:opacity-70">
                  sign
                </button>
              </Sketch>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <main className="guestbook flex min-w-0 flex-col gap-8 md:contents">
      <div className="text-sm leading-relaxed text-stone-200 md:col-start-1 md:row-start-2 md:pt-6 lg:text-[15px]">
        <p>leave a note, a doodle, or a song i should hear.</p>
        {admin && (
          <p className="mt-3 text-xs text-pink-200">
            admin · <button type="button" onClick={signOut} disabled={locked} className="cursor-pointer underline">sign out</button>
          </p>
        )}
        <p role="status" className="text-sm">{status}</p>
      </div>

      <section aria-label="Guestbook page" data-turn={turn ? (turn.backwards ? "back" : "forward") : undefined} className="relative mx-auto w-full max-w-[480px] -rotate-2 text-[#f5e8e4] md:col-start-2 md:row-start-1 md:row-span-2">
        <Image src="/guestbook.webp" alt="" width={1157} height={1360} unoptimized loading="eager"
          className="pointer-events-none w-full drop-shadow-[5px_18px_20px_#1807108c] select-none" />

        {renderSheet(turn ? turn.previous : saved, "old")}
        {turn && renderSheet(saved, "new")}

        <div role="group" aria-label="Paper style" className="absolute top-[9.5%] left-[96.7%] flex h-[24.5%] w-8 -translate-x-1/2 flex-col text-stone-900">
          {papers.map(option => (
            <button key={option.name} type="button" title={`${option.name} paper`} aria-label={`${option.name} paper`}
              aria-pressed={current === option} disabled={!!saved || locked} onClick={() => setPaper(option)}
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
