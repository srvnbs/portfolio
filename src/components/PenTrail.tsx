import { useEffect, useRef, useState } from 'react';

type Point = { x: number; y: number; t: number; anchor: boolean };

const LIFE_MS = 800; // how long a stretch of path stays before it fades out
const MIN_STEP = 4; // ignore pointer moves shorter than this (px)
const ANCHOR_EVERY = 56; // px of travel between anchor points
const INK = '#ffffff';
const PAPER = '#0b4f8a';

const mid = (a: Point, b: Point) => `${(a.x + b.x) / 2} ${(a.y + b.y) / 2}`;

/**
 * Wireframe mode's cursor effect: like Figma's pen tool, moving the pointer draws
 * a smooth white vector path with square anchor points that fades after a moment.
 * Hover-capable devices only, off under prefers-reduced-motion. Keeps its
 * per-frame state here so pointer movement never re-renders pages.
 */
export function PenTrail() {
  const [points, setPoints] = useState<Point[]>([]);
  const live = useRef<Point[]>([]);
  const travelled = useRef(0);
  const frame = useRef(0);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduceMotion) return;

    // Drop expired points each frame; stop the loop once the path is gone
    const tick = () => {
      const now = performance.now();
      live.current = live.current.filter(p => now - p.t < LIFE_MS);
      setPoints(live.current);
      frame.current = live.current.length ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e: MouseEvent) => {
      const last = live.current[live.current.length - 1];
      const step = last ? Math.hypot(e.clientX - last.x, e.clientY - last.y) : 0;
      if (last && step < MIN_STEP) return;
      travelled.current += step;
      const anchor = !last || travelled.current >= ANCHOR_EVERY;
      if (anchor) travelled.current = 0;
      live.current = [...live.current, { x: e.clientX, y: e.clientY, t: performance.now(), anchor }];
      if (!frame.current) frame.current = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  if (points.length < 2) return null;
  const now = performance.now();
  const fade = (p: Point) => Math.max(0, 1 - (now - p.t) / LIFE_MS);

  // Smooth path through the points (quadratic curves via midpoints), one piece
  // per segment so each can fade with its age
  const segments = points.slice(1).map((p, i) => {
    const prev = points[i];
    const start = i === 0 ? `${prev.x} ${prev.y}` : mid(points[i - 1], prev);
    const end = i === points.length - 2 ? `${p.x} ${p.y}` : mid(prev, p);
    return { d: `M ${start} Q ${prev.x} ${prev.y} ${end}`, opacity: fade(prev) };
  });

  return (
    <svg className="fixed inset-0 w-full h-full pointer-events-none" aria-hidden="true">
      {segments.map((s, i) => (
        <path key={i} d={s.d} fill="none" stroke={INK} strokeWidth={1.25} strokeLinecap="round" opacity={s.opacity} />
      ))}
      {points.filter(p => p.anchor).map(p => (
        <rect
          key={p.t}
          x={p.x - 3.5}
          y={p.y - 3.5}
          width={7}
          height={7}
          fill={PAPER}
          stroke={INK}
          strokeWidth={1.25}
          opacity={fade(p)}
        />
      ))}
    </svg>
  );
}
