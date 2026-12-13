import Link from "next/link";

const projects = [
  {
    "slug": "pixefy-me",
    "title": "pixefy me",
    "description": "an ai-powered platform using computer vision and generative AI to turn photos into personalised pixel-art avatars"
  },
  {
    "slug": "block-brawl",
    "title": "block brawl",
    "description": "a fast pace arcade boxing game using webcam-based controls and reinforced learning opponents"
  },
  {
    "slug": "3d-liver-tumour-segmentation",
    "title": "3d liver tumour segmentation",
    "description": "a 3d medical imaging project for liver tumour segmentation using deep learning techniques"
  },
  {
    "slug": "vigor-momentum",
    "title": "vigor momentum",
    "description": "an all-in-one fitness tracking application using large data structures and algorithims"
  }
];

export default function ProjectsPage() {

  return (
    <main className = "flex flex-1 flex-col px-6 md:px-0 pt-6 font-mono text-sm text-stone-300">
        <div className = "mx-auto flex w-full max-w-[580px] flex-1 flex-col">

            <ul className="mx-auto mt-7 md:mt-0 grid w-full max-w-[282px] grid-cols-1 gap-4 min-[560px]:max-w-none min-[560px]:grid-cols-2">
              {projects.map(({ slug, title, description }, index) => (
                <li key={slug} className="reveal-line" style={{ animationDelay: `${0.12 * index}s` }}>
                  <Link href={`/projects/${slug}`}
                    className="group flex h-full min-h-68 flex-col overflow-hidden rounded-xl bg-[#1e1e1e]/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                    <div className="px-5 pt-5 pb-3">
                      <h2 className="text-sm text-stone-300">{title}</h2>
                      <p className="mt-2 text-xs leading-relaxed text-stone-400">{description}</p>
                    </div>
                    <div className="relative mx-auto mt-auto aspect-video w-4/5 shrink-0 origin-bottom overflow-hidden rounded-t-md motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-110 motion-safe:group-focus-visible:scale-110">
                      <video
                        className="pointer-events-none h-full w-full object-cover motion-reduce:hidden"
                        poster={`/project-thumbnails/${slug}.jpg`}
                        autoPlay muted loop playsInline preload="none" aria-hidden="true"
                      >
                        <source src={`/project-demos/${slug}.mp4`} type="video/mp4" media="(prefers-reduced-motion: no-preference)" />
                      </video>
                      <img src={`/project-thumbnails/${slug}.jpg`} alt=""
                        className="hidden h-full w-full object-cover motion-reduce:block" />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>


        </div>
    </main>
  )

}