"use client";

import MusicPlayer from "./MusicPlayer";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useState } from "react";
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
    <header className="@container flex min-w-0 flex-col items-start gap-3 md:sticky md:top-16 md:self-start xl:-ml-17">
      <h1 className="max-w-full text-[16.5cqw] font-medium leading-tight text-stone-50 [overflow-wrap:anywhere]">
        <Link href={active.href}>{active.label}</Link>
      </h1>
      <div className="flex w-full flex-wrap items-start gap-x-5 gap-y-2 text-base leading-8 text-stone-400 [&_nav_a:hover]:text-stone-100">
        <div className="w-full max-w-[246px] shrink-0">
          <MusicPlayer />
        </div>
        <div className="min-w-[min(100%,14rem)] grow basis-[max-content]">
          <nav aria-label="Main navigation" className="flex items-center justify-between gap-x-2">
            {links.map((link, index) => (
              <Fragment key={link.href}>
                {index > 0 && <span aria-hidden="true">·</span>}
                <Link href={link.href}>{link.label}</Link>
              </Fragment>
            ))}
          </nav>
          <SocialFooter />
        </div>
      </div>
    </header>
  );
}
