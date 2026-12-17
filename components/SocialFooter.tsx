const socials = [
  { label: "Email", href: "mailto:j2355lee@uwaterloo.ca", icon: "M2 5h20v14H2z M2 6l10 8L22 6" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jensen-lee-33b339319/", icon: "M3 3h18v18H3z M7.5 10v7 M7.5 7v.2 M11 10v7 M11 13a3 3 0 0 1 6 0v4" },
  { label: "GitHub", href: "https://github.com/jensenleedesignstudio", icon: "M9 22v-4c-4 1-4-2-6-2 M15 22v-3c0-1-.2-1.6-1-2 4-.5 7-2 7-7 0-1.6-.6-3-2-4 .4-1 .4-2 0-4-2 0-3 1-4 1.5a13 13 0 0 0-6 0C8 3 7 2 5 2c-.4 2-.4 3 0 4-1.4 1-2 2.4-2 4 0 5 3 6.5 7 7-.8.4-1 1-1 2" },
  { label: "X", href: "https://x.com/__JensenLee_", icon: "M3 3h5l13 18h-5z M3 21l7.6-8.4M13.4 11 21 3" },
];

export default function SocialFooter() {
  return (
    <nav aria-label="Social links" className="flex gap-2 px-5 pt-4 text-stone-300">
      {socials.map(({ label, href, icon }) => (
        <a key={label} href={href} aria-label={label} title={label} target={href.startsWith("https") ? "_blank" : undefined}
          rel="noopener noreferrer" className="p-1 hover:text-white">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
            <path d={icon} />
          </svg>
        </a>
      ))}
    </nav>
  );
}
