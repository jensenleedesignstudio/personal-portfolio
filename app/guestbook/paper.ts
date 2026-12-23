import type { Stroke } from "./Sketch";

const rule = "linear-gradient(#fff2 1px, transparent 1px)";
export const papers = [
  { name: "lined", background: rule, icon: "M4 6h16M4 12h16M4 18h16" },
  { name: "grid", background: `${rule}, linear-gradient(90deg, #fff2 1px, transparent 1px)`, icon: "M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18" },
  { name: "blank", background: "none", icon: "M4 3h16v18H4z" },
];

type Entry = { name: string; note: string; paper: string; strokes: Stroke[]; removed?: boolean };

export type SignedPage = { page: number; entry: Entry };
