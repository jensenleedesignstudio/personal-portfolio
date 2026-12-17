import Image from "next/image";
import Link from "next/link";
import { projects } from "../entries";

export default function ProjectsPage() {
  return (
    <main className="flex flex-col px-6 pt-6 text-sm text-stone-300 md:px-0">
      <div className="mx-auto w-full max-w-[580px]">
        <ul className="mx-auto mt-7 grid w-full max-w-[282px] grid-cols-1 gap-4 min-[560px]:max-w-none min-[560px]:grid-cols-2 md:mt-0">
          {projects.map(({ slug, title, description }, index) => {
            const poster = `/project-thumbnails/${slug}.jpg`;
            return (
              <li key={slug} className="reveal-line" style={{ animationDelay: `${index * 120}ms` }}>
                <Link href={`/projects/${slug}`}
                  className="group flex h-full min-h-68 flex-col overflow-hidden rounded-xl bg-[#1e1e1e]/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                  <div className="px-5 pt-5 pb-3">
                    <h2>{title}</h2>
                    <p className="mt-2 text-xs leading-relaxed text-stone-400">{description}</p>
                  </div>
                  <div className="relative mx-auto mt-auto aspect-video w-4/5 shrink-0 origin-bottom overflow-hidden rounded-t-md motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-110 motion-safe:group-focus-visible:scale-110">
                    <video className="pointer-events-none h-full w-full object-cover motion-reduce:hidden"
                      poster={poster} autoPlay muted loop playsInline preload="none" aria-hidden="true">
                      <source src={`/project-demos/${slug}.mp4`} type="video/mp4" media="(prefers-reduced-motion: no-preference)" />
                    </video>
                    <Image unoptimized fill src={poster} alt="" className="hidden object-cover motion-reduce:block" />
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}
