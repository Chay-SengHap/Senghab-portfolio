import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Palette, Layers, Code2 } from 'lucide-react';
import { DoodleSparkle, DoodleTape, DoodleUnderline } from './Doodles';
import { profile } from '../data/projects';

export default function About() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  const principles = [
    {
      index: '01',
      title: 'Design with intention',
      description:
        'Focusing on clean interfaces, intuitive usability, and thoughtful visual details that make software feel clear and effortless.',
      icon: Palette,
      focus: 'Clarity & UI',
    },
    {
      index: '02',
      title: 'Understand the whole system',
      description:
        'Exploring how frontend components, API contracts, backend logic, and databases connect into reliable, resilient architecture.',
      icon: Layers,
      focus: 'Systems & APIs',
    },
    {
      index: '03',
      title: 'Learn by building',
      description:
        'Sharpening technical craft through deliberate experimentation, practical projects, and solving real problems from the ground up.',
      icon: Code2,
      focus: 'Hands-on craft',
    },
  ];

  const gentleReveal = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section id="about" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-5xl">
        {/* Top Section: Header */}
        <motion.div {...gentleReveal} className="relative z-10 mb-8 max-w-2xl">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
            A developer in{' '}
            <span className="relative inline-block">
              progress.
              <span className="absolute -bottom-1.5 left-0 w-full">
                <DoodleUnderline width="100%" stroke="#5967A8" delay={0.15} duration={0.7} />
              </span>
            </span>
          </h2>

          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Building useful things, one experiment at a time.
          </p>
        </motion.div>

        {/* Main Introduction: Quiet Developer Dossier */}
        <motion.div
          {...gentleReveal}
          className="relative z-10 rounded-2xl border border-pencil-dark bg-white/95 p-6 sm:p-8"
        >
          {/* Subtle Washi Tape */}
          <div className="pointer-events-none absolute -top-3 left-8 opacity-85">
            <DoodleTape width={76} rotation="-1.5deg" />
          </div>

          {/* Quiet Dossier Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-pencil pb-3.5 font-mono text-xs text-ink-muted">
            <span>maker_profile.md</span>
            <span className="inline-flex items-center gap-1.5 text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
              CADT Student · Active
            </span>
          </div>

          {/* Two-Column Dossier Content */}
          <div className="mt-6 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column (5 cols): Portrait, Identity & Sketchbook Note */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div>
                <div className="h-60 w-full overflow-hidden rounded-xl border border-pencil bg-paper-light sm:h-64 lg:h-72">
                  <img
                    src="/hab.png"
                    alt={profile.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="mt-4">
                  <h3 className="font-serif text-xl font-medium tracking-tight text-ink">
                    {profile.name}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-ink-muted">
                    Computer Science Student · CADT, Phnom Penh
                  </p>
                </div>
              </div>

              {/* Unboxed Marginalia Quote */}
              <div className="border-t border-pencil pt-4">
                <div className="flex items-start gap-2.5">
                  <DoodleSparkle
                    size={15}
                    stroke="#5967A8"
                    className="mt-1 shrink-0 opacity-80"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-hand text-lg leading-snug text-ink">
                      &ldquo;Code is like drafting: clear lines make sturdy structures.&rdquo;
                    </p>
                    <span className="mt-1 block font-mono text-[10px] uppercase tracking-wider text-ink-faint">
                      Personal sketchbook rule
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column (7 cols): Narrative & Focus Areas */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-7">
              <div>
                <h3 className="font-serif text-2xl font-medium leading-snug tracking-tight text-ink sm:text-[1.75rem]">
                  Building thoughtful interfaces with solid full-stack foundations.
                </h3>

                <div className="mt-4 space-y-3 font-sans text-[15px] leading-relaxed text-ink-muted">
                  <p>
                    I&apos;m a Computer Science student at the{' '}
                    <strong className="font-medium text-ink">
                      Cambodia Academy of Digital Technology (CADT)
                    </strong>
                    . I found my passion in software through the curiosity of seeing how abstract ideas become real, working applications that people interact with every day.
                  </p>
                  <p>
                    I enjoy working across both sides of the stack: designing intuitive, responsive frontend interfaces with React and Tailwind CSS, and engineering reliable backend logic, APIs, and databases under the hood.
                  </p>
                  <p>
                    Rather than just memorizing theory, I learn best by experimenting, building hands-on projects, and refining every detail until the software feels natural and dependable.
                  </p>
                </div>
              </div>

              {/* Focus Area Tags */}
              <div className="border-t border-pencil pt-4">
                <span className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-ink-faint">
                  Key focus areas
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-pencil bg-paper-light px-2.5 py-1 font-mono text-xs text-ink-muted">
                    Frontend &amp; UI/UX
                  </span>
                  <span className="rounded-md border border-pencil bg-paper-light px-2.5 py-1 font-mono text-xs text-ink-muted">
                    Backend APIs &amp; Logic
                  </span>
                  <span className="rounded-md border border-pencil bg-paper-light px-2.5 py-1 font-mono text-xs text-ink-muted">
                    Databases &amp; System Flow
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Quiet Footer Strip */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-pencil pt-3.5 text-xs font-mono text-ink-muted">
            <span>Mindset: Curiosity-driven · Pragmatic · Detail-oriented</span>
            <span className="font-hand text-base text-indigo-deep">
              learning continuously by building
            </span>
          </div>
        </motion.div>

        {/* Three Principles — Unified Ruled Notebook Strip */}
        <motion.div
          {...gentleReveal}
          className="relative z-10 mt-8 overflow-hidden rounded-2xl border border-pencil-dark bg-paper-light"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-pencil bg-white/75 px-6 py-3.5 sm:px-7">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
              Three Guiding Principles
            </h3>
            <span className="font-hand text-base text-indigo-deep">
              how I build &amp; learn
            </span>
          </div>

          <div className="grid grid-cols-1 divide-y divide-pencil md:grid-cols-3 md:divide-x md:divide-y-0">
            {principles.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.index} className="px-6 py-6 sm:px-7 sm:py-7">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 font-mono text-[11px]">
                      <span className="font-semibold tabular-nums text-indigo-deep">
                        {item.index}
                      </span>
                      <span className="text-pencil-dark" aria-hidden="true">
                        /
                      </span>
                      <span className="uppercase tracking-wider text-ink-muted">
                        {item.focus}
                      </span>
                    </div>
                    <Icon
                      size={16}
                      strokeWidth={1.75}
                      className="shrink-0 text-ink-muted"
                      aria-hidden="true"
                    />
                  </div>

                  <h4 className="mt-4 font-serif text-xl font-medium tracking-tight text-ink">
                    {item.title}
                  </h4>

                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
