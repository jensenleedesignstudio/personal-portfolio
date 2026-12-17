import { focus, steering, warpStrength } from "./warp";

const twinkleMs = 2000;
const idleIntervalMs = 2;
const playingIntervalMs = 5 / 3;
const idleCount = Math.round(twinkleMs / idleIntervalMs);
const playingCount = Math.round(twinkleMs / playingIntervalMs);

const turn = steering * warpStrength - 0.075 * (1 - warpStrength);
const travel = 0.174 * warpStrength;

// Draw the soft glow once instead of blurring every star on every frame.
function starSprite() {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 32;
  const ctx = sprite.getContext("2d")!;
  const glow = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  glow.addColorStop(0, "#fff");
  glow.addColorStop(0.21, "#fff8e6");
  glow.addColorStop(0.32, "#fff3cc55");
  glow.addColorStop(1, "#fff3cc00");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 32, 32);
  return sprite;
}

export function createStars(ctx: CanvasRenderingContext2D) {
  const sprite = starSprite();
  const extraIntervalMs = twinkleMs / (playingCount - idleCount);

  // Stagger births over one twinkle. Only the extra stars pause and fade with music.
  const stars = Array.from({ length: playingCount }, (_, i) => ({
    age: i < idleCount ? -i * idleIntervalMs : -(i - idleCount) * extraIntervalMs - 1,
    x: 0, y: 0, z: 0, size: 0,
  }));
  let musicOpacity = 0;

  return function drawStars(width: number, height: number, x: number, y: number,
    prevX: number, prevY: number, speed: number, dt: number, playing: boolean) {
    musicOpacity = playing ? Math.min(1, musicOpacity + dt / 250) : Math.max(0, musicOpacity - dt / 1500);
    const centerX = focus.x + turn * x;
    const centerY = focus.y + turn * y;
    const count = musicOpacity > 0 ? playingCount : idleCount;
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = "#fff8e6";
    ctx.lineCap = "round";

    const step = dt * 0.00088 * speed * warpStrength;
    const trailScale = speed * warpStrength;
    const trailTime = 32 / Math.max(dt, 8);
    for (let i = 0; i < count; i++) {
      const star = stars[i];
      const extra = i >= idleCount;
      if (!extra || playing) star.age += dt;
      if (star.age < 0) continue;
      if (!star.z || star.age >= twinkleMs) {
        star.age %= twinkleMs;
        star.z = 0.25 + 1.35 * Math.cbrt(Math.random());
        star.size = 0.75 + Math.random() * 0.65;
        // Start anywhere on screen, even when the camera is turned.
        star.x = (Math.random() - centerX) * star.z + travel * x;
        star.y = (Math.random() - centerY) * star.z + travel * y;
      }

      const prevZ = star.z;
      star.z -= step;
      if (star.z <= 0.075) continue;
      const sx = (centerX + (star.x - travel * x) / star.z) * width;
      const sy = (centerY + (star.y - travel * y) / star.z) * height;
      if (sx < -24 || sx > width + 24 || sy < -24 || sy > height + 24) continue;

      const brightness = 0.65 * Math.sin(Math.PI * star.age / twinkleMs) ** 2;
      const opacity = brightness * Math.min(1, (star.z - 0.075) * 10) * (extra ? musicOpacity : 1);
      const radius = Math.min(1.9, star.size * (0.32 + 0.52 / star.z));
      if (opacity < 0.01) continue;
      ctx.globalAlpha = opacity;
      const glow = radius * 4;
      ctx.drawImage(sprite, sx - glow, sy - glow, glow * 2, glow * 2);
      if (speed < 0.05) continue;

      // Project the previous position too, so trails follow each star's path.
      const dx = sx - (focus.x + turn * prevX + (star.x - travel * prevX) / prevZ) * width;
      const dy = sy - (focus.y + turn * prevY + (star.y - travel * prevY) / prevZ) * height;
      const stretch = trailScale * Math.min(24 / (Math.hypot(dx, dy) + 0.01), trailTime);
      ctx.globalAlpha = opacity * Math.min(1, speed * 4);
      ctx.lineWidth = radius * 1.5;
      ctx.beginPath();
      ctx.moveTo(sx - dx * stretch, sy - dy * stretch);
      ctx.lineTo(sx + 0.01, sy);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  };
}
