import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Palette, Layers, Code2, BookOpen, Sparkles, Camera } from 'lucide-react';
import { DoodleArrow, DoodleSparkle, DoodleStar, DoodleTape, DoodleUnderline } from './Doodles';
import { profile } from '../data/projects';

export default function About() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const fileInputRef = useRef(null);

  // Default to developer doodle; user can pick their own photo or place it in /public/profile-photo.jpg
  const [photoSrc, setPhotoSrc] = useState('/profile-photo.jpg');

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPhotoSrc(url);
    }
  };

  const principles = [
    {
      index: '01',
      title: 'Design with intention',
      description:
        'Focusing on clean interfaces, intuitive usability, and thoughtful visual details that make software feel clear and effortless.',
      icon: Palette,
      tag: 'clarity & UI',
      accentColor: '#5967A8',
      shapeClass: 'rounded-full',
    },
    {
      index: '02',
      title: 'Understand the whole system',
      description:
        'Exploring how frontend components, API contracts, backend logic, and databases connect into reliable, resilient architecture.',
      icon: Layers,
      tag: 'systems & APIs',
      accentColor: '#3D7856',
      shapeClass: 'rounded-xl',
    },
    {
      index: '03',
      title: 'Learn by building',
      description:
        'Sharpening technical craft through deliberate experimentation, practical projects, and solving real problems from the ground up.',
      icon: Code2,
      tag: 'hands-on craft',
      accentColor: '#B85D19',
      shapeClass: 'rounded-lg rotate-2',
    },
  ];

  return (
    <section id="about" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-5xl">
        {/* Top Section: Header */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 24, scale: 0.98 }}
          whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          className="relative mb-6"
        >
          {/* Header Eyebrow Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-ink bg-white px-3.5 py-1 text-xs font-mono font-medium text-ink shadow-[2px_2px_0px_#20201F]">
              <BookOpen size={13} className="text-indigo-sketch" />
              <span>01 / ABOUT THE MAKER</span>
            </div>

            <div className="flex items-center gap-1.5 font-hand text-base text-indigo-sketch">
              <Sparkles size={16} className="text-indigo-sketch" />
              <span>notes from SengHab&apos;s desk</span>
            </div>
          </div>

          {/* Headline with Signature Hand-Drawn Underline */}
          <h2 className="mt-3.5 font-serif text-3xl font-medium tracking-tight text-ink sm:text-5xl lg:text-6xl">
            A developer in{' '}
            <span className="relative inline-block">
              progress.
              <span className="absolute -bottom-2 left-0 w-full">
                <DoodleUnderline width="100%" stroke="#5967A8" delay={0.2} duration={0.8} />
              </span>
            </span>
          </h2>

          <p className="mt-3 text-base text-ink-muted sm:text-lg">
            Building useful things, one experiment at a time.
          </p>
        </motion.div>

        {/* Tactile Sketchbook Divider */}
        <div className="relative my-6 border-b border-pencil pb-3">
          <div className="flex items-center justify-between text-xs font-mono text-ink-muted">
            <span className="uppercase tracking-wider">dossier: about_me.md</span>
            <div className="flex items-center gap-2 font-hand text-base text-indigo-sketch">
              <span>curiosity &amp; craft</span>
              <DoodleStar size={16} stroke="#5967A8" />
            </div>
          </div>
        </div>

        {/* Main Introduction: Compact Developer Dossier Workspace */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
          whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          className="relative rounded-2xl border-[1.5px] border-ink bg-white p-6 shadow-sketch sm:p-7"
        >
          {/* Pinned Washi Tape on top */}
          <div className="absolute -top-3 left-8">
            <DoodleTape width={80} rotation="-1.5deg" />
          </div>

          {/* Dossier Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-pencil pb-3.5">
            <div className="flex items-center gap-2 font-mono text-xs text-ink">
              <span className="font-semibold uppercase tracking-wider text-indigo-sketch">
                dossier // 01
              </span>
              <span className="text-pencil-dark">•</span>
              <span className="text-ink-muted">maker_profile.md</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                CADT Student • Active
              </span>
            </div>
          </div>

          {/* Two-Column Dossier Content: Equal-height flex stretch for perfect bottom baseline alignment */}
          <div className="mt-6 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left Column (5 cols): Photo UP TOP (much longer), Name moved DOWN, Sketch Rule aligned with right tags */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-3.5">
              {/* Profile Card: Photo is UP TOP, Name is DOWN */}
              <div className="rounded-xl border border-pencil bg-paper-light p-3.5 shadow-sm">
                {/* 1. Photo Box UP TOP (Much longer/taller portrait view) */}
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="group relative cursor-pointer overflow-hidden rounded-lg border border-ink bg-paper-dark h-52 sm:h-56 lg:h-64 w-full"
                >
                

                  <img
                    src={photoSrc}
                    alt={profile.name}
                    onError={() => {
                      if (photoSrc !== '/hab.png') {
                        setPhotoSrc('/hab.png');
                      }
                    }}
                    className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${
                      photoSrc.includes('doodle') ? 'object-contain p-2 sm:p-3' : 'object-cover object-top'
                    }`}
                  />
                </div>

                {/* 2. Name is MOVED DOWN below the photo */}
                <div className="mt-3 flex items-center justify-between">
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-ink">
                      {profile.name}
                    </h3>
                    <p className="font-mono text-xs text-indigo-sketch font-medium">
                      Computer Science Student
                    </p>
                  </div>
                  <div className="grid h-8 w-8 place-items-center rounded-lg border border-ink bg-white font-mono text-xs font-bold text-ink shadow-[1px_1px_0px_#20201F]">
                    CS
                  </div>
                </div>

                {/* Quick Facts List */}
                <div className="mt-2.5 flex items-center justify-between border-t border-pencil/80 pt-2 font-mono text-[11px] text-ink-muted">
                  <span>CADT</span>
                  <span>•</span>
                  <span>Phnom Penh, KH</span>
                  <span>•</span>
                  <span>Frontend &amp; Systems</span>
                </div>
              </div>

              {/* 3. Sketch Rule shifted down: Bottom border aligned with the Frontend & UI/UX tags */}
              <div className="rounded-xl border border-dashed border-ink bg-[#FAF9F6] p-3.5">
                <div className="flex items-start gap-2.5">
                  <DoodleSparkle size={16} stroke="#5967A8" className="mt-0.5 shrink-0" />
                  <div>
                    <p className="font-hand text-base sm:text-lg leading-snug text-ink">
                      &ldquo;Code is like drafting: clear lines make sturdy structures.&rdquo;
                    </p>
                    <span className="mt-0.5 block font-mono text-[10px] uppercase text-ink-faint">
                      — personal sketchbook rule
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column (7 cols): The Authentic Narrative & Focus Tags */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-3.5">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-indigo-sketch font-semibold">
                  About Me
                </span>
                <h4 className="mt-1 font-serif text-2xl font-medium leading-snug text-ink sm:text-3xl">
                  Building thoughtful interfaces with solid full-stack foundations.
                </h4>
              </div>

              <div className="space-y-2.5 font-sans text-sm sm:text-base leading-relaxed text-ink-muted">
                <p>
                  I&apos;m a Computer Science student at the{' '}
                  <strong className="font-semibold text-ink">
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

              {/* Focus Area Pill Tags: Aligned with bottom of Sketch Rule */}
              <div className="pt-1">
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-ink mb-1.5">
                  Key Focus Areas:
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-ink bg-white px-2.5 py-0.5 font-mono text-xs font-medium text-ink shadow-[1px_1px_0px_#20201F]">
                    Frontend &amp; UI/UX
                  </span>
                  <span className="rounded-full border border-ink bg-white px-2.5 py-0.5 font-mono text-xs font-medium text-ink shadow-[1px_1px_0px_#20201F]">
                    Backend APIs &amp; Logic
                  </span>
                  <span className="rounded-full border border-ink bg-white px-2.5 py-0.5 font-mono text-xs font-medium text-ink shadow-[1px_1px_0px_#20201F]">
                    Databases &amp; System Flow
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Dossier Footer Strip */}
          <div className="mt-6 flex flex-wrap items-center justify-between border-t border-pencil pt-3 text-xs font-mono text-ink-muted">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-ink">Mindset:</span>
              <span>Curiosity-driven • Pragmatic • Detail-oriented</span>
            </div>
            <div className="flex items-center gap-1.5 font-hand text-base text-indigo-sketch">
              <span>learning continuously by building</span>
              <DoodleArrow width={24} height={14} stroke="#5967A8" />
            </div>
          </div>
        </motion.div>

        {/* Section Divider */}
        <div className="my-10 border-b border-pencil" />

        {/* Three Principles in ONE Horizontal Row with Tactile Cards (PRESERVED AS LOVED) */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
          whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ type: 'spring', stiffness: 220, damping: 22, delay: 0.12 }}
        >
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink">
              <span className="h-2 w-2 rounded-full bg-indigo-sketch" />
              <span>Three Guiding Principles</span>
            </div>
            <span className="font-hand text-sm text-indigo-sketch">
              how I build &amp; learn
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {principles.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.index}
                  whileHover={
                    shouldReduceMotion
                      ? {}
                      : {
                          y: -3,
                          boxShadow: '4px 4px 0px #20201F',
                          transition: { type: 'spring', stiffness: 350, damping: 20 },
                        }
                  }
                  className="group relative flex flex-col justify-between rounded-2xl border-[1.5px] border-ink bg-white p-6 shadow-sketch transition-all duration-200"
                >
                  <div>
                    {/* Header with Shape Icon Badge & Index */}
                    <div className="flex items-center justify-between border-b border-pencil pb-3.5">
                      <div
                        className={`grid h-10 w-10 place-items-center border border-ink bg-paper-light shadow-[1.5px_1.5px_0px_#20201F] transition-transform group-hover:scale-105 ${item.shapeClass}`}
                      >
                        <Icon size={18} style={{ color: item.accentColor }} />
                      </div>

                      <div className="flex items-center gap-1.5 font-mono text-xs font-semibold">
                        <span className="text-indigo-sketch">{item.index}</span>
                        <span className="text-pencil-dark">—</span>
                        <span className="rounded-full border border-ink bg-paper-dark px-2 py-0.5 font-hand text-xs font-medium text-ink">
                          {item.tag}
                        </span>
                      </div>
                    </div>

                    {/* Heading */}
                    <h3 className="mt-4 font-serif text-lg font-semibold tracking-tight text-ink sm:text-xl">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-2.5 font-sans text-xs sm:text-sm leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
