import { useRef, useState, type PointerEvent } from "react";

export type Stroke = { color: string; points: string };

const colors = ["#fff5e5", "#fff18c", "#ffa4db", "#99efaa", "#a2bdfa"];
const tools = [
  { name: "type", icon: "M4 7V4h16v3M12 4v16M8 20h8" },
  { name: "pen", icon: "M14 5l5 5M3 21l5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L4 16zM4 16l4 4" },
  { name: "eraser", icon: "M7 21l-5-5L14 3l8 7-11 11M7 10l7 7M7 21h14" },
];

export function Ink({ strokes }: { strokes: Stroke[] }) {
  return strokes.map(({ color, points }, i) => (
    <polyline key={i} data-stroke={i} points={points} fill="none" stroke={color}
      strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  ));
}

type SketchProps = {
  strokes: Stroke[];
  onChange: React.Dispatch<React.SetStateAction<Stroke[]>>;
  children: React.ReactNode;
};

export default function Sketch({ strokes, onChange, children }: SketchProps) {
  const [tool, setTool] = useState("type");
  const [color, setColor] = useState(colors[0]);
  const active = useRef<number | null>(null);
  const history = useRef<Stroke[][]>([]);

  function remember() {
    history.current.push(strokes);
    if (history.current.length > 40) history.current.shift();
  }

  function draw(event: PointerEvent<SVGSVGElement>) {
    const page = event.currentTarget;
    const start = event.type === "pointerdown";
    if (start) {
      if (active.current !== null || event.button !== 0) return;
      page.setPointerCapture(event.pointerId);
      active.current = event.pointerId;
      remember();
    }
    if (active.current !== event.pointerId) return;

    const { clientX, clientY } = event;
    if (tool === "eraser") {
      const hit = document.elementFromPoint(clientX, clientY);
      if (hit && page.contains(hit) && hit.hasAttribute("data-stroke")) {
        onChange(strokes.filter((_, i) => i !== Number(hit.getAttribute("data-stroke"))));
      }
      return;
    }

    // Convert screen coordinates back into the tilted page's drawing space.
    const matrix = page.getScreenCTM();
    if (!matrix) return;
    const point = new DOMPoint(clientX, clientY).matrixTransform(matrix.inverse());
    const xy = Math.round(point.x) + "," + Math.round(point.y);
    if (start) {
      onChange([...strokes, { color, points: xy + " " + xy }]);
    } else {
      onChange(current => {
        const last = current.at(-1);
        if (!last || last.points.endsWith(" " + xy)) return current;
        return [...current.slice(0, -1), { ...last, points: last.points + " " + xy }];
      });
    }
  }

  return (
    <>
      <svg viewBox="0 0 360 400" preserveAspectRatio="none" aria-label="Drawing area"
        className={`absolute inset-0 size-full touch-none ${tool === "type" ? "pointer-events-none" : "cursor-crosshair"}`}
        onPointerDown={draw} onPointerMove={draw}
        onLostPointerCapture={() => { active.current = null; }}>
        <Ink strokes={strokes} />
      </svg>

      <div role="group" aria-label="Drawing tools"
        className="absolute top-full mt-2 flex w-full flex-wrap items-center justify-between gap-y-1 border-t border-white/20 pt-2 [&_button]:cursor-pointer [&_button]:hover:bg-white/10">
        <div className="flex">
          {tools.map(({ name, icon }) => (
            <button key={name} type="button" aria-label={name} title={name} aria-pressed={name === tool}
              onClick={() => setTool(name)} className="grid size-7 place-items-center rounded aria-pressed:bg-white/15 @[350px]:size-8">
              <svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                <path d={icon} />
              </svg>
            </button>
          ))}
        </div>
        <div className="flex">
          {colors.map((ink, i) => (
            <button key={ink} type="button" aria-label={["cream", "yellow", "pink", "mint", "blue"][i]}
              aria-pressed={ink === color} onClick={() => { setColor(ink); setTool("pen"); }}
              className="grid h-8 w-6 place-items-center rounded-full aria-pressed:[&>span]:outline aria-pressed:[&>span]:outline-offset-2">
              <span className="size-3.5 rounded-full" style={{ backgroundColor: ink }} />
            </button>
          ))}
        </div>
        <div className="flex w-full items-center justify-between gap-1 @[346px]:w-auto">
          <button type="button" aria-label="Undo drawing" title="undo" className="grid size-7 place-items-center rounded"
            onClick={() => { const previous = history.current.pop(); if (previous) onChange(previous); }}>
            <svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.7" aria-hidden="true">
              <path d="M9 14L3 8l6-6M3 8h12a6 6 0 1 1 0 12H9" />
            </svg>
          </button>
          <button type="button" aria-label="Clear ink" title="clear ink" disabled={!strokes.length}
            className="grid size-7 place-items-center rounded disabled:opacity-40"
            onClick={() => { remember(); onChange([]); }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7" />
            </svg>
          </button>
          {children}
        </div>
      </div>
    </>
  );
}
