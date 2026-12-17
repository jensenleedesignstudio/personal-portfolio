"use client";

import { flushSync } from "react-dom";
import Image from "next/image";
import { useRef, useState } from "react";

const tracks = [
  {
    "title": "No Other Heart",
    "artist": "Mac DeMarco",
    "cover": "/music/no-other-heart.jpg",
    "url": "https://music.apple.com/us/album/no-other-heart/6789828391?i=6789828849",
    "file": "no-other-heart.mp3"
  },
  {
    "title": "The Blonde",
    "artist": "TV Girl",
    "cover": "/music/the-blonde.jpg",
    "url": "https://music.apple.com/us/album/the-blonde/1623929720?i=1623929728",
    "file": "the-blonde.mp3"
  },
  {
    "title": "A Cold Play",
    "artist": "The Kid LAROI",
    "file": "a-cold-play.mp3",
    "url": "https://music.apple.com/us/album/a-cold-play/1837520829?i=1837520831",
    "cover": "/music/a-cold-play.jpg"
  }
];

export default function MusicPlayer() {
  const audio = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const track = tracks[index];
  const [muted, setMuted] = useState(false);

  function play(player: HTMLAudioElement) {
    setError(false);
    player.play().catch((reason) => {
      if (reason.name !== "AbortError") {
        setPlaying(false);
        setError(true);
      }
    });
  }

  function toggle() {
    const player = audio.current;
    if (!player) return;
    if (player.paused) play(player);
    else player.pause();
  }

  function skip(direction: number) {
    const player = audio.current;
    if (!player) return;
    const next = (index + direction + tracks.length) % tracks.length;
    const resume = !player.paused || player.ended;
    setError(false);
    // Apply the new audio source before calling play in the same user gesture.
    flushSync(() => setIndex(next));
    if (resume) play(player);
  }

  return (
    <div role="group" aria-label="Music player" className="flex w-[36cqw] min-w-28 shrink-0 items-center gap-2 rounded-lg border border-white/10 bg-black/25 p-2 text-stone-300 backdrop-blur-sm">
      <audio
        ref={audio}
        preload="none"
        src={`/music/${track.file}`}
        muted={muted}
        data-music-playing={playing}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => skip(1)}
        onError={() => { setPlaying(false); setError(true); }}
      />
      <a href={track.url} target="_blank" rel="noopener noreferrer"
        className="hidden shrink-0 @[480px]:block" aria-label={`Open ${track.title} on Apple Music`}>
        <Image unoptimized src={track.cover} alt="" width={48} height={48} className="rounded-md" />
      </a>
      <div className="min-w-0 flex-1">
        <div aria-live="polite" className="lowercase">
          <p className="truncate text-xs leading-4 text-stone-100">{track.title}</p>
          <p className="sr-only">{track.artist}</p>
        </div>
        <div className="-mx-1 flex items-center justify-between [&_button]:grid [&_button]:size-6 [&_button]:cursor-pointer [&_button]:place-items-center [&_button:hover]:text-yellow-200">
          <button type="button" aria-label="Previous song" onClick={() => skip(-1)}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M2 2h2v12H2zM14 2 5 8l9 6z" />
            </svg>
          </button>
          <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={toggle}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d={playing ? "M3 2h4v12H3zM9 2h4v12H9z" : "M3 1.5 14 8 3 14.5z"} />
            </svg>
          </button>
          <button type="button" aria-label="Next song" onClick={() => skip(1)}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M12 2h2v12h-2zM2 2l9 6-9 6z" />
            </svg>
          </button>
          <button type="button" aria-label={muted ? "Unmute" : "Mute"}
            onClick={() => setMuted(!muted)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 9h4l5-4v14l-5-4H3z" />
              <path d={muted ? "M16 10l5 5m0-5-5 5" : "M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"} />
            </svg>
          </button>
        </div>
        {error && <p role="alert" className="text-xs">Audio unavailable</p>}
      </div>
    </div>
  );
}
