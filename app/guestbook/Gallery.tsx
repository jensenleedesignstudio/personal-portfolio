import { memo, useEffect, useRef, useState } from "react";
import { Ink } from "./Sketch";
import { papers, type SignedPage } from "./paper";

function GridIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />
    </svg>
  );
}

const Preview = memo(function Preview({ item, large = false }: { item: SignedPage; large?: boolean }) {
  const { page, entry } = item;
  const paper = papers.find(p => p.name === entry.paper);

  return (
    <span className="relative block aspect-[1157/1360] w-full bg-[url('/guestbook.webp')] bg-contain bg-no-repeat text-left @container">
      <span className="absolute right-[11%] top-[7%] left-[14%] flex items-baseline justify-between gap-[1.5cqw]">
        <span className={`border-b border-white/35 pb-[1cqw] ${large ? "wrap-anywhere text-[min(4.6cqw,24px)] leading-tight" : "truncate text-[max(9px,4.6cqw)]"}`}>{entry.name}</span>
        {!large && <span className="shrink-0 text-[max(7px,3.4cqw)] text-stone-300">no. {String(page).padStart(2, "0")}</span>}
      </span>
      <span className="absolute right-[11%] top-[19%] bottom-[9%] left-[14%]">
        <span className={`block size-full whitespace-pre-wrap wrap-anywhere leading-[max(1.5em,5.84cqw)] bg-[size:1lh_1lh]
          ${large ? "overflow-y-auto overscroll-contain text-[max(14px,3.35cqw)]" : "overflow-hidden text-[max(7px,3.35cqw)]"}`}
          style={{ backgroundImage: paper?.background }}>{entry.note}</span>
        <svg viewBox="0 0 360 400" preserveAspectRatio="none" aria-label="Guest drawing"
          className="pointer-events-none absolute inset-0 size-full">
          <Ink strokes={entry.strokes} />
        </svg>
      </span>
    </span>
  );
});

export default function Gallery({ disabled }: { disabled: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const more = useRef<HTMLDivElement>(null);
  const tile = useRef<HTMLButtonElement>(null);
  const [pages, setPages] = useState<SignedPage[]>([]);
  const [next, setNext] = useState<number | "latest">(0);
  const [error, setError] = useState(false);
  const [index, setIndex] = useState<number | null>(null);

  // Fetch another batch near the end of either the grid or the enlarged pages.
  const nearEnd = index !== null && index >= pages.length - 2;
  useEffect(() => {
    if (!next || error) return;
    const controller = new AbortController();
    const observer = new IntersectionObserver(async ([target]) => {
      if (controller.signal.aborted || (!target.isIntersecting && !nearEnd)) return;
      observer.disconnect();
      try {
        const response = await fetch(`/api/guestbook?gallery=${next}`, { signal: controller.signal });
        if (!response.ok) throw new Error();
        const data = await response.json();
        if (controller.signal.aborted) return;
        setPages(previous => [...previous, ...data.items]);
        setNext(data.next);
      } catch {
        if (!controller.signal.aborted) setError(true);
      }
    }, { root: more.current?.parentElement, rootMargin: "240px" });
    observer.observe(more.current!);
    return () => {
      controller.abort();
      observer.disconnect();
    };
  }, [next, error, nearEnd]);

  function back() {
    setIndex(null);
    requestAnimationFrame(() => tile.current?.focus({ preventScroll: true }));
  }

  return (
    <>
      <button type="button" aria-label="Open signed pages gallery" title="view all signed pages" aria-haspopup="dialog"
        disabled={disabled} onClick={() => { dialog.current?.showModal(); setNext("latest"); }}
        className="absolute left-[94%] top-[34.6%] grid h-[6.7%] w-[5.7%] min-w-[17px] cursor-zoom-in place-items-center
          rounded-r-[4px] bg-linear-to-r from-[#807199] via-[#c2aeeb] to-[#b3a2d6] text-[#32253c] shadow-md
          after:absolute after:h-[max(100%,30px)] after:w-9 hover:brightness-110">
        <GridIcon />
      </button>
      <dialog ref={dialog} aria-label="Signed pages"
        className="guest-gallery m-auto h-[90dvh] max-h-none w-[94vw] max-w-6xl flex-col overflow-hidden bg-transparent
          text-[#f5e8e4] open:flex backdrop:bg-[#100915]/80 backdrop:backdrop-blur-md"
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onClose={() => { setIndex(null); setPages([]); setNext(0); setError(false); }}
        onCancel={event => {
          if (index !== null) { event.preventDefault(); back(); }
        }}
        onKeyDown={event => {
          if (index === null) return;
          if (event.key === "ArrowLeft" && index > 0) setIndex(index - 1);
          if (event.key === "ArrowRight" && index < pages.length - 1) setIndex(index + 1);
        }}>
        <div className="mx-3 flex items-center justify-between border-b border-white/25 pt-1 pb-2 sm:mx-6">
          {index === null ? (
            <h2 className="flex items-center gap-3 text-lg"><span className="text-[#c4b5fd]"><GridIcon /></span>signed pages</h2>
          ) : (
            <button type="button" autoFocus onClick={back} className="cursor-pointer rounded py-2 text-sm hover:underline">← all pages</button>
          )}
          <button type="button" aria-label="Close gallery" onClick={() => dialog.current?.close()}
            className="grid size-10 cursor-pointer place-items-center rounded-full hover:bg-white/10">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M5 5l14 14M19 5 5 19" />
            </svg>
          </button>
        </div>
        <div className="relative min-h-0 flex-1">
          <div inert={index !== null} className={`absolute inset-0 overflow-y-auto overscroll-contain p-3 pt-6 sm:p-6 ${index !== null ? "invisible" : ""}`}>
            <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 sm:gap-8 lg:grid-cols-4">
              {pages.map((item, i) => (
                <button type="button" key={item.page} aria-label={`Enlarge page ${item.page} by ${item.entry.name}`}
                  className="cursor-zoom-in rounded-lg drop-shadow-lg motion-safe:transition-transform motion-safe:hover:scale-105 motion-safe:hover:-rotate-1"
                  onClick={event => { tile.current = event.currentTarget; setIndex(i); }}>
                  <Preview item={item} />
                </button>
              ))}
            </div>
            <div ref={more} role="status" className="py-5 text-center text-sm text-stone-300">
              {error ? <>couldn’t load pages. <button className="cursor-pointer underline" onClick={() => setError(false)}>try again</button></>
                : next ? "loading pages…" : !pages.length && "no signed pages yet."}
            </div>
          </div>
          {index !== null && (
            <div className="absolute inset-0 flex flex-col items-center gap-3 overflow-y-auto overscroll-contain pt-4"
              onClick={event => { if (event.target === event.currentTarget) back(); }}>
              <div key={pages[index].page} className="mt-auto w-full max-w-[clamp(320px,76dvh-100px,640px)] shrink-0 drop-shadow-2xl motion-safe:animate-[page-zoom_200ms_ease-out]">
                <Preview item={pages[index]} large />
              </div>
              <div className="mb-auto flex shrink-0 items-center gap-4 text-sm">
                <button type="button" aria-label="Newer page" disabled={!index} onClick={() => setIndex(index - 1)}
                  className="size-10 cursor-pointer rounded hover:enabled:bg-white/10 disabled:opacity-30">←</button>
                <span aria-live="polite">no. {String(pages[index].page).padStart(2, "0")}</span>
                <button type="button" aria-label="Older page" disabled={index === pages.length - 1} onClick={() => setIndex(index + 1)}
                  className="size-10 cursor-pointer rounded hover:enabled:bg-white/10 disabled:opacity-30">→</button>
              </div>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
