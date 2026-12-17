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

export default function MyThoughtsOnGamingPage() {
  let index = 0;

  return (
    <div className="mx-auto flex w-full max-w-[960px] flex-col">
      <span className="typewriter">in progress...for now look at some of these:</span>
      <section aria-label="Gaming screenshots" className="mt-10 flex flex-col gap-4">
        {photoRows.map(row => (
          <div key={row[0].file} className="flex flex-col gap-4 sm:flex-row">
            {row.map(({ file, alt, width, height, sizes }) => (
              <figure key={file} className="min-w-0 sm:basis-0" style={{ flexGrow: width / height }}>
                <Image src={`/photos/${file}`} alt={alt} width={width} height={height} sizes={sizes}
                  className="reveal-line h-auto w-full" style={{ animationDelay: `${index++ * 20}ms` }} />
              </figure>
            ))}
          </div>
        ))}
      </section>
    </div>
  );
}
