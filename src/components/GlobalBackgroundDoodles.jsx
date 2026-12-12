import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import {
  DoodleBulb,
  DoodleCodeBracket,
  DoodleCoffee,
  DoodleCrosshair,
  DoodleCurlyBrace,
  DoodleLoop,
  DoodleSparkle,
  DoodleStar,
  DoodleTerminalPrompt,
} from './Doodles';

// Comprehensive set of randomly distributed stars spanning the entire page from top to bottom
const allPageStars = [
  // --- HERO SECTION (0% - 16%) ---
  { id: 'h1', top: '3%', left: '6%', size: 28, stroke: '#5967A8', opacity: 0.85, dur: 9.2 },
  { id: 'h2', top: '7%', left: '20%', size: 16, stroke: '#20201F', opacity: 0.55, dur: 11.5 },
  { id: 'h3', top: '2%', left: '38%', size: 22, stroke: '#5967A8', opacity: 0.75, dur: 10.8 },
  { id: 'h4', top: '6%', left: '52%', size: 15, stroke: '#71706B', opacity: 0.6, dur: 12.0 },
  { id: 'h5', top: '4%', left: '68%', size: 24, stroke: '#5967A8', opacity: 0.8, dur: 8.9 },
  { id: 'h6', top: '8%', left: '82%', size: 26, stroke: '#20201F', opacity: 0.7, dur: 10.6 },
  { id: 'h7', top: '3%', left: '94%', size: 20, stroke: '#5967A8', opacity: 0.65, dur: 11.2 },
  { id: 'h8', top: '11%', left: '10%', size: 18, stroke: '#71706B', opacity: 0.55, dur: 10.1 },
  { id: 'h9', top: '14%', left: '46%', size: 22, stroke: '#5967A8', opacity: 0.75, dur: 9.4 },
  { id: 'h10', top: '13%', left: '90%', size: 24, stroke: '#20201F', opacity: 0.6, dur: 11.4 },

  // --- TRANSITION HERO -> ABOUT (16% - 24%) ---
  { id: 't1', top: '17%', left: '4%', size: 20, stroke: '#5967A8', opacity: 0.7, dur: 10.9 },
  { id: 't2', top: '19%', left: '25%', size: 15, stroke: '#71706B', opacity: 0.5, dur: 12.8 },
  { id: 't3', top: '18%', left: '72%', size: 22, stroke: '#5967A8', opacity: 0.75, dur: 9.3 },
  { id: 't4', top: '22%', left: '95%', size: 18, stroke: '#20201F', opacity: 0.55, dur: 11.0 },

  // --- ABOUT SECTION (24% - 40%) ---
  { id: 'a1', top: '25%', left: '8%', size: 24, stroke: '#20201F', opacity: 0.65, dur: 10.7 },
  { id: 'a2', top: '28%', left: '30%', size: 16, stroke: '#5967A8', opacity: 0.7, dur: 11.3 },
  { id: 'a3', top: '26%', left: '60%', size: 19, stroke: '#71706B', opacity: 0.5, dur: 9.1 },
  { id: 'a4', top: '31%', left: '88%', size: 26, stroke: '#5967A8', opacity: 0.8, dur: 8.8 },
  { id: 'a5', top: '35%', left: '3%', size: 20, stroke: '#5967A8', opacity: 0.7, dur: 12.6 },
  { id: 'a6', top: '37%', left: '48%', size: 15, stroke: '#20201F', opacity: 0.45, dur: 13.2 },
  { id: 'a7', top: '36%', left: '92%', size: 22, stroke: '#5967A8', opacity: 0.75, dur: 10.5 },
  { id: 'a8', top: '39%', left: '16%', size: 17, stroke: '#71706B', opacity: 0.5, dur: 11.1 },

  // --- PROJECTS SECTION (40% - 58%) ---
  { id: 'p1', top: '41%', left: '6%', size: 26, stroke: '#5967A8', opacity: 0.8, dur: 9.4 },
  { id: 'p2', top: '43%', left: '22%', size: 16, stroke: '#20201F', opacity: 0.5, dur: 11.2 },
  { id: 'p3', top: '42%', left: '78%', size: 24, stroke: '#5967A8', opacity: 0.75, dur: 9.0 },
  { id: 'p4', top: '45%', left: '95%', size: 18, stroke: '#71706B', opacity: 0.55, dur: 12.7 },
  { id: 'p5', top: '49%', left: '2%', size: 20, stroke: '#20201F', opacity: 0.6, dur: 10.8 },
  { id: 'p6', top: '52%', left: '40%', size: 15, stroke: '#5967A8', opacity: 0.65, dur: 11.4 },
  { id: 'p7', top: '50%', left: '86%', size: 26, stroke: '#5967A8', opacity: 0.8, dur: 8.7 },
  { id: 'p8', top: '55%', left: '12%', size: 18, stroke: '#71706B', opacity: 0.5, dur: 13.1 },
  { id: 'p9', top: '57%', left: '93%', size: 22, stroke: '#20201F', opacity: 0.65, dur: 10.6 },

  // --- SKILLS SECTION (58% - 72%) ---
  { id: 'sk1', top: '60%', left: '5%', size: 24, stroke: '#5967A8', opacity: 0.75, dur: 9.3 },
  { id: 'sk2', top: '63%', left: '32%', size: 16, stroke: '#20201F', opacity: 0.5, dur: 12.6 },
  { id: 'sk3', top: '61%', left: '70%', size: 20, stroke: '#5967A8', opacity: 0.7, dur: 10.9 },
  { id: 'sk4', top: '65%', left: '96%', size: 18, stroke: '#71706B', opacity: 0.55, dur: 11.2 },
  { id: 'sk5', top: '68%', left: '3%', size: 22, stroke: '#5967A8', opacity: 0.8, dur: 8.9 },
  { id: 'sk6', top: '70%', left: '55%', size: 15, stroke: '#20201F', opacity: 0.45, dur: 12.8 },
  { id: 'sk7', top: '71%', left: '88%', size: 24, stroke: '#5967A8', opacity: 0.75, dur: 10.5 },

  // --- STUDY JOURNEY (72% - 86%) ---
  { id: 'sj1', top: '73%', left: '7%', size: 26, stroke: '#20201F', opacity: 0.65, dur: 10.6 },
  { id: 'sj2', top: '76%', left: '24%', size: 16, stroke: '#5967A8', opacity: 0.7, dur: 11.1 },
  { id: 'sj3', top: '75%', left: '82%', size: 22, stroke: '#5967A8', opacity: 0.75, dur: 9.2 },
  { id: 'sj4', top: '79%', left: '95%', size: 19, stroke: '#71706B', opacity: 0.55, dur: 12.9 },
  { id: 'sj5', top: '81%', left: '4%', size: 22, stroke: '#5967A8', opacity: 0.8, dur: 8.8 },
  { id: 'sj6', top: '83%', left: '45%', size: 15, stroke: '#20201F', opacity: 0.5, dur: 13.3 },
  { id: 'sj7', top: '85%', left: '89%', size: 24, stroke: '#5967A8', opacity: 0.7, dur: 10.7 },

  // --- TERMINAL SECTION (86% - 98%) ---
  { id: 'tr1', top: '88%', left: '8%', size: 26, stroke: '#5967A8', opacity: 0.85, dur: 9.1 },
  { id: 'tr2', top: '91%', left: '28%', size: 16, stroke: '#20201F', opacity: 0.5, dur: 11.4 },
  { id: 'tr3', top: '89%', left: '74%', size: 22, stroke: '#5967A8', opacity: 0.75, dur: 10.5 },
  { id: 'tr4', top: '93%', left: '94%', size: 24, stroke: '#20201F', opacity: 0.65, dur: 10.8 },
  { id: 'tr5', top: '95%', left: '5%', size: 20, stroke: '#71706B', opacity: 0.6, dur: 12.7 },
  { id: 'tr6', top: '97%', left: '48%', size: 18, stroke: '#5967A8', opacity: 0.75, dur: 9.3 },
  { id: 'tr7', top: '96%', left: '86%', size: 22, stroke: '#5967A8', opacity: 0.8, dur: 9.0 },
];

// Scattered sparkles across the full page
const allPageSparkles = [
  { id: 'sp1', top: '5%', left: '15%', size: 18, stroke: '#5967A8' },
  { id: 'sp2', top: '10%', left: '60%', size: 16, stroke: '#5967A8' },
  { id: 'sp3', top: '21%', left: '12%', size: 17, stroke: '#20201F' },
  { id: 'sp4', top: '30%', left: '92%', size: 19, stroke: '#5967A8' },
  { id: 'sp5', top: '41%', left: '18%', size: 16, stroke: '#5967A8' },
  { id: 'sp6', top: '53%', left: '90%', size: 18, stroke: '#20201F' },
  { id: 'sp7', top: '64%', left: '10%', size: 17, stroke: '#5967A8' },
  { id: 'sp8', top: '74%', left: '92%', size: 18, stroke: '#5967A8' },
  { id: 'sp9', top: '82%', left: '15%', size: 17, stroke: '#20201F' },
  { id: 'sp10', top: '90%', left: '88%', size: 18, stroke: '#5967A8' },
  { id: 'sp11', top: '96%', left: '30%', size: 16, stroke: '#5967A8' },
];

// Curl squiggles, braces, brackets, and margin notes
const allPageDoodles = [
  // Curly braces in margins
  { type: 'brace', side: 'left', top: '15%', left: '1%', height: 80, stroke: '#20201F', opacity: 0.35 },
  { type: 'brace', side: 'right', top: '22%', right: '1%', height: 80, stroke: '#20201F', opacity: 0.35 },
  { type: 'brace', side: 'left', top: '44%', left: '1%', height: 85, stroke: '#20201F', opacity: 0.3 },
  { type: 'brace', side: 'right', top: '58%', right: '1%', height: 85, stroke: '#20201F', opacity: 0.3 },
  { type: 'brace', side: 'left', top: '76%', left: '1%', height: 80, stroke: '#20201F', opacity: 0.3 },
  { type: 'brace', side: 'right', top: '90%', right: '1%', height: 80, stroke: '#20201F', opacity: 0.3 },

  // Squiggle loops
  { type: 'loop', top: '8%', left: '30%', width: 52, stroke: '#5967A8', opacity: 0.5 },
  { type: 'loop', top: '27%', right: '5%', width: 56, stroke: '#5967A8', opacity: 0.55 },
  { type: 'loop', top: '48%', left: '5%', width: 50, stroke: '#20201F', opacity: 0.4 },
  { type: 'loop', top: '68%', right: '8%', width: 54, stroke: '#5967A8', opacity: 0.5 },
  { type: 'loop', top: '82%', left: '6%', width: 52, stroke: '#5967A8', opacity: 0.55 },
  { type: 'loop', top: '94%', right: '7%', width: 52, stroke: '#5967A8', opacity: 0.5 },

  // Code brackets < />
  { type: 'code', top: '12%', left: '4%', width: 36, stroke: '#20201F', opacity: 0.4 },
  { type: 'code', top: '34%', right: '3%', width: 38, stroke: '#20201F', opacity: 0.45 },
  { type: 'code', top: '56%', left: '4%', width: 36, stroke: '#20201F', opacity: 0.4 },
  { type: 'code', top: '78%', right: '4%', width: 38, stroke: '#20201F', opacity: 0.4 },
  { type: 'code', top: '92%', left: '3%', width: 36, stroke: '#20201F', opacity: 0.4 },

  // Terminal prompts >_
  { type: 'terminal', top: '14%', left: '26%', width: 28, stroke: '#5967A8', opacity: 0.6 },
  { type: 'terminal', top: '67%', left: '2%', width: 28, stroke: '#5967A8', opacity: 0.55 },
  { type: 'terminal', top: '87%', right: '12%', width: 28, stroke: '#5967A8', opacity: 0.6 },

  // Idea lightbulb & coffee
  { type: 'bulb', top: '9%', right: '12%', size: 30, stroke: '#20201F', opacity: 0.75 },
  { type: 'coffee', top: '37%', left: '2%', size: 28, stroke: '#20201F', opacity: 0.6 },
  { type: 'bulb', top: '74%', left: '3%', size: 28, stroke: '#20201F', opacity: 0.65 },

  // Handwritten margin notes
  { type: 'note', text: '// personal sketchbook', top: '23%', left: '2%', rotate: '-6deg' },
  { type: 'note', text: '* crafting systems *', top: '46%', right: '2%', rotate: '5deg' },
  { type: 'note', text: '✦ cadt cs journey', top: '75%', right: '2%', rotate: '-4deg' },
  { type: 'note', text: '// interactive terminal', top: '89%', left: '2%', rotate: '4deg' },
];

/**
 * Organic Levitation Engine:
 * Generates smooth, multi-point 2D floating & wandering paths so doodles
 * drift across space in organic curves rather than just bouncing up and down.
 */
function createLevitationPath(seed, rangeX = 32, rangeY = 38, baseDuration = 10) {
  // Deterministic pseudo-random offsets based on index
  const s1 = Math.sin(seed * 12.34);
  const c1 = Math.cos(seed * 9.87);
  const s2 = Math.sin(seed * 5.67);
  const c2 = Math.cos(seed * 15.43);

  const dx1 = Math.round(s1 * rangeX);
  const dx2 = Math.round(-c1 * rangeX * 1.15);
  const dx3 = Math.round(s2 * rangeX * 1.3);
  const dx4 = Math.round(-s1 * rangeX * 0.7);

  const dy1 = Math.round(-Math.abs(c1) * rangeY - 8);
  const dy2 = Math.round(s2 * rangeY * 0.95);
  const dy3 = Math.round(-(0.35 + Math.abs(s1) * 0.65) * rangeY * 1.2);
  const dy4 = Math.round(c2 * rangeY * 0.75);

  const r1 = Math.round(s1 * 26);
  const r2 = Math.round(-c1 * 22);
  const r3 = Math.round(s2 * 30);
  const r4 = Math.round(-c2 * 18);

  const dur = baseDuration + Math.abs(s1) * 5;

  return {
    animate: {
      x: [0, dx1, dx2, dx3, dx4, 0],
      y: [0, dy1, dy2, dy3, dy4, 0],
      rotate: [0, r1, r2, r3, r4, 0],
      scale: [1, 1.12, 0.92, 1.15, 0.96, 1],
    },
    transition: {
      duration: dur,
      repeat: Infinity,
      ease: 'easeInOut',
      repeatType: 'mirror',
    },
  };
}

// Helper to spawn dynamic random drifting doodles with wandering trajectories
function createRandomDoodle(seq) {
  const kinds = ['star', 'sparkle', 'loop', 'bulb', 'code', 'crosshair', 'coffee', 'heart'];
  const kind = kinds[Math.floor(Math.random() * kinds.length)];
  const strokes = ['#5967A8', '#20201F', '#71706B', '#3D7856'];
  const stroke = strokes[Math.floor(Math.random() * strokes.length)];

  // Bias positioning towards margins or middle gaps
  const marginRand = Math.random();
  let leftPercent;
  if (marginRand < 0.45) {
    leftPercent = 2 + Math.random() * 14;
  } else if (marginRand < 0.90) {
    leftPercent = 84 + Math.random() * 13;
  } else {
    leftPercent = 25 + Math.random() * 50;
  }

  const topPercent = 4 + Math.random() * 92;
  const size = 18 + Math.floor(Math.random() * 14);
  const durationMs = 8000 + Math.floor(Math.random() * 4000); // 8 - 12s

  // Multi-point drift path across 2D plane
  const driftX1 = (Math.random() - 0.5) * 45;
  const driftX2 = (Math.random() - 0.5) * 60;
  const driftY1 = -20 - Math.random() * 30;
  const driftY2 = -45 - Math.random() * 45;
  const rotation = (Math.random() - 0.5) * 60;

  return {
    id: `dyn-doodle-${seq}-${Date.now()}`,
    kind,
    stroke,
    size,
    left: `${leftPercent.toFixed(1)}%`,
    top: `${topPercent.toFixed(1)}%`,
    durationMs,
    durationSec: durationMs / 1000,
    driftX1,
    driftX2,
    driftY1,
    driftY2,
    rotation,
    createdAt: Date.now(),
  };
}

// Inline mini SVG heart
function MiniHeart({ size = 20, stroke = '#5967A8' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 21 C 12 21, 3 14, 3 8.5 C 3 5.5, 5.5 3, 8.5 3 C 10.5 3, 11.5 4, 12 5 C 12.5 4, 13.5 3, 15.5 3 C 18.5 3, 21 5.5, 21 8.5 C 21 14, 12 21, 12 21 Z"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function GlobalBackgroundDoodles({ minimal = false }) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [randomDoodles, setRandomDoodles] = useState([]);
  const doodleCounterRef = useRef(0);

  const visibleStars = useMemo(
    () => (minimal ? allPageStars.filter((_, idx) => idx % 5 === 0) : allPageStars),
    [minimal]
  );
  const visibleSparkles = useMemo(
    () => (minimal ? allPageSparkles.filter((_, idx) => idx % 4 === 0) : allPageSparkles),
    [minimal]
  );
  const visibleDoodles = useMemo(
    () => (minimal ? allPageDoodles.filter((d, idx) => d.type !== 'note' && idx % 4 === 0) : allPageDoodles),
    [minimal]
  );

  // Active dynamic random doodle spawner
  useEffect(() => {
    if (shouldReduceMotion) return;

    const initialCount = minimal ? 2 : 6;
    const maxCount = minimal ? 3 : 12;
    const intervalMs = minimal ? 4200 : 2200;

    // Initial batch of random floating doodles
    const initialBatch = Array.from({ length: initialCount }, (_, i) => createRandomDoodle(i));
    setRandomDoodles(initialBatch);

    // Periodically spawn new random doodles that levitate across the background
    const interval = setInterval(() => {
      setRandomDoodles((prev) => {
        const now = Date.now();
        const active = prev.filter((d) => now - d.createdAt < d.durationMs);
        if (active.length >= maxCount) return active;
        doodleCounterRef.current += 1;
        return [...active, createRandomDoodle(doodleCounterRef.current)];
      });
    }, intervalMs);

    return () => clearInterval(interval);
  }, [shouldReduceMotion, minimal]);

  // Render specific doodle kind for dynamic spawner
  const renderDynamicDoodle = (doodle) => {
    const { kind, size, stroke } = doodle;
    switch (kind) {
      case 'star':
        return <DoodleStar size={size} stroke={stroke} />;
      case 'sparkle':
        return <DoodleSparkle size={size} stroke={stroke} />;
      case 'loop':
        return <DoodleLoop width={size * 1.8} height={size} stroke={stroke} />;
      case 'code':
        return <DoodleCodeBracket width={size * 1.5} height={size} stroke={stroke} />;
      case 'bulb':
        return <DoodleBulb size={size} stroke={stroke} />;
      case 'coffee':
        return <DoodleCoffee size={size} stroke={stroke} />;
      case 'crosshair':
        return <DoodleCrosshair size={size} stroke={stroke} />;
      case 'heart':
      default:
        return <MiniHeart size={size} stroke={stroke} />;
    }
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* 1. CURATED STARS: FULL 2D LEVITATION & ORBITAL DRIFT */}
      {visibleStars.map((s, idx) => {
        const levitation = createLevitationPath(idx + 1, 30, 36, s.dur);

        return (
          <motion.div
            key={s.id}
            style={{
              top: s.top,
              left: s.left,
              opacity: s.opacity,
            }}
            className="pointer-events-auto absolute cursor-pointer"
            animate={shouldReduceMotion ? {} : levitation.animate}
            transition={shouldReduceMotion ? {} : levitation.transition}
            whileHover={{ scale: 1.45, opacity: 1, rotate: 25, transition: { duration: 0.2 } }}
            whileTap={{ scale: 1.7, rotate: 45 }}
          >
            <DoodleStar size={s.size} stroke={s.stroke} />
          </motion.div>
        );
      })}

      {/* 2. SCATTERED SPARKLES: ORBITAL LEVITATION & DIAGONAL DRIFT */}
      {visibleSparkles.map((sp, idx) => {
        const levitation = createLevitationPath(idx + 50, 36, 42, 8.5);

        return (
          <motion.div
            key={sp.id}
            style={{ top: sp.top, left: sp.left }}
            className="pointer-events-auto absolute cursor-pointer opacity-75"
            animate={
              shouldReduceMotion
                ? {}
                : {
                    x: levitation.animate.x,
                    y: levitation.animate.y,
                    rotate: [0, 90, 180, 270, 360],
                    scale: [0.85, 1.25, 0.9, 1.2, 0.85],
                  }
            }
            transition={
              shouldReduceMotion
                ? {}
                : {
                    duration: levitation.transition.duration,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    repeatType: 'mirror',
                  }
            }
            whileHover={{ scale: 1.5, opacity: 1, transition: { duration: 0.2 } }}
            whileTap={{ scale: 1.8, rotate: 180 }}
          >
            <DoodleSparkle size={sp.size} stroke={sp.stroke} />
          </motion.div>
        );
      })}

      {/* 3. SCATTERED MARGIN DOODLES: ORGANIC 2D LEVITATING OBJECTS */}
      {visibleDoodles.map((d, index) => {
        const style = {
          top: d.top,
          ...(d.left ? { left: d.left } : {}),
          ...(d.right ? { right: d.right } : {}),
          opacity: d.opacity || 0.6,
        };

        const levitation = createLevitationPath(index + 80, 24, 28, 11);

        if (d.type === 'brace') {
          return (
            <motion.div
              key={`brace-${index}`}
              style={style}
              className="pointer-events-auto absolute hidden sm:block"
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      x: levitation.animate.x.map((x) => x * 0.5),
                      y: levitation.animate.y,
                      rotate: [-3, 3, -3],
                    }
              }
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}
            >
              <DoodleCurlyBrace side={d.side} height={d.height} stroke={d.stroke} />
            </motion.div>
          );
        }

        if (d.type === 'loop') {
          return (
            <motion.div
              key={`loop-${index}`}
              style={style}
              className="pointer-events-auto absolute hidden sm:block cursor-pointer"
              animate={shouldReduceMotion ? {} : levitation.animate}
              transition={shouldReduceMotion ? {} : levitation.transition}
              whileHover={{ scale: 1.35, opacity: 1 }}
            >
              <DoodleLoop width={d.width} stroke={d.stroke} />
            </motion.div>
          );
        }

        if (d.type === 'code') {
          return (
            <motion.div
              key={`code-${index}`}
              style={style}
              className="pointer-events-auto absolute hidden sm:block cursor-pointer"
              animate={shouldReduceMotion ? {} : levitation.animate}
              transition={shouldReduceMotion ? {} : levitation.transition}
              whileHover={{ scale: 1.35, opacity: 1 }}
            >
              <DoodleCodeBracket width={d.width} stroke={d.stroke} />
            </motion.div>
          );
        }

        if (d.type === 'terminal') {
          return (
            <motion.div
              key={`terminal-${index}`}
              style={style}
              className="pointer-events-auto absolute hidden sm:block cursor-pointer"
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      x: [-12, 14, -8, 16, -12],
                      y: [-8, 12, -14, 6, -8],
                      rotate: [-4, 4, -4],
                    }
              }
              transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}
              whileHover={{ scale: 1.35, opacity: 1 }}
            >
              <DoodleTerminalPrompt width={d.width} stroke={d.stroke} />
            </motion.div>
          );
        }

        if (d.type === 'bulb') {
          return (
            <motion.div
              key={`bulb-${index}`}
              style={style}
              className="pointer-events-auto absolute hidden sm:block cursor-pointer"
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      x: [-14, 18, -12, 15, -14],
                      y: [-22, 14, -18, 10, -22],
                      rotate: [-8, 8, -6, 6, -8],
                    }
              }
              transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}
              whileHover={{ scale: 1.35, opacity: 1 }}
            >
              <DoodleBulb size={d.size} stroke={d.stroke} />
            </motion.div>
          );
        }

        if (d.type === 'coffee') {
          return (
            <motion.div
              key={`coffee-${index}`}
              style={style}
              className="pointer-events-auto absolute hidden sm:block cursor-pointer"
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      x: [12, -15, 10, -8, 12],
                      y: [-16, 18, -12, 14, -16],
                      rotate: [-5, 5, -5],
                    }
              }
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}
              whileHover={{ scale: 1.35, opacity: 1 }}
            >
              <DoodleCoffee size={d.size} stroke={d.stroke} />
            </motion.div>
          );
        }

        if (d.type === 'note') {
          return (
            <motion.div
              key={`note-${index}`}
              style={{
                top: d.top,
                ...(d.left ? { left: d.left } : {}),
                ...(d.right ? { right: d.right } : {}),
              }}
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      y: [-6, 6, -6],
                      x: [-4, 4, -4],
                      rotate: [d.rotate, `${parseFloat(d.rotate) + 2}deg`, d.rotate],
                    }
              }
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute hidden md:block"
            >
              <span className="font-hand text-lg text-ink-faint/70 select-none">
                {d.text}
              </span>
            </motion.div>
          );
        }

        return null;
      })}

      {/* 4. DYNAMIC RANDOM DOODLES LEVITATING AND DRIFTING IN 2D SPACE */}
      <AnimatePresence>
        {randomDoodles.map((doodle) => (
          <motion.div
            key={doodle.id}
            style={{
              top: doodle.top,
              left: doodle.left,
            }}
            initial={{ opacity: 0, scale: 0.3, y: 15 }}
            animate={{
              opacity: [0, 0.9, 0.9, 0],
              scale: [0.3, 1.15, 1, 0.75],
              x: [0, doodle.driftX1, doodle.driftX2, doodle.driftX1 * 1.3],
              y: [15, doodle.driftY1, doodle.driftY2, doodle.driftY2 - 20],
              rotate: [0, doodle.rotation, -doodle.rotation * 0.8, doodle.rotation],
            }}
            exit={{ opacity: 0, scale: 0.2 }}
            transition={{
              duration: doodle.durationSec,
              times: [0, 0.15, 0.8, 1],
              ease: 'easeInOut',
            }}
            className="pointer-events-auto absolute cursor-pointer select-none"
            whileHover={{ scale: 1.45, opacity: 1 }}
            whileTap={{ scale: 1.8, rotate: 45 }}
          >
            {renderDynamicDoodle(doodle)}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
