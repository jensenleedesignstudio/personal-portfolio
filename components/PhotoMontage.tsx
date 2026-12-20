"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const photos = [
  {
    src: "/photos/times-square.png",
    caption: "times square at night",
    ratio: "1292 / 1722"
  },
  {
    src: "/photos/skyline.png",
    caption: "lower manhattan from the brooklyn bridge",
    ratio: "2296 / 1722"
  },
  {
    src: "/photos/japanesetemple.jpg",
    caption: "sensoji temple lit up at night",
    ratio: "1292 / 1722"
  },
  {
    src: "/photos/jenseninstarrynight.jpg",
    caption: "cottage country under the stars by the water",
    ratio: "1292 / 1722"
  },
  {
    src: "/photos/riverdalehill.jpg",
    caption: "the toronto skyline from riverdale hill",
    ratio: "1292 / 1722"
  },
  {
    src: "/photos/sunreflection.jpg",
    caption: "sunbeams breaking through clouds over fmp",
    ratio: "2296 / 1722"
  },
  {
    src: "/photos/handinglowinglight.jpg",
    caption: "reaching into a burst of colour at teamlabs",
    ratio: "1292 / 1722"
  },
  {
    src: "/photos/centralparktowers.jpg",
    caption: "skyscrapers above central park",
    ratio: "2296 / 1722"
  },
  {
    src: "/photos/lonelymoononhouse.jpg",
    caption: "moonlight over a single lit window",
    ratio: "1292 / 1722"
  },
  {
    src: "/photos/japanharajuku.jpg",
    caption: "blue skies over harajuku",
    ratio: "1292 / 1722"
  },
  {
    src: "/photos/suitsinknox.jpg",
    caption: "all dressed up at knox",
    ratio: "2296 / 1722"
  },
  {
    src: "/photos/teamlabslightfall.jpg",
    caption: "a curtain of violet lights at teamlab",
    ratio: "1292 / 1722"
  }
];

export default function PhotoMontage() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef(0);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex(i => (i + 1) % photos.length), 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  function showPhoto(next: number) {
    setPaused(true);
    setIndex((next + photos.length) % photos.length);
  }

  return (
    <section aria-label="Photos" aria-roledescription="carousel"
      style={{ aspectRatio: photos[index].ratio }}
      className="group relative mx-auto w-full max-w-[min(450px,58svh)] touch-pan-y overflow-hidden rounded-lg bg-black/40 md:col-start-2 
      md:row-span-2 md:row-start-1 motion-safe:transition-[aspect-ratio] motion-safe:duration-700 motion-safe:ease-in-out md:self-center"
      onTouchStart={event => { startX.current = event.touches[0].clientX; }}
      onTouchEnd={event => {
        const distance = event.changedTouches[0].clientX - startX.current;
        if (Math.abs(distance) > 45) showPhoto(index + (distance < 0 ? 1 : -1));
      }}
      onKeyDown={event => {
        if (event.key === "ArrowLeft") showPhoto(index - 1);
        if (event.key === "ArrowRight") showPhoto(index + 1);
      }}>
      {photos.map((photo, i) => (
        <Image key={photo.src} src={photo.src} alt={photo.caption} fill sizes="(min-width: 768px) 450px, 90vw"
          loading={i === 0 ? "eager" : "lazy"} aria-hidden={i !== index}
          className={`object-cover motion-safe:transition-opacity motion-safe:duration-700 ${i === index ? "opacity-100" : "opacity-0"}`} />
      ))}
      <div className="absolute inset-0 flex flex-col justify-between text-white transition-opacity pointer-fine:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100">
        <div className="flex items-center justify-between gap-2 bg-linear-to-b from-black/75 to-transparent px-4 pt-2 pb-8 text-xs">
          <span>{photos[index].caption}</span>
          <button type="button" className="size-9 cursor-pointer motion-reduce:hidden" onClick={() => setPaused(!paused)}
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}>{paused ? "▶" : "Ⅱ"}</button>
        </div>
        {[-1, 1].map(step => (
          <button key={step} type="button" aria-label={step < 0 ? "Previous photo" : "Next photo"}
            onClick={() => showPhoto(index + step)}
            className={`absolute top-1/2 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-black/35 hover:bg-black/65 ${step < 0 ? "left-2" : "right-2"}`}>
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d={step < 0 ? "M13 3l-7 7 7 7" : "M7 3l7 7-7 7"} />
            </svg>
          </button>
        ))}
        <div className="flex justify-center bg-linear-to-t from-black/60 to-transparent pt-6 pb-2">
          {photos.map((photo, i) => (
            <button key={photo.src} type="button" aria-label={photo.caption} aria-current={i === index}
              className="grid size-7 cursor-pointer place-items-center opacity-50 aria-current:opacity-100" onClick={() => showPhoto(i)}>
              <span className="size-2 rounded-full bg-white" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
