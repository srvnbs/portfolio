import { useEffect, useRef, useState } from 'react';

const TRAIL_LENGTH = 12;
const TRAIL_INTERVAL = 16; // ~60fps

type TrailPoint = { x: number; y: number; id: number };

/**
 * Dotted trail that follows the mouse. Lives in its own component so its
 * per-frame state updates re-render only these dots, never the page.
 * Off on touch devices, below the md breakpoint (via `hidden md:block`),
 * and when the visitor asks for reduced motion.
 */
export function CursorTrail({ color }: { color: string }) {
  const [trail, setTrail] = useState<TrailPoint[]>([]);
  const [enabled, setEnabled] = useState(false);
  const idCounter = useRef(0);
  const lastUpdate = useRef(0);
  const idleTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const trailLength = useRef(0);
  trailLength.current = trail.length;

  // Enable only for a fine pointer without touch, and follow reduced-motion changes live
  useEffect(() => {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setEnabled(!isTouch && !reduceMotion.matches);
    update();
    reduceMotion.addEventListener('change', update);
    return () => reduceMotion.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!enabled) {
      setTrail([]);
      return;
    }

    // Drop the oldest point every 18ms once the mouse stops, and stop once one point is left
    const drainTrail = () => {
      if (trailLength.current <= 1) return;
      setTrail(prev => (prev.length <= 1 ? prev : prev.slice(1)));
      idleTimer.current = setTimeout(drainTrail, 18);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastUpdate.current < TRAIL_INTERVAL) return;
      lastUpdate.current = now;

      const id = ++idCounter.current;
      setTrail(prev => [...prev.slice(-(TRAIL_LENGTH - 1)), { x: e.clientX, y: e.clientY, id }]);

      clearTimeout(idleTimer.current);
      idleTimer.current = setTimeout(drainTrail, 80);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(idleTimer.current);
    };
  }, [enabled]);

  if (!enabled || trail.length === 0) return null;

  return (
    <div className="hidden md:block fixed inset-0 pointer-events-none" style={{ zIndex: 9999 }} aria-hidden="true">
      {trail.map((point, i) => {
        const progress = i / (trail.length - 1 || 1); // 0 (oldest) → 1 (newest)
        const size = 3 + progress * 5; // 3px → 8px
        const opacity = 0.08 + progress * 0.92; // fades out toward tail
        return (
          <div
            key={point.id}
            className="fixed rounded-full"
            style={{
              width: size,
              height: size,
              backgroundColor: color,
              opacity,
              left: point.x - size / 2,
              top: point.y - size / 2,
              transition: 'opacity 0.3s ease-out',
            }}
          />
        );
      })}
    </div>
  );
}
