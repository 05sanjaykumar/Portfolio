"use client";

import { useEffect, useRef, useState } from "react";
import { AudioLines, Pause, Play } from "lucide-react";
import { useTheme } from "next-themes";

// Project a twisted tube onto the canvas. Reuse both the ring samples and the
// point buffer so that moving the figure doesn't allocate per particle.
const ring = Array.from({ length: 96 }, (_, i) => {
  const v = i * Math.PI * 2 / 96;
  return { wide: 80 * Math.cos(v), narrow: 42 * Math.sin(v) };
});
const rings = 300;

function drawSignal(ctx: CanvasRenderingContext2D, points: Float32Array, time: number, dark: boolean) {
  const { width, height } = ctx.canvas;
  const tilt = 0.68 + 0.15 * Math.sin(time * 0.6);
  const c = Math.cos(tilt), s = Math.sin(tilt);
  let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity;
  let index = 0;
  for (let i = 0; i < rings; i++) {
    const u = i * Math.PI * 2 / rings;
    const cos = Math.cos(u), sin = Math.sin(u);
    const radius = 134 + 18 * Math.sin(3 * u + time);
    const twist = 1.5 * u + 0.5 * time;
    const ct = Math.cos(twist), st = Math.sin(twist);
    const ripple = 54 * Math.sin(2 * u + time * 0.6 + 0.5);
    const thickness = 1 + 0.18 * Math.cos(3 * u + 0.9 * time);
    for (const { wide, narrow } of ring) {
      const r = radius + wide * thickness * ct - narrow * st;
      const z = ripple + wide * thickness * st + narrow * ct;
      const x = r * cos * 1.14;
      const y = r * sin * c - z * s;
      points[index++] = x;
      points[index++] = y;
      points[index++] = (r * sin * s + z * c) / 230;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
  }

  // Fit every pose, leaving a margin for the playback control.
  const scale = Math.min(width * 0.94 / (right - left), height * 0.87 / (bottom - top));
  const dx = (width - scale * (left + right)) / 2;
  const dy = (height * 0.94 - scale * (top + bottom)) / 2;
  ctx.clearRect(0, 0, width, height);
  ctx.setTransform(scale, 0, 0, scale, dx, dy);
  ctx.fillStyle = dark ? "#8faaff" : "#153ffc";
  for (let i = 0; i < points.length; i += 3) {
    const depth = points[i + 2];
    const size = 1.48 + depth * 0.63;
    ctx.globalAlpha = 0.67 + depth * 0.31;
    ctx.fillRect(points[i], points[i + 1], size, size);
  }
  ctx.resetTransform();
}

export function Signal() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const elapsed = useRef(0);
  const [paused, setPaused] = useState<boolean | null>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const element = canvas.current;
    const ctx = element?.getContext("2d");
    if (!element || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const followPreference = () => setPaused(reduced.matches);
    if (paused === null) followPreference();
    reduced.addEventListener("change", followPreference);

    let frame = 0, last = 0;
    const points = new Float32Array(rings * ring.length * 3);
    const render = () => drawSignal(ctx, points, elapsed.current, resolvedTheme === "dark");
    function tick(now: number) {
      if (now - last >= 1000 / 30) {
        elapsed.current += Math.min(60, now - last) * 0.00036;
        render();
        last = now;
      }
      frame = requestAnimationFrame(tick);
    }
    const resize = new ResizeObserver(() => {
      const dpr = Math.min(2, window.devicePixelRatio);
      element.width = Math.round(element.clientWidth * dpr);
      element.height = Math.round(element.clientHeight * dpr);
      render();
    });
    resize.observe(element);
    const inView = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && paused === false) frame = requestAnimationFrame(tick);
    });
    inView.observe(element);
    return () => {
      cancelAnimationFrame(frame);
      inView.disconnect();
      resize.disconnect();
      reduced.removeEventListener("change", followPreference);
    };
  }, [paused, resolvedTheme]);

  return (
    <figure className="signal">
      <canvas ref={canvas} aria-hidden="true" />
      <figcaption>
        <span className="signal-label"><AudioLines size={17} /> Signal field</span>
        <button type="button" className="icon-button" aria-label={paused ? "Play animation" : "Pause animation"}
          onClick={() => setPaused(!paused)}>
          {paused ? <Play /> : <Pause />}
        </button>
      </figcaption>
    </figure>
  );
}
