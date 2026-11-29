import Link from "next/link";
import Image from "next/image";

const photoRows = [
  [
    { file: "valorant1.jpg", alt: "Valorant screenshot", width: 2812, height: 1016, sizes: "(min-width: 1008px) 960px, (min-width: 640px) 100vw, calc(100vw - 3rem)" },
  ],
  [
    { file: "valorant2.jpg", alt: "Valorant screenshot", width: 2168, height: 1058, sizes: "(min-width: 1008px) 560px, (min-width: 640px) 58vw, calc(100vw - 3rem)" },
    { file: "immortal3.jpg", alt: "Valorant screenshot", width: 1174, height: 861, sizes: "(min-width: 1008px) 400px, (min-width: 640px) 42vw, calc(100vw - 3rem)" },
  ],
  [
    { file: "immortal2.jpg", alt: "Valorant screenshot", width: 1222, height: 864, sizes: "(min-width: 1008px) 320px, (min-width: 640px) 33vw, calc(100vw - 3rem)" },
    { file: "immortal 1.jpg", alt: "Valorant screenshot", width: 771, height: 850, sizes: "(min-width: 1008px) 240px, (min-width: 640px) 25vw, calc(100vw - 3rem)" },
    { file: "fortnite1.jpg", alt: "Fortnite screenshot", width: 584, height: 352, sizes: "(min-width: 1008px) 400px, (min-width: 640px) 42vw, calc(100vw - 3rem)" },
  ],
  [
    { file: "fortnite3.jpg", alt: "Fortnite screenshot", width: 580, height: 650, sizes: "(min-width: 1008px) 240px, (min-width: 640px) 25vw, calc(100vw - 3rem)" },
    { file: "overwatch1.jpg", alt: "Overwatch screenshot", width: 756, height: 590, sizes: "(min-width: 1008px) 400px, (min-width: 640px) 42vw, calc(100vw - 3rem)" },
    { file: "apexlegends1.jpg", alt: "Apex Legends screenshot", width: 588, height: 462, sizes: "(min-width: 1008px) 320px, (min-width: 640px) 33vw, calc(100vw - 3rem)" },
  ],
];

const photos = photoRows.flat();

export default function MyThoughtsOnGamingPage() { 
  return (
    <main className = "flex min-h-screen flex-col px-6 py-12 font-mono text-sm text-stone-300">
        <div className = "mx-auto flex w-full max-w-[960px] flex-1 flex-col">

            <header className = "mx-auto w-full max-w-[480px] flex items-center justify-between">
                <h1 className = "text-stone-50">
                    <Link href = "/">jensen lee</Link>
                    <span className = "text-stone-400"> 
                        {" / "}
                        <Link href = "/writing" className = "hover:underline">writing</Link>
                        {" / my thoughts on gaming"}
                    </span>
                </h1>
            </header>
        
            <h1 className = "mx-auto mt-4 w-full max-w-[480px] text-sm text-stone-400">in progress... for now look at some of these:</h1>

            <section aria-label="Gaming screenshots" className="mt-10 flex flex-col gap-4">
                {photoRows.map((row) => (
                    <div key={row[0].file} className="flex flex-col gap-4 sm:flex-row">
                        {row.map((photo) => (
                            <figure key={photo.file} className="min-w-0 sm:basis-0" style={{ flexGrow: photo.width / photo.height }}>
                                <Image
                                    src={`/photos/${photo.file}`}
                                    alt={photo.alt}
                                    width={photo.width}
                                    height={photo.height}
                                    sizes={photo.sizes}
                                    className="reveal-line h-auto w-full"
                                    style={{ animationDelay: `${0.5 + photos.indexOf(photo) * 0.2}s` }}
                                />
                            </figure>
                        ))}
                    </div>
                ))}
            </section>

        <nav className = "mt-auto flex flex-wrap justify-center gap-6 pt-8 text-stone-600">
          <a className="reveal-line" style={{ animationDelay: "2.5s" }} href = "mailto:j2355lee@uwaterloo.ca">email</a>
          <a className="reveal-line" style={{ animationDelay: "2.65s" }} href = "https://www.linkedin.com/in/jensen-lee-33b339319/" target = "_blank" rel = "noopener">linkedin</a>
          <a className="reveal-line" style={{ animationDelay: "2.8s" }} href = "https://github.com/jensenleedesignstudio" target = "_blank" rel = "noopener">github</a>
          <a className="reveal-line" style={{ animationDelay: "2.95s" }} href = "https://x.com/__JensenLee_" aria-label = "X profile" target = "_blank" rel = "noopener">𝕏</a>
        </nav>

        </div>
    </main>
    )
}