import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useInView } from 'framer-motion';
import {
  GraduationCap,
  School,
  Lightbulb,
  Compass,
  Sparkles,
  Milestone,
  BookOpen,
} from 'lucide-react';
import { studyJourneyMilestones, journeyStats } from '../data/journey';
import { fadeUp } from '../utils/motion';
import { DoodleStar, DoodleTape } from './Doodles';

const safeViewport = { once: true, amount: 0.1, margin: '0px 0px 60px 0px' };

const iconMap = {
  university: GraduationCap,
  school: School,
  certifications: Lightbulb,
  goals: Compass,
};

// Animated Number Counter for Bottom Stats
function AnimatedStatNumber({ value, duration = 1.3 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [displayValue, setDisplayValue] = useState(value === '∞' ? '∞' : '0+');

  useEffect(() => {
    if (!isInView || value === '∞') return;
    const num = parseInt(value, 10);
    if (isNaN(num)) {
      setDisplayValue(value);
      return;
    }
    let startTime;
    let animationFrame;
    const update = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      // Ease out quartic
      const ease = 1 - Math.pow(1 - progress, 4);
      const current = Math.floor(ease * num);
      setDisplayValue(`${current}+`);
      if (progress < 1) {
        animationFrame = requestAnimationFrame(update);
      } else {
        setDisplayValue(value);
      }
    };
    animationFrame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, value, duration]);

  if (value === '∞') {
    return (
      <motion.span
        ref={ref}
        animate={isInView ? { scale: [1, 1.18, 1], rotate: [0, -8, 8, -4, 4, 0] } : {}}
        transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 2.5 }}
        className="inline-block origin-center"
      >
        ∞
      </motion.span>
    );
  }

  return <span ref={ref}>{displayValue}</span>;
}

// Milestone Card with Staggered Bullets and Smooth Elevation
function MilestoneCard({ milestone, isHovered, onHover, onLeave }) {
  const IconComponent = iconMap[milestone.type] || BookOpen;
  const isFuture = milestone.type === 'goals';

  return (
    <motion.article
      onPointerEnter={onHover}
      onPointerLeave={onLeave}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      className={`group relative overflow-hidden rounded-2xl border-[1.5px] p-6 shadow-sketch transition-all duration-200 hover:shadow-sketch-lg sm:p-7 ${
        isFuture
          ? 'border-dashed border-ink bg-[#FAF9F6]'
          : 'border-ink bg-white'
      }`}
    >
      {/* Top Header metadata */}
      <div className="flex items-center justify-between border-b border-pencil pb-3">
        <div className="flex items-center gap-2">
          <span
            className={`rounded-full border border-ink px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wider ${
              milestone.type === 'university'
                ? 'bg-indigo-50 text-indigo-700'
                : milestone.type === 'school'
                ? 'bg-emerald-50 text-emerald-700'
                : milestone.type === 'certifications'
                ? 'bg-purple-50 text-purple-700'
                : 'bg-teal-50 text-teal-700'
            }`}
          >
            {milestone.badgeText}
          </span>
          <span className="font-mono text-xs text-ink-muted">
            {milestone.period}
          </span>
        </div>

        {/* Milestone Icon with spring wiggle on card hover */}
        <motion.div
          animate={isHovered ? { rotate: [0, -12, 12, 0], scale: 1.1 } : { rotate: 0, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="grid h-8 w-8 place-items-center rounded-lg border border-ink bg-paper-light text-ink shadow-[1px_1px_0px_#20201F] transition-colors group-hover:bg-white"
        >
          <IconComponent size={16} style={{ color: milestone.accentColor }} />
        </motion.div>
      </div>

      {/* Degree & Institution */}
      <div className="mt-4">
        <h3 className="font-serif text-xl font-semibold tracking-tight text-ink sm:text-2xl">
          {milestone.degree}
        </h3>
        <p className="mt-1 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-sketch">
          {milestone.institution}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          {milestone.description}
        </p>
      </div>

      {/* Bullets List with Staggered Entrance */}
      {milestone.bullets && milestone.bullets.length > 0 && (
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
          }}
          className="mt-5 space-y-2 border-t border-pencil pt-4"
        >
          {milestone.bullets.map((bullet, bIdx) => (
            <motion.div
              key={bIdx}
              variants={{
                hidden: { opacity: 0, x: -10 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
              }}
              className="flex items-start gap-2.5 text-xs text-ink"
            >
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full transition-transform group-hover:scale-125"
                style={{ backgroundColor: milestone.accentColor }}
              />
              <span className="leading-relaxed">{bullet}</span>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Ambient Tape Accent for Future Goals */}
      {isFuture && (
        <div className="pointer-events-none absolute -right-6 -top-3">
          <DoodleTape width={80} rotation="12deg" />
        </div>
      )}
    </motion.article>
  );
}

export default function StudyJourney() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [hoveredMilestoneId, setHoveredMilestoneId] = useState(null);
  const timelineRef = useRef(null);

  // Dynamic ink line drawing on scroll
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 70%'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 20,
    restDelta: 0.001,
  });

  const filteredMilestones =
    activeFilter === 'all'
      ? studyJourneyMilestones
      : studyJourneyMilestones.filter((m) => {
          if (activeFilter === 'formal') return m.type === 'university' || m.type === 'school';
          if (activeFilter === 'self') return m.type === 'certifications';
          if (activeFilter === 'future') return m.type === 'goals';
          return true;
        });

  return (
    <section id="journey" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-5xl">
        {/* Section Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={safeViewport}
          className="mb-12 max-w-2xl"
        >
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-indigo-sketch">
            <Milestone size={14} />
            <span>04 / Study Journey</span>
          </div>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            Study Journey &amp; Milestones
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Formal computer science education at CADT, academic foundations, self-directed certifications, and future engineering ambitions.
          </p>

          {/* Marginal Handwritten Note */}
          <div className="mt-3 flex items-center gap-2 font-hand text-lg text-ink-faint">
            <Sparkles size={15} className="text-indigo-sketch" />
            <span>from classroom lectures to self-taught code experiments</span>
          </div>
        </motion.div>

        {/* Filter Pills with Spring Animation */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={safeViewport}
          className="mb-14 flex flex-wrap items-center gap-2"
        >
          <span className="mr-1 font-mono text-xs text-ink-muted">Filter Milestones:</span>
          {[
            { id: 'all', label: 'All Milestones' },
            { id: 'formal', label: 'Formal Education (CADT & High School)' },
            { id: 'self', label: 'Self-Learning & Courses' },
            { id: 'future', label: 'Future Goals' },
          ].map((pill) => (
            <button
              key={pill.id}
              onClick={() => setActiveFilter(pill.id)}
              className={`rounded-full border px-3.5 py-1 font-mono text-xs font-medium transition-all ${
                activeFilter === pill.id
                  ? 'border-ink bg-ink text-white shadow-[1.5px_1.5px_0px_#20201F]'
                  : 'border-pencil bg-white text-ink hover:border-ink hover:bg-paper-light'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </motion.div>

        {/* Timeline Container with Dynamic Scroll Spine */}
        <div ref={timelineRef} className="relative">
          {/* Central static dashed ruler for desktop */}
          <div className="pointer-events-none absolute bottom-8 top-8 hidden w-0.5 -translate-x-1/2 border-l-2 border-dashed border-ink/25 md:left-1/2 md:block" />

          {/* Central dynamic drawing ink line for desktop */}
          <motion.div
            style={{ scaleY, transformOrigin: 'top' }}
            className="pointer-events-none absolute bottom-8 top-8 hidden w-[2.5px] -translate-x-1/2 rounded-full bg-gradient-to-b from-indigo-sketch via-emerald-600 to-purple-600 md:left-1/2 md:block"
          />

          {/* Left static dashed ruler for mobile */}
          <div className="pointer-events-none absolute bottom-8 left-5 top-8 w-0.5 border-l-2 border-dashed border-ink/25 md:hidden" />

          {/* Left dynamic drawing ink line for mobile */}
          <motion.div
            style={{ scaleY, transformOrigin: 'top' }}
            className="pointer-events-none absolute bottom-8 left-5 top-8 w-[2.5px] -translate-x-1/2 rounded-full bg-gradient-to-b from-indigo-sketch via-emerald-600 to-purple-600 md:hidden"
          />

          {/* Milestones Sequence */}
          <div className="space-y-12 md:space-y-16">
            <AnimatePresence mode="popLayout">
              {filteredMilestones.map((milestone, idx) => {
                const isEven = idx % 2 === 0;
                const isHovered = hoveredMilestoneId === milestone.id;

                return (
                  <motion.div
                    key={milestone.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="relative"
                  >
                    {/* Desktop 2-column alternating row with Directional Slide-In */}
                    <div className="hidden md:grid md:grid-cols-2 md:gap-16 md:items-center">
                      {/* Left Slot (Even items) */}
                      <motion.div
                        initial={{ opacity: 0, x: -45 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                        className={isEven ? 'block' : 'invisible'}
                      >
                        {isEven && (
                          <MilestoneCard
                            milestone={milestone}
                            isHovered={isHovered}
                            onHover={() => setHoveredMilestoneId(milestone.id)}
                            onLeave={() => setHoveredMilestoneId(null)}
                          />
                        )}
                      </motion.div>

                      {/* Right Slot (Odd items) */}
                      <motion.div
                        initial={{ opacity: 0, x: 45 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                        className={!isEven ? 'block' : 'invisible'}
                      >
                        {!isEven && (
                          <MilestoneCard
                            milestone={milestone}
                            isHovered={isHovered}
                            onHover={() => setHoveredMilestoneId(milestone.id)}
                            onLeave={() => setHoveredMilestoneId(null)}
                          />
                        )}
                      </motion.div>

                      {/* Central Spine Node Stamp Animation */}
                      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center">
                        <motion.div
                          initial={{ scale: 0, rotate: -45, opacity: 0 }}
                          whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ type: 'spring', stiffness: 280, damping: 18, delay: 0.1 }}
                          animate={isHovered ? { scale: 1.25 } : { scale: 1 }}
                          className="relative grid h-10 w-10 place-items-center rounded-full border-[1.5px] border-ink bg-white shadow-[2px_2px_0px_#20201F] transition-shadow hover:shadow-[3px_3px_0px_#20201F]"
                        >
                          {/* Colored Core Dot */}
                          <div
                            className="h-3.5 w-3.5 rounded-full transition-transform"
                            style={{ backgroundColor: milestone.accentColor }}
                          />

                          {/* Subtle ambient ripple when active or hovered */}
                          {isHovered && (
                            <motion.span
                              initial={{ scale: 0.8, opacity: 0.8 }}
                              animate={{ scale: 1.8, opacity: 0 }}
                              transition={{ duration: 1.2, repeat: Infinity }}
                              className="absolute inset-0 rounded-full border border-current pointer-events-none"
                              style={{ color: milestone.accentColor }}
                            />
                          )}
                        </motion.div>
                      </div>
                    </div>

                    {/* Mobile single column row */}
                    <div className="relative flex items-start pl-12 md:hidden">
                      {/* Node pinned on mobile spine */}
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                        className="absolute left-5 top-7 -translate-x-1/2 z-10 grid h-8 w-8 place-items-center rounded-full border-[1.5px] border-ink bg-white shadow-[1.5px_1.5px_0px_#20201F]"
                      >
                        <div
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: milestone.accentColor }}
                        />
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, x: 25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                        className="w-full"
                      >
                        <MilestoneCard
                          milestone={milestone}
                          isHovered={isHovered}
                          onHover={() => setHoveredMilestoneId(milestone.id)}
                          onLeave={() => setHoveredMilestoneId(null)}
                        />
                      </motion.div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Continuous Learning Metrics Row with Animated Numbers */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={safeViewport}
          className="mt-20"
        >
          {/* Subheading */}
          <div className="mb-6 flex items-center justify-between border-b border-pencil pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-indigo-sketch" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
                Continuous Learning Metrics
              </span>
            </div>
            <span className="font-hand text-base text-ink-faint">
              accumulated experience &amp; drive
            </span>
          </div>

          {/* 4 Stat Cards Grid with Staggered Entrance & Counting Numbers */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {journeyStats.map((stat, sIdx) => (
              <motion.div
                key={sIdx}
                initial={{ opacity: 0, y: 22, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  type: 'spring',
                  stiffness: 240,
                  damping: 20,
                  delay: sIdx * 0.08,
                }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border-[1.5px] border-ink bg-white p-5 text-center shadow-sketch transition-all duration-200 hover:shadow-sketch-lg sm:p-6"
              >
                {/* Top Tag & Indicator */}
                <div className="flex items-center justify-between">
                  <span className="font-hand text-sm text-ink-muted">
                    {stat.doodleTag}
                  </span>
                  <span
                    className="h-2 w-2 rounded-full transition-transform group-hover:scale-125"
                    style={{ backgroundColor: stat.accentColor }}
                  />
                </div>

                {/* Big Animated Metric Value */}
                <div className="my-3">
                  <div
                    className="font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl"
                    style={{ color: stat.accentColor }}
                  >
                    <AnimatedStatNumber value={stat.value} duration={1.2 + sIdx * 0.15} />
                  </div>
                  <div className="mt-1 font-mono text-xs font-semibold uppercase tracking-wider text-ink">
                    {stat.label}
                  </div>
                </div>

                {/* Micro description */}
                <p className="text-[11px] leading-snug text-ink-muted">
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
