"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number };

// Stretch the back of the drop toward the last cursor position.
function liquidOutline(head: Point, tail: Point, radius: number, time: number) {
  const dx = tail.x - head.x;
  const dy = tail.y - head.y;
  const direction = Math.atan2(dy, dx);
  const stretch = Math.min(Math.hypot(dx, dy), radius * 2.8);
  const points = Array.from({ length: 24 }, (_, i) => {
    const angle = (i / 24) * Math.PI * 2;
    const wake = Math.max(0, Math.cos(angle - direction)) ** 3;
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
  const backgroundRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const background = backgroundRef.current;
    const reveal = revealRef.current;
    if (!background || !reveal) return;
    const base = background;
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
      const smoothing = 1 - Math.exp(-dt / 260);
      position.x += (target.x - position.x) * smoothing;
      position.y += (target.y - position.y) * smoothing;
      base.style.transform = `translate3d(${-position.x * 30}px, ${-position.y * 30}px, 0)
        rotateX(${-position.y * 4}deg) rotateY(${position.x * 4}deg) scale(1.2)`;

      const age = now - lastMove;
      if (age < 800) {
        const head = { x: (target.x + 1) * window.innerWidth / 2, y: (target.y + 1) * window.innerHeight / 2 };
        const follow = 1 - Math.exp(-dt / 150);
        tail.x += (head.x - tail.x) * follow;
        tail.y += (head.y - tail.y) * follow;
        const size = Math.min(110, Math.max(55, window.innerWidth * 0.075));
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
      base.style.transform = "scale(1.2)";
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
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black" style={{ perspective: "1200px" }}>
      <div ref={backgroundRef} className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/background.jpg')", transform: "scale(1.2)" }} />
      <div ref={revealRef} className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/backgroundwebsite.png')", clipPath: "inset(50%)" }} />
      <div className="absolute inset-0 bg-black/40" />
    </div>
  );
}
