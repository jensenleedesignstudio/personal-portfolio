"use client";

import { useEffect, useRef } from "react";
import { createStars } from "./stars";
import { createWarp } from "./warp";

const pink = "/lights-pink.webp";
const violet = "/lights-violet.webp";

type Point = { x: number; y: number };

const dotSpacing = 7;
const cursorRadius = 40;
const trailMs = 800;
const spriteRadius = 2.4;

type TrailDot = Point & { radius: number; expires: number };

// Draw the glow once, then reuse it for every cursor dot.
function dotSprite() {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 32;
  const ctx = sprite.getContext("2d")!;
  ctx.shadowColor = "#e0c0ff";
  ctx.shadowBlur = 3;
  ctx.fillStyle = "#fff8ff";
  ctx.beginPath();
  ctx.arc(16, 16, spriteRadius, 0, Math.PI * 2);
  ctx.fill();
  return sprite;
}

function dotTrail(ctx: CanvasRenderingContext2D, sprite: HTMLCanvasElement, head: Point,
  dots: Map<string, TrailDot>, lastMove: number, now: number) {
  const startX = Math.floor((head.x - cursorRadius) / dotSpacing) * dotSpacing;
  const startY = Math.floor((head.y - cursorRadius) / dotSpacing) * dotSpacing;
  for (let y = startY; y < head.y + cursorRadius; y += dotSpacing) {
    for (let x = startX; x < head.x + cursorRadius; x += dotSpacing) {
      const distance = Math.hypot(x + dotSpacing / 2 - head.x, y + dotSpacing / 2 - head.y);
      if (distance >= cursorRadius) continue;

      // Keep the same random threshold per cell to avoid flicker between frames.
      const seed = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
      const threshold = seed - Math.floor(seed);
      const density = 1 - distance / cursorRadius;
      if (threshold >= density) continue;

      const expires = lastMove + trailMs * (1 - threshold / density) ** 3;
      if (expires <= now) continue;
      const key = `${x},${y}`;
      const dot = dots.get(key);
      if (dot) {
        dot.expires = Math.max(dot.expires, expires);
      } else {
        // Scatter once so each dot stays in place as the cursor moves away.
        dots.set(key, {
          x: x + 1 + Math.round(Math.random() * (dotSpacing - 2)),
          y: y + 1 + Math.round(Math.random() * (dotSpacing - 2)),
          radius: 1.2 + Math.random() * 1.1,
          expires,
        });
      }
    }
  }

  ctx.save();
  for (const [key, dot] of dots) {
    if (dot.expires <= now) {
      dots.delete(key);
      continue;
    }
    const fade = Math.min(1, (dot.expires - now) / 180);
    const radius = dot.radius * 0.65 * Math.sqrt(fade);
    const size = radius * sprite.width / spriteRadius;
    ctx.globalAlpha = 0.8 * fade;
    ctx.drawImage(sprite, dot.x - size / 2, dot.y - size / 2, size, size);
  }
  ctx.restore();
}

export default function MovingBackground() {
  const warpRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = warpRef.current;
    const stars = starsRef.current;
    const ctx = stars?.getContext("2d");
    if (!canvas || !stars || !ctx) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let drawStars: ReturnType<typeof createStars>;
    let sprite: HTMLCanvasElement;
    const target = { x: 0, y: 0 };
    const position = { x: 0, y: 0 };
    const head = { x: 0, y: 0 };
    const dots = new Map<string, TrailDot>();
    let player = document.querySelector<HTMLAudioElement>("audio[data-music-playing]");
    let warp: ReturnType<typeof createWarp>;
    let loading = false;
    const events = new AbortController();
    const { signal } = events;
    let dirty = true;
    let width = 1;
    let height = 1;
    let speed = 0;
    let lastMove = -Infinity;
    let previousFrame = 0;
    let frame = 0;

    const loadWarp = async () => {
      if (motion.matches || warp || loading) return;
      loading = true;
      try {
        const images = [pink, violet].map(src => {
          const image = new Image();
          image.src = src;
          return image;
        });
        await Promise.all(images.map(image => image.decode()));
        if (signal.aborted || motion.matches) return;
        warp = createWarp(canvas, images);
        warp?.resize(width, height);
        dirty = true;
      } catch (error) {
        console.warn("Using the static background", error);
      } finally {
        loading = false;
      }
    };

    const loseContext = (event: Event) => {
      event.preventDefault();
      canvas.style.opacity = "0";
      warp = undefined;
    };

    const resize = () => {
      width = Math.max(1, stars.clientWidth);
      height = Math.max(1, stars.clientHeight);
      const ratio = Math.min(window.devicePixelRatio, 2, 3840 / Math.max(width, height));
      for (const layer of [canvas, stars]) {
        layer.width = Math.round(width * ratio);
        layer.height = Math.round(height * ratio);
      }
      warp?.resize(width, height);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      dirty = true;
    };

    const animate = (now: number) => {
      // Twinkling alone needs fewer frames than steering the camera.
      if (speed < 0.0001 && now - lastMove >= trailMs && now - previousFrame < 32) {
        frame = requestAnimationFrame(animate);
        return;
      }
      const dt = Math.min(50, now - (previousFrame || now - 16));
      previousFrame = now;
      const prevX = position.x;
      const prevY = position.y;
      const ease = 1 - Math.exp(-dt / 120);
      position.x += (target.x - prevX) * ease;
      position.y += (target.y - prevY) * ease;

      // Accelerate into turns, then coast back to the resting zoom.
      const velocity = Math.min(1, Math.hypot(position.x - prevX, position.y - prevY) * 325 / Math.max(dt, 1));
      speed += (velocity - speed) * (1 - Math.exp(-dt / (velocity > speed ? 85 : 170)));
      const fade = Math.max(0, Math.min(1, (lastMove + trailMs - now) / 550));
      if (fade) {
        const follow = 1 - Math.exp(-dt / 32);
        head.x += ((target.x + 1) * width / 2 - head.x) * follow;
        head.y += ((target.y + 1) * height / 2 - head.y) * follow;
      }

      // The stars keep twinkling, but the photos only need repainting in motion.
      const moving = speed > 0.0001 || fade > 0;
      if (warp && (dirty || moving)) {
        warp.draw(position.x, position.y, speed, head.x, head.y, fade);
        if (canvas.style.opacity !== "1") canvas.style.opacity = "1";
        dirty = moving;
      }
      if (!player?.isConnected) player = document.querySelector<HTMLAudioElement>("audio[data-music-playing]");
      drawStars(width, height, position.x, position.y, prevX, prevY, speed, dt, player?.dataset.musicPlaying === "true");
      if (fade) dotTrail(ctx, sprite, head, dots, lastMove, now);
      else if (dots.size) dots.clear();
      frame = requestAnimationFrame(animate);
    };

    function handlePointerMove(event: PointerEvent) {
      if (motion.matches || event.pointerType === "touch") return;
      target.x = (event.clientX / width) * 2 - 1;
      target.y = (event.clientY / height) * 2 - 1;
      const now = performance.now();
      if (now - lastMove >= trailMs) {
        head.x = event.clientX;
        head.y = event.clientY;
      }
      lastMove = now;
    }

    function recenter() {
      lastMove = -Infinity;
      target.x = target.y = 0;
      dots.clear();
    }

    const refresh = () => {
      cancelAnimationFrame(frame);
      recenter();
      previousFrame = 0;
      if (motion.matches || document.hidden) return;
      drawStars ??= createStars(ctx);
      sprite ??= dotSprite();
      resize();
      loadWarp();
      frame = requestAnimationFrame(animate);
    };

    refresh();
    canvas.addEventListener("webglcontextlost", loseContext, { signal });
    canvas.addEventListener("webglcontextrestored", loadWarp, { signal });
    window.addEventListener("resize", resize, { signal });
    window.addEventListener("pointermove", handlePointerMove, { signal });
    window.addEventListener("blur", recenter, { signal });
    document.documentElement.addEventListener("pointerleave", recenter, { signal });
    document.addEventListener("visibilitychange", refresh, { signal });
    motion.addEventListener("change", refresh, { signal });
    return () => {
      cancelAnimationFrame(frame);
      warp?.dispose();
      events.abort();
    };
  }, []);

  return (
    <div aria-hidden="true" className="moving-background pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black">
      <div className="absolute inset-0 scale-x-[-1] bg-cover bg-center portrait:bg-[position:60%_center]"
        style={{ backgroundImage: `url('${pink}')` }} />
      <canvas ref={warpRef} className="absolute inset-0 h-full w-full opacity-0 motion-reduce:hidden" />
      <div className="absolute inset-0 bg-black/40 bg-[radial-gradient(ellipse_55%_62%_at_25%_35%,rgb(0_0_0_/_0.42)_0%,transparent_100%)]" />
      <canvas ref={starsRef} className="absolute inset-0 h-full w-full motion-reduce:hidden" />
    </div>
  );
}
