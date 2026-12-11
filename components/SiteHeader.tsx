"use client";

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
    <header className = "flex flex-col items-start gap-3 md:sticky md:top-16 md:self-start">
      <h1 className = "text-6xl font-medium leading-tight text-stone-50 md:text-7xl">
        <Link href = {active.href}>{active.label}</Link>
      </h1>

      <nav aria-label = "Main navigation" className = "flex flex-wrap items-center gap-x-2 gap-y-2 text-base md:text-lg text-stone-400">
        {links.map((link) => (
          <Link key = {link.href} href={link.href} className = "before:mr-2 before:content-['·'] first:before:content-none">
            {link.label}
          </Link>
        ))}
      </nav>
      <SocialFooter />
    </header>
  );
}