"use client";

import MusicPlayer from "./MusicPlayer";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useState } from "react";


const sections = [
  { href: "/", label: "jensen lee", color: "#fff18c" },
  { href: "/writing", label: "writing", color: "#ffa4db" },
  { href: "/projects", label: "projects", color: "#99efaa" },
];

const pages = [
  ...sections, 
  { href: "/writing/the-beauty-of-failure", label: "the beauty of failure" },
  { href: "/writing/my-thoughts-on-uni", label: "my thoughts on university so far" },
  { href: "/writing/my-thoughts-on-gaming", label: "my thoughts on gaming" },
  { href: "/writing/romantic-obsession", label: "romantic obsession" },
  { href: "/projects/pixefy-me", label: "pixefy me" },
  { href: "/projects/block-brawl", label: "block brawl" },
  { href: "/projects/3d-liver-tumour-segmentation", label: "3d liver tumour model" },
  { href: "/projects/vigor-momentum", label: "vigor momentum" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const sectionPath = "/" + pathname.split("/")[1];
  const section = sections.find((item) => item.href === sectionPath) ?? sections[0];
  const active = pages.find((page) => page.href === pathname) ?? section;
  const [visited, setVisited] = useState([section.href]);

  if (visited[visited.length - 1] !== section.href) {
    const earlier = visited.filter((href) => href !== section.href);
    setVisited([...earlier, section.href]);
  }

  const links = sections
    .filter((item) => item.href !== active.href)
    .sort((a, b) => visited.indexOf(a.href) - visited.indexOf(b.href));

  return (
    <header className={`@container min-w-0 ${pathname === "/" ? "" : "md:sticky md:top-12"}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/35 pb-3">
        <h1 className="min-w-0 flex-1 text-[9cqw] @[320px]:text-[10cqw] leading-tight font-medium text-stone-50">
          <Link href={active.href} title={active.label} className="block truncate">{active.label}</Link>
        </h1>
        <MusicPlayer />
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
