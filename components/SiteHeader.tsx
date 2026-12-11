"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const sections = [
  { href: "/", label: "jensen lee" },
  { href: "/writing", label: "writing" },
  { href: "/projects", label: "projects" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const sectionPath = "/" + pathname.split("/")[1];
  const active = sections.find((section) => section.href === sectionPath) ?? sections[0];

  const [visited, setVisited] = useState([active.href]);

  if (visited[visited.length - 1] !== active.href) {
    const earlier = visited.filter((href) => href !== active.href);
    setVisited([...earlier, active.href]);
  }

  const links = sections
    .filter((section) => section.href !== active.href)
    .sort((a, b) => visited.indexOf(a.href) - visited.indexOf(b.href));

  return (
    <header className = "flex flex-col items-start gap-3">
      <h1 className = "text-3xl font-medium leading-tight text-stone-50 md:text-4xl">
        <Link href = {active.href}>{active.label}</Link>
      </h1>

      <nav aria-label = "Main navigation" className = "flex gap-6 text-sm text-stone-400">
        {links.map((link) => (
          <Link key = {link.href} href = {link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}