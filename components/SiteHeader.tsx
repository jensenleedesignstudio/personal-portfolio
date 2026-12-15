"use client";

import MusicPlayer from "./MusicPlayer";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import SocialFooter from "./SocialFooter"

const sections = [
  { href: "/", label: "jensen lee" },
  { href: "/writing", label: "writing" },
  { href: "/projects", label: "projects" },
];

const pages = [
  ...sections, 
  { href: "/writing/the-beauty-of-failure", label: "the beauty of failure" },
  { href: "/writing/my-thoughts-on-uni", label: "my thoughts on university so far" },
  { href: "/writing/my-thoughts-on-gaming", label: "my thoughts on gaming" },
  { href: "/writing/romantic-obsession", label: "romantic obsession" },
  { href: "/projects/pixefy-me", label: "pixefy me" },
  { href: "/projects/block-brawl", label: "block brawl" },
  { href: "/projects/3d-liver-tumour-segmentation", label: "3d liver tumour segmentation" },
  { href: "/projects/vigor-momentum", label: "vigor momentum" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const sectionPath = "/" + pathname.split("/")[1];
  const active =
    pages.find((page) => page.href === pathname) ??
    sections.find((section) => section.href === sectionPath) ??
    sections[0];

  const [visited, setVisited] = useState([active.href]);

  if (visited[visited.length - 1] !== active.href) {
    const earlier = visited.filter((href) => href !== active.href);
    setVisited([...earlier, active.href]);
  }

  const links = pages
    .filter((page) => sections.includes(page) || visited.includes(page.href))
    .filter((page) => page.href !== active.href)
    .sort((a, b) => visited.indexOf(a.href) - visited.indexOf(b.href));

  return (
    <header className="@container flex min-w-0 flex-col items-start gap-3 md:sticky md:top-16 md:self-start xl:-ml-17">
      <h1 className={`max-w-full font-medium leading-tight text-stone-50 [overflow-wrap:anywhere] ${
        active.href === "/" ? "text-[16.5cqw]" : "text-[clamp(2rem,6vw,4.5rem)]"
      }`}>
        <Link href={active.href}>{active.label}</Link>
      </h1>
      <div className="flex w-full flex-wrap items-start gap-x-5 gap-y-4">
        <MusicPlayer />
        <nav aria-label="Main navigation" className="flex min-w-0 flex-[1_1_11rem] flex-wrap items-baseline gap-x-2 gap-y-1 text-base text-stone-400">
          {links.map((link) => (
            <Link key={link.href} href={link.href}
              className="before:mr-2 before:content-['·'] first:before:content-none hover:text-stone-100">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <SocialFooter />
    </header>
  );
}
