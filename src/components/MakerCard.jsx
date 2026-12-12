import { useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Orbit, Pencil, Undo2 } from 'lucide-react';
import { DoodleStar } from './Doodles';
import InteractiveIconCloud from './InteractiveIconCloud';
import { LofiControls } from './LofiPlayer';

const canvasSize = 800;
const notebookViews = [
  { id: 'sketch', label: 'Sketch pad', icon: Pencil },
  { id: 'orbit', label: 'Tech orbit', icon: Orbit },
];

export default function MakerCard() {
  const [view, setView] = useState('sketch');
  const [strokeCount, setStrokeCount] = useState(0);
  const canvasRef = useRef(null);
  const strokes = useRef([]);
  const activePointer = useRef(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  function getPoint(event) {
    const bounds = event.currentTarget.getBoundingClientRect();
    return {
      x: ((event.clientX - bounds.left) / bounds.width) * canvasSize,
      y: ((event.clientY - bounds.top) / bounds.height) * canvasSize,
    };
  }

  function paintSegment(context, start, end = start) {
    context.fillStyle = '#5967A8';
    context.strokeStyle = '#5967A8';
    context.lineWidth = 6;
    context.lineCap = 'round';
    context.beginPath();

    if (start.x === end.x && start.y === end.y) {
      context.arc(start.x, start.y, 3, 0, Math.PI * 2);
      context.fill();
    } else {
      context.moveTo(start.x, start.y);
      context.lineTo(end.x, end.y);
      context.stroke();
    }
  }

  function startStroke(event) {
    if (event.button !== 0 || activePointer.current !== null) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    activePointer.current = event.pointerId;
    const point = getPoint(event);
    strokes.current.push([point]);
    paintSegment(event.currentTarget.getContext('2d'), point);
    setStrokeCount(strokes.current.length);
  }

  function continueStroke(event) {
    if (activePointer.current !== event.pointerId) return;

    const stroke = strokes.current.at(-1);
    const point = getPoint(event);
    paintSegment(event.currentTarget.getContext('2d'), stroke.at(-1), point);
    stroke.push(point);
  }

  function finishStroke(event) {
    if (activePointer.current === event.pointerId) activePointer.current = null;
  }

  function undoStroke() {
    activePointer.current = null;
    strokes.current.pop();

    const context = canvasRef.current.getContext('2d');
    context.clearRect(0, 0, canvasSize, canvasSize);

    for (const stroke of strokes.current) {
      paintSegment(context, stroke[0]);
      for (let index = 1; index < stroke.length; index += 1) {
        paintSegment(context, stroke[index - 1], stroke[index]);
      }
    }

    setStrokeCount(strokes.current.length);
  }

  return (
    <div className="relative mx-auto w-full max-w-[27rem]">
      <div
        className="pointer-events-none absolute -right-2 -top-3 z-10 rotate-12 sm:-right-3"
        aria-hidden="true"
      >
        <DoodleStar size={30} stroke="#5967A8" />
      </div>

      <div className="rounded-[1.25rem] border-[1.5px] border-ink bg-white p-3 shadow-sketch-lg sm:p-4">
        <div
          role="group"
          aria-label="Sketchbook views"
          className="mb-3 grid grid-cols-2 gap-1 rounded-xl border border-pencil bg-paper p-1"
        >
          {notebookViews.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={view === id}
              aria-controls={`maker-${id}`}
              onClick={() => setView(id)}
              className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border px-1.5 text-[0.8125rem] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-sketch sm:gap-2 sm:px-3 sm:text-sm ${
                view === id
                  ? 'border-ink bg-white text-ink shadow-sketch'
                  : 'border-transparent text-ink-muted hover:bg-indigo-tint hover:text-ink'
              }`}
            >
              <Icon size={16} className="text-indigo-deep" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>

        <div className="relative isolate overflow-hidden rounded-xl border border-pencil bg-paper-light bg-[radial-gradient(#5967a835_1px,transparent_1px)] bg-[length:16px_16px]">
          <div id="maker-sketch" hidden={view !== 'sketch'} className="relative aspect-square">
            <img
              src={`${import.meta.env.BASE_URL}developer-doodle.png`}
              alt="Hand-drawn portrait of Chay working on a laptop"
              draggable="false"
              width={500}
              height={500}
              className="pointer-events-none absolute inset-0 h-full w-full scale-110 select-none object-contain"
            />
            <canvas
              ref={canvasRef}
              width={canvasSize}
              height={canvasSize}
              onPointerDown={startStroke}
              onPointerMove={continueStroke}
              onPointerUp={finishStroke}
              onPointerCancel={finishStroke}
              onLostPointerCapture={finishStroke}
              aria-label="Draw on the illustration"
              className="absolute inset-0 h-full w-full touch-none cursor-crosshair"
            />
          </div>
          <div id="maker-orbit" hidden={view !== 'orbit'}>
            {view === 'orbit' && (
              <div className="flex aspect-square items-center justify-center px-3">
                <InteractiveIconCloud size={320} staticLayout={shouldReduceMotion} />
              </div>
            )}
          </div>
        </div>

        <div className="mt-2 flex min-h-11 items-center justify-between gap-2 px-0.5">
          <p aria-live="polite" className="font-hand text-lg font-semibold leading-none text-indigo-deep sm:text-xl">
            {view === 'sketch' ? 'Draw on the page!' : shouldReduceMotion ? 'Tools I work with' : 'Drag to spin'}
          </p>
          {view === 'sketch' ? (
            <button
              type="button"
              onClick={undoStroke}
              disabled={strokeCount === 0}
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md px-2 text-sm text-ink-muted hover:bg-paper hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-sketch disabled:opacity-50"
            >
              <Undo2 size={15} aria-hidden="true" />
              Undo
            </button>
          ) : (
            <a
              href="#skills"
              className="inline-flex min-h-11 shrink-0 items-center rounded-md px-2 text-sm text-ink-muted underline underline-offset-4 hover:text-indigo-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-sketch"
            >
              View skills
            </a>
          )}
        </div>
        <div className="mt-1 flex justify-center border-t border-pencil pt-2">
          <LofiControls />
        </div>
      </div>
    </div>
  );
}
