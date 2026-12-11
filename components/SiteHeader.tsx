import Link from "next/link";      

export default function SiteHeader() {
    return (
        <header className = "flex flex-col items-start gap-3">
          <h1 className = "text-3xl font-medium leading-tight text-stone-50 md:text-4xl">
            <Link href = "/">jensen lee</Link>
          </h1>

          <nav aria-label = "Main navigation" className="flex gap-6 text-sm text-stone-400">
            <Link href = "/writing">writing</Link>
            <Link href = "/projects">projects</Link>
          </nav>
        </header>
    );
}