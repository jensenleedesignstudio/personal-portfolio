import Link from "next/link";      

export default function SiteHeader() {
    return (
        <header className = "flex items-center justify-between mx-auto w-full max-w-[480px]">
          
          <Link href = "/">
            <h1 className = "text-stone-50">jensen lee</h1>
          </Link>

          <nav className = "flex gap-6 text-stone-400">
            <Link href = "/writing">writing</Link>
            <Link href = "/projects">projects</Link>
          </nav>
        </header>
    );
}