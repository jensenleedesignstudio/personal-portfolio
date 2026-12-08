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
    <main className = "writing-page flex flex-1 flex-col px-6 pt-6 text-sm text-stone-300">
        <div className = "mx-auto flex w-full max-w-[960px] flex-1 flex-col">

            <h1 className="mx-auto w-full max-w-[480px] text-stone-50">my thoughts on gaming</h1>
        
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
                                    style={{ animationDelay: `${photos.indexOf(photo) * 20}ms` }}
                                />
                            </figure>
                        ))}
                    </div>
                ))}
            </section>


        </div>
    </main>
    )
}