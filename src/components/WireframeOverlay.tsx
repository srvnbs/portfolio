import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useTheme } from './Layout';
import { PenTrail } from './PenTrail';

type Box = { x: number; y: number; w: number; h: number };
type Note = { target: string; side: 'left' | 'right'; text: string };
type PlacedNote = Note & { n: number; y: number; lineFrom: number; lineTo: number; noteX: number };

const INK = '#ffffff';
const PAPER = '#0b4f8a';
const RULER = 22;
const NOTE_W = 220;
const NOTE_GAP = 40; // from the ruler / window edge to a note

const SHEETS: [string, string][] = [
  ['/work', 'Work'],
  ['/experiments', 'Experiments'],
  ['/contact', 'Contact'],
  ['/playground', 'Playground'],
];

function sheetName(pathname: string) {
  if (pathname === '/') return 'Home';
  return SHEETS.find(([prefix]) => pathname.startsWith(prefix))?.[1] ?? 'Page';
}

/**
 * Designer annotations per page, pinned to elements marked `data-wf="<target>"`.
 * A note is only drawn when the margin beside its element is wide enough.
 */
function notesFor(pathname: string): Note[] {
  if (pathname === '/') {
    return [
      { target: 'photo', side: 'right', text: 'Triple-tap me again to leave the wireframe, or use the switch at the top right.' },
      { target: 'headline', side: 'left', text: 'Display type: Merriweather at 56px. A serif adds warmth to a fintech portfolio.' },
      { target: 'cta', side: 'right', text: 'One primary action per page, and the only filled button.' },
    ];
  }
  if (/^\/work\/[^/]+$/.test(pathname)) {
    return [
      { target: 'project-title', side: 'left', text: 'Page title: Merriweather 30px, the same serif as every page.' },
      { target: 'project-summary', side: 'right', text: 'The only 18px text here: one line to decide whether to read on.' },
      { target: 'project-date', side: 'left', text: 'Date: 13px and muted, the lowest priority on the page.' },
    ];
  }
  return [];
}

/**
 * Wireframe mode extras, drawn over the page (see Layout's `wireframe`), like a
 * Figma file: rulers on the top and left edges, a frame label with the page and
 * window size, numbered designer annotations in the margins, a pen-tool trail
 * (PenTrail), a title block with
 * the switch back to the normal site, and on hover-capable devices a dashed
 * measuring box with width × height around whatever the pointer is on.
 * Keeps its per-frame state here so pointer movement never re-renders pages.
 */
export function WireframeOverlay() {
  const { pathname } = useLocation();
  const { toggleWireframe } = useTheme();
  const [box, setBox] = useState<Box | null>(null);
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const [view, setView] = useState({ w: window.innerWidth, h: window.innerHeight, scrollY: window.scrollY });
  const [notes, setNotes] = useState<PlacedNote[]>([]);
  const frame = useRef(0);

  // Pointer: measuring box and ruler markers (hover-capable devices only)
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const measure = (e: MouseEvent) => {
      setPointer({ x: e.clientX, y: e.clientY });
      const el = e.target instanceof Element ? e.target : null;
      if (!el || el === document.documentElement || el === document.body) return setBox(null);
      const r = el.getBoundingClientRect();
      // Skip page-sized wrappers: only measure things you can actually point at
      if (r.width > window.innerWidth * 0.9 && r.height > window.innerHeight * 0.6) return setBox(null);
      setBox({ x: r.left, y: r.top, w: r.width, h: r.height });
    };
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => measure(e));
    };
    const clear = () => { setBox(null); setPointer(null); };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', clear);
    return () => {
      cancelAnimationFrame(frame.current);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', clear);
    };
  }, []);

  // Window size and scroll: rulers, frame label and annotation positions
  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setBox(null);
        setView({ w: window.innerWidth, h: window.innerHeight, scrollY: window.scrollY });
      });
    };
    // Lazy pages and images change the layout after the route changes
    const resizeObserver = new ResizeObserver(update);
    resizeObserver.observe(document.body);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  // Place each annotation beside its element, if the margin has room for it
  useLayoutEffect(() => {
    const placed: PlacedNote[] = [];
    notesFor(pathname).forEach(note => {
      const el = document.querySelector(`[data-wf="${note.target}"]`);
      if (!el) return;
      const r = el.getBoundingClientRect();
      const y = r.top + r.height / 2;
      if (y < RULER + 40 || y > view.h - 120) return;
      const noteX = note.side === 'left' ? RULER + NOTE_GAP : view.w - NOTE_GAP - NOTE_W;
      const lineFrom = note.side === 'left' ? r.left - 12 : r.right + 12;
      const lineTo = note.side === 'left' ? noteX + NOTE_W + 8 : noteX - 8;
      if (note.side === 'left' ? lineFrom - lineTo < 32 : lineTo - lineFrom < 32) return;
      placed.push({ ...note, n: placed.length + 1, y, lineFrom, lineTo, noteX });
    });
    setNotes(placed);
  }, [pathname, view]);

  // Ruler labels every 100px: page coordinates down the side, window coordinates across
  const topLabels = Array.from({ length: Math.ceil(view.w / 100) }, (_, i) => i * 100).filter(x => x > 0);
  const firstY = Math.floor(view.scrollY / 100) * 100;
  const sideLabels = Array.from({ length: Math.ceil(view.h / 100) + 2 }, (_, i) => firstY + i * 100)
    .filter(y => y > 0 && y - view.scrollY > RULER + 8 && y - view.scrollY < view.h);
  const ticks = (dir: 'right' | 'bottom', offset = 0) => ({
    backgroundImage: [
      `repeating-linear-gradient(to ${dir}, ${INK} 0 1px, transparent 1px 100px)`,
      `repeating-linear-gradient(to ${dir}, ${INK} 0 1px, transparent 1px 50px)`,
      `repeating-linear-gradient(to ${dir}, rgba(255,255,255,0.6) 0 1px, transparent 1px 10px)`,
    ].join(', '),
    backgroundRepeat: 'no-repeat',
    ...(dir === 'right'
      ? { backgroundSize: '100% 100%, 100% 9px, 100% 5px', backgroundPosition: '0 100%, 0 100%, 0 100%' }
      : { backgroundSize: '100% calc(100% + 100px), 9px calc(100% + 100px), 5px calc(100% + 100px)', backgroundPosition: `100% ${offset}px, 100% ${offset}px, 100% ${offset}px` }),
  });

  return (
    <div className="wireframe-overlay fixed inset-0 pointer-events-none font-mono text-white" style={{ zIndex: 9998 }}>
      <div aria-hidden="true">
        <PenTrail />

        {/* Measuring box */}
        {box && (
          <>
            <div className="fixed" style={{ left: box.x, top: box.y, width: box.w, height: box.h, border: `1px dashed ${INK}` }} />
            <span
              className="fixed text-caption px-1.5 py-0.5 rounded-sm whitespace-nowrap"
              style={{ left: box.x, top: box.y > RULER + 28 ? box.y - 26 : box.y + box.h + 6, backgroundColor: PAPER, border: `1px solid ${INK}` }}
            >
              {Math.round(box.w)} × {Math.round(box.h)}
            </span>
          </>
        )}

        {/* Annotations */}
        {notes.map(note => (
          <div key={note.target}>
            <div
              className="fixed"
              style={{ left: Math.min(note.lineFrom, note.lineTo), width: Math.abs(note.lineFrom - note.lineTo), top: note.y, borderTop: `1px solid ${INK}` }}
            />
            <span
              className="fixed w-[22px] h-[22px] -mt-[11px] -ml-[11px] rounded-full border flex items-center justify-center text-caption"
              style={{ left: note.lineFrom, top: note.y, borderColor: INK, backgroundColor: PAPER }}
            >
              {note.n}
            </span>
            <p
              className="fixed text-caption leading-snug -translate-y-1/2"
              style={{ left: note.noteX, top: note.y, width: NOTE_W, textAlign: note.side === 'left' ? 'right' : 'left' }}
            >
              {note.text}
            </p>
          </div>
        ))}

        {/* Rulers and frame label: from the sm breakpoint up, where the page has room for them */}
        <div className="hidden sm:block">
        <div className="fixed top-0 right-0 text-caption" style={{ left: RULER, height: RULER, backgroundColor: PAPER, borderBottom: `1px solid rgba(255,255,255,0.6)`, ...ticks('right'), backgroundPosition: `-${RULER}px 100%, -${RULER}px 100%, -${RULER}px 100%` }}>
          {box && <div className="absolute top-0 bottom-0 bg-white/15" style={{ left: box.x - RULER, width: box.w }} />}
          {topLabels.map(x => (
            <span key={x} className="absolute top-0 leading-none pt-0.5" style={{ left: x - RULER + 3 }}>{x}</span>
          ))}
          {pointer && <div className="absolute top-0 bottom-0 w-px bg-white" style={{ left: pointer.x - RULER }} />}
        </div>
        <div className="fixed left-0 bottom-0 text-caption" style={{ top: RULER, width: RULER, backgroundColor: PAPER, borderRight: `1px solid rgba(255,255,255,0.6)`, ...ticks('bottom', -((view.scrollY + RULER) % 100)) }}>
          {box && <div className="absolute left-0 right-0 bg-white/15" style={{ top: box.y - RULER, height: box.h }} />}
          {sideLabels.map(y => (
            <span key={y} className="absolute left-0 leading-none pl-0.5 origin-top-left -rotate-90" style={{ top: y - view.scrollY - RULER - 3 }}>{y}</span>
          ))}
          {pointer && <div className="absolute left-0 right-0 h-px bg-white" style={{ top: pointer.y - RULER }} />}
        </div>
        <div className="fixed top-0 left-0" style={{ width: RULER, height: RULER, backgroundColor: PAPER, borderRight: `1px solid rgba(255,255,255,0.6)`, borderBottom: `1px solid rgba(255,255,255,0.6)` }} />

        {/* Frame label, as Figma shows above every frame */}
        <span className="fixed text-caption" style={{ left: RULER + 12, top: RULER + 10 }}>
          {sheetName(pathname)} · {view.w} × {view.h}
        </span>
        </div>
      </div>

      {/* Title block, with the way back to the normal site */}
      <div
        className="pointer-events-auto fixed right-4 text-caption leading-snug border grid grid-cols-[auto_auto]"
        style={{ top: RULER + 10, borderColor: 'rgba(255,255,255,0.7)', backgroundColor: PAPER }}
      >
        <div className="hidden sm:block col-span-2 px-2 py-1 border-b" style={{ borderColor: 'inherit' }}>
          Drawn by S. S. Biyyapu, Senior Product Designer
        </div>
        <div className="px-2 py-1 border-r flex items-center" style={{ borderColor: 'inherit' }}>
          Sheet: {sheetName(pathname)}
        </div>
        <button
          type="button"
          role="switch"
          aria-checked="true"
          onClick={e => {
            const r = e.currentTarget.getBoundingClientRect();
            toggleWireframe({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
          }}
          className="flex items-center justify-between gap-2 px-2 min-h-9 cursor-pointer hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white focus-visible:-outline-offset-4"
        >
          Wireframe
          <span className="relative w-7 h-4 rounded-full border border-white shrink-0" aria-hidden="true">
            <span className="absolute top-[2px] right-[2px] w-2.5 h-2.5 rounded-full bg-white" />
          </span>
        </button>
      </div>
    </div>
  );
}
