"use client";

import MusicPlayer from "./MusicPlayer";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useState } from "react";

const sections = [
  { href: "/", label: "jensen lee", color: "#fff18c" },
  { href: "/writing", label: "writing", color: "#ffa4db" },
  { href: "/projects", label: "projects", color: "#99efaa" },
  { href: "/guestbook", label: "guestbook", color: "#c4b5fd" },
];

function titleLines(title: string) {
  // Work backwards because only the bottom line shares space with the player.
  const lines = [""];
  for (const word of title.split(" ").reverse()) {
    const line = `${word} ${lines[0]}`.trimEnd();
    const limit = lines.length === 1 ? 10 : 15;
    if (lines[0] && line.length > limit) lines.unshift(word);
    else lines[0] = line;
  }
  return lines;
}

export default function SiteHeader({ titles }: { titles: Record<string, string> }) {
  const pathname = usePathname();
  const sectionPath = "/" + pathname.split("/")[1];
  const section = sections.find((item) => item.href === sectionPath) ?? sections[0];
  const active = titles[pathname] ? { href: pathname, label: titles[pathname] } : section;
  const lines = titleLines(active.label);
  // Keep unvisited sections first and the most recently visited section last.
  const [order, setOrder] = useState(sections);
  if (order.at(-1)?.href !== section.href) {
    setOrder([...order.filter(item => item.href !== section.href), section]);
  }
  const links = order.filter(item => item.href !== active.href);
  const sticky = pathname !== "/" && pathname !== "/guestbook" && !pathname.startsWith("/projects/");

  return (
    <header className={`@container min-w-0 md:pt-[clamp(2rem,8svh,6rem)] ${sticky ? "md:sticky md:top-12" : ""}`}>
      <div className="grid grid-cols-1 items-center border-b border-white/35 pb-3">
        <h1 className="col-start-1 row-start-1 min-w-0 font-medium leading-[1.08] text-stone-50">
          <Link href={active.href} title={active.label} className="block">
            {lines.map((line, i) => {
              const last = i === lines.length - 1;
              const width = last ? "100cqw - max(36cqw, 7rem) - 18px" : "100cqw";
              // Each character in Geist Mono is 0.6em wide, including spaces.
              const fontSize = `min(17cqw, calc((${width}) / ${line.length * 0.6}))`;

              return (
                <span key={i} className="flex w-fit items-center whitespace-nowrap last:min-h-20" style={{ fontSize }}>
                  {line}{last ? "" : " "}
                </span>
              );
            })}
          </Link>
        </h1>
        <div className="col-start-1 row-start-1 place-self-end">
          <MusicPlayer />
        </div>
      </div>
      <nav aria-label="Main navigation" className="flex w-fit max-w-full flex-wrap items-center gap-x-3 gap-y-2 border-b border-white/35 py-3 text-sm text-stone-300 lg:text-base">
        {links.map((link, index) => (
          <Fragment key={link.href}>
            {index > 0 && <span aria-hidden="true">·</span>}
            <Link href={link.href} className="rounded-sm px-1 text-black transition-opacity hover:opacity-80"
              style={{ backgroundColor: link.color }}>
              {link.label}
            </Link>
          </Fragment>
        ))}
      </nav>
    </header>
  );
}
