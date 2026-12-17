"use client";

import { useEffect, useRef } from "react";

const imageTransform = "perspective(1200px) var(--parallax, scale(1.35))";

const landscape = "absolute inset-y-0 right-0 left-0 md:-left-[40%] bg-cover bg-[position:center_32%]";

const twinkleMs = 2000;
const idleIntervalMs = 100;
const playingIntervalMs = 10;

function starLayer(extra: boolean) {
  const stars = [];
  for (let delay = 0; delay < twinkleMs; delay += playingIntervalMs) {
    // The always-on layer fills every tenth slot.
    const isIdleSlot = delay % idleIntervalMs === 0;
    if (isIdleSlot === extra) continue;
    const index = delay / playingIntervalMs;
    stars.push(
      <span
        key={delay}
        className="sky-sparkle"
        style={{
          left: ((index * 61.8034 + 18) % 100) + "%",
          top: ((index * 41.4214 + 32) % 100) + "%",
          animationDelay: delay + "ms",
          animationDuration: twinkleMs + "ms",
        }}
        onAnimationIteration={({ currentTarget }) => {
          currentTarget.style.left = Math.random() * 100 + "%";
          currentTarget.style.top = Math.random() * 100 + "%";
        }}
      />
    );
  }
  return stars;
}

const idleStars = starLayer(false);
const musicStars = starLayer(true);

type Point = { x: number; y: number };

// Stretch the back of the drop toward the last cursor position.
function liquidOutline(head: Point, tail: Point, radius: number, time: number, maxStretch = radius * 2.8, taper = 3) {
  const dx = tail.x - head.x;
  const dy = tail.y - head.y;
  const direction = Math.atan2(dy, dx);
  const stretch = Math.min(Math.hypot(dx, dy), maxStretch);
  const points = Array.from({ length: 24 }, (_, i) => {
    const angle = (i / 24) * Math.PI * 2;
    const wake = Math.max(0, Math.cos(angle - direction)) ** taper;
    const ripple = 1 + 0.09 * Math.sin(3 * angle + time) + 0.05 * Math.sin(5 * angle - time);
    const distance = radius * ripple + wake * stretch;
    return { x: head.x + Math.cos(angle) * distance, y: head.y + Math.sin(angle) * distance };
  });

  const first = points[0];
  const last = points[points.length - 1];
  let path = `M ${(first.x + last.x) / 2} ${(first.y + last.y) / 2}`;
  points.forEach((point, i) => {
    const next = points[(i + 1) % points.length];
    path += ` Q ${point.x} ${point.y} ${(point.x + next.x) / 2} ${(point.y + next.y) / 2}`;
  });
  return `path("${path} Z")`;
}

export default function MovingBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  // Automatic shooting stars (paused)
  /*
  const streakRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = streakRef.current;
    if (!layer) return;
    const streak = layer;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer = 0;
    let frame = 0;

    function schedule() {
      if (!motion.matches && !document.hidden) {
        timer = window.setInterval(launch, 5000);
      }
    }

    function launch() {
      const horizontal = Math.random() < 0.5;
      const length = horizontal ? window.innerWidth : window.innerHeight;
      const breadth = horizontal ? window.innerHeight : window.innerWidth;
      const forward = Math.random() < 0.5;
      const radius = Math.min(7, Math.max(4, breadth * 0.008)) * 2;
      const wake = Math.min(320, length * 0.48);
      const margin = wake + radius * 2;
      const start = forward ? -margin : length + margin;
      const end = length - start;
      const from = breadth * Math.random();
      const drift = breadth * Math.random() - from;
      const distance = Math.hypot(end - start, drift);
      const started = performance.now();

      function draw(now: number) {
        const progress = (now - started) / 1500;
        if (progress >= 1) {
          streak.style.clipPath = "inset(50%)";
          return;
        }
        const along = start + (end - start) * progress;
        const across = from + drift * progress;
        const head = horizontal ? { x: along, y: across } : { x: across, y: along };
        const tail = {
          x: head.x - wake * (horizontal ? end - start : drift) / distance,
          y: head.y - wake * (horizontal ? drift : end - start) / distance,
        };
        streak.style.clipPath = liquidOutline(head, tail, radius, now / 330, wake, 42);
        streak.style.setProperty("--head-x", head.x + "px");
        streak.style.setProperty("--head-y", head.y + "px");
        frame = requestAnimationFrame(draw);
      }
      frame = requestAnimationFrame(draw);
    }

    function stop() {
      clearInterval(timer);
      cancelAnimationFrame(frame);
      streak.style.clipPath = "inset(50%)";
    }
    function restart() {
      stop();
      schedule();
    }
    schedule();
    motion.addEventListener("change", restart);
    document.addEventListener("visibilitychange", restart);
    return () => {
      stop();
      motion.removeEventListener("change", restart);
      document.removeEventListener("visibilitychange", restart);
    };
  }, []);
  */


  useEffect(() => {
    const container = containerRef.current;
    const reveal = revealRef.current;
    if (!container || !reveal) return;
    const scene = container;
    const sunset = reveal;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const target = { x: 0, y: 0 };
    const position = { x: 0, y: 0 };
    const tail = { x: 0, y: 0 };
    let lastMove = -Infinity;
    let previousFrame = 0;
    let frame = 0;

    function animate(now: number) {
      frame = 0;
      const dt = Math.min(now - previousFrame, 50);
      previousFrame = now;
      const smoothing = 1 - Math.exp(-dt / 450);
      position.x += (target.x - position.x) * smoothing;
      position.y += (target.y - position.y) * smoothing;
      scene.style.setProperty("--parallax", `translate3d(${-position.x * Math.min(100, window.innerWidth * 0.08)}px, ${-position.y * Math.min(65, window.innerHeight * 0.08)}px, 0)
        rotateX(${-position.y * 5}deg) rotateY(${position.x * 6}deg) scale(1.35)`);

      const age = now - lastMove;
      if (age < 800) {
        const head = { x: (target.x + 1) * window.innerWidth / 2, y: (target.y + 1) * window.innerHeight / 2 };
        const follow = 1 - Math.exp(-dt / 150);
        tail.x += (head.x - tail.x) * follow;
        tail.y += (head.y - tail.y) * follow;
        const size = Math.min(110, Math.max(55, window.innerWidth * 0.075)) * 1.25;
        const fade = Math.min(1, (800 - age) / 550);
        sunset.style.clipPath = liquidOutline(head, tail, size * fade, now / 330);
      } else {
        sunset.style.clipPath = "inset(50%)";
      }
      if (age < 800 || Math.abs(target.x - position.x) + Math.abs(target.y - position.y) > 0.001) {
        frame = requestAnimationFrame(animate);
      }
    }

    function handlePointerMove(event: PointerEvent) {
      if (motion.matches || event.pointerType === "touch") return;
      target.x = (event.clientX / window.innerWidth) * 2 - 1;
      target.y = (event.clientY / window.innerHeight) * 2 - 1;
      const now = performance.now();
      if (now - lastMove >= 800) {
        tail.x = event.clientX;
        tail.y = event.clientY;
      }
      lastMove = now;
      if (!frame) {
        previousFrame = now;
        frame = requestAnimationFrame(animate);
      }
    }

    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      lastMove = -Infinity;
      position.x = position.y = target.x = target.y = 0;
      scene.style.removeProperty("--parallax");
      sunset.style.clipPath = "inset(50%)";
    }

    window.addEventListener("pointermove", handlePointerMove);
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    motion.addEventListener("change", reset);
    return () => {
      reset();
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
      motion.removeEventListener("change", reset);
    };
  }, []);

  return (
    <div ref={containerRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black">
      <div className={landscape}
        style={{ backgroundImage: "url('/background.jpg')", transform: imageTransform }} />
      <div ref={revealRef} className="absolute inset-0" style={{ clipPath: "inset(50%)" }}>
        <div className={landscape}
          style={{ backgroundImage: "url('/backgroundwebsite.png')", transform: imageTransform }} />
      </div>
      {/*
      <div ref={streakRef} className="absolute inset-0 bg-cover bg-[position:center_25%]"
        style={{ backgroundImage: "radial-gradient(circle at var(--head-x, 0px) var(--head-y, 0px), white 0 3px, #fff3d7 5px, #ffd496cc 15px, #ffac6033 60px, transparent 180px), url('/backgroundwebsite.png')", clipPath: "inset(50%)" }} />
      */}
      <div className="absolute inset-0 bg-black/40" />
      {/* The bottom of the sky shares the full landscape's center of rotation. */}
      <div className="absolute left-0 md:-left-[40%] right-0 top-0 h-1/2 origin-bottom overflow-hidden"
        style={{ transform: imageTransform }}>
        {idleStars}
        <div className="music-stars absolute inset-0">{musicStars}</div>
      </div>
    </div>
  );
}
