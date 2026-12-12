import { useEffect, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Github } from 'lucide-react';
import { useLenis } from 'lenis/react';
import { profile } from '../data/projects';
import MakerCard from './MakerCard';

const DISCIPLINES = [
  {
    id: 'fullstack',
    label: 'Full-Stack',
    note: 'React, Node.js & PostgreSQL systems built for speed and clarity.',
  },
  {
    id: 'mobile',
    label: 'Mobile',
    note: 'Cross-platform Flutter apps with smooth, tactile interactions.',
  },
  {
    id: 'ai',
    label: 'AI & OCR',
    note: 'Khmer OCR research and practical AI-assisted web tools.',
  },
];

function formatPhnomPenhTime() {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Phnom_Penh',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '';
  }
}

export default function Hero() {
  const lenis = useLenis();
  const shouldReduceMotion = useReducedMotion();

  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [strokeReplay, setStrokeReplay] = useState(0);
  const [localTime, setLocalTime] = useState(formatPhnomPenhTime);

  // Update Phnom Penh clock once per minute
  useEffect(() => {
    const id = setInterval(() => setLocalTime(formatPhnomPenhTime()), 30000);
    return () => clearInterval(id);
  }, []);

  // Gentle auto-cycle through disciplines unless hovered or reduced-motion
  useEffect(() => {
    if (isPaused || shouldReduceMotion) return;
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % DISCIPLINES.length);
    }, 4200);
    return () => clearInterval(id);
  }, [isPaused, shouldReduceMotion]);

  const handleAnchorScroll = (href, e) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (!el) return;
    const targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 16);
    if (lenis) {
      lenis.scrollTo(targetY, { duration: 0.95, force: true });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const activeDiscipline = DISCIPLINES[activeIdx];

  const fadeItem = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="home"
      className="relative flex min-h-[min(48rem,100svh)] items-center px-5 pb-16 pt-28 sm:px-8 sm:pt-32"
    >
      <div className="mx-auto grid w-full max-w-5xl items-center gap-12 lg:grid-cols-[1.18fr_0.82fr] lg:gap-14">
        {/* Left Column — Minimal, Interactive Editorial Intro */}
        <div className="flex flex-col items-start">
          {/* 1. Whisper-quiet Notebook Index Line */}
          <motion.div
            {...fadeItem(0.04)}
            className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
            </span>
            <span className="text-ink font-medium">{profile.name}</span>
            <span className="text-pencil-dark">/</span>
            <span>CADT · Phnom Penh{localTime ? ` (${localTime})` : ''}</span>
          </motion.div>

          {/* 2. Minimal 2-Line Serif Headline with Self-Drawing Ink Underline */}
          <motion.h1
            {...fadeItem(0.12)}
            onMouseEnter={() => {
              if (!shouldReduceMotion) setStrokeReplay((n) => n + 1);
            }}
            className="mt-5 cursor-default font-serif text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.25rem]"
          >
            Thoughtful interfaces,
            <br />
            built{' '}
            <span className="relative inline-block italic text-indigo-sketch">
              end-to-end
              <svg
                key={strokeReplay}
                aria-hidden="true"
                viewBox="0 0 210 12"
                fill="none"
                className="pointer-events-none absolute -bottom-1 left-0 h-2.5 w-full overflow-visible"
              >
                <motion.path
                  d="M3 8.5C52 3.2 142 2.4 207 7.2"
                  stroke="#5967A8"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0, opacity: 0.4 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.7, delay: strokeReplay ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
            </span>
            .
          </motion.h1>

          {/* 3. Interactive Discipline Switcher + Single-Line Morphing Note */}
          <motion.div
            {...fadeItem(0.2)}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="mt-6 w-full max-w-md"
          >
            <LayoutGroup id="hero-disciplines">
              <div
                role="tablist"
                aria-label="Focus areas"
                className="inline-flex items-center gap-5 border-b border-pencil pb-2"
              >
                {DISCIPLINES.map((item, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIdx(idx)}
                      onMouseEnter={() => setActiveIdx(idx)}
                      className={`relative pb-1 font-mono text-[11px] uppercase tracking-wider transition-colors duration-150 focus-visible:outline-none ${
                        isActive ? 'font-semibold text-ink' : 'text-ink-faint hover:text-ink-muted'
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="hero-discipline-line"
                          transition={
                            shouldReduceMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 420, damping: 32 }
                          }
                          className="absolute -bottom-[9px] left-0 right-0 h-[2px] rounded-full bg-indigo-sketch"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>

            <div className="mt-3 min-h-[2.75rem]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeDiscipline.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="text-[15px] leading-relaxed text-ink-muted sm:text-base"
                >
                  {activeDiscipline.note}
                </motion.p>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* 4. Action Row — Primary CTA + GitHub Pill */}
          <motion.div
            {...fadeItem(0.28)}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <motion.a
              href="#projects"
              onClick={(e) => handleAnchorScroll('#projects', e)}
              whileHover={shouldReduceMotion ? {} : { y: -2 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              className="group inline-flex h-11 items-center gap-2 rounded-full border-[1.5px] border-ink bg-ink px-5 text-xs font-medium text-white shadow-[2px_2px_0px_#5967A8] transition-shadow hover:shadow-[3px_3px_0px_#5967A8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-sketch focus-visible:ring-offset-2 sm:text-sm"
            >
              <span>Explore Work</span>
              <ArrowDownRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </motion.a>

            <motion.a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              whileHover={shouldReduceMotion ? {} : { y: -2 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              className="group inline-flex h-11 items-center gap-2 rounded-full border-[1.5px] border-ink bg-white px-5 text-xs font-medium text-ink shadow-[2px_2px_0px_#20201F] transition-colors hover:border-indigo-sketch hover:bg-indigo-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-sketch focus-visible:ring-offset-2 sm:text-sm"
            >
              <Github size={15} aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight
                size={14}
                className="text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
              />
            </motion.a>
          </motion.div>
        </div>

        {/* Right Column — Untouched */}
        <MakerCard />
      </div>
    </section>
  );
}
