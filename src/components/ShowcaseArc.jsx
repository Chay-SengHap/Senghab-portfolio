import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Sparkles, Play, ArrowDown } from 'lucide-react';
import ImageArc from './ImageArc';
import { showcaseArcItems } from '../data/projects';
import { DoodleArrow, DoodleStar, DoodleTape } from './Doodles';

export default function ShowcaseArc() {
  const [activeItem, setActiveItem] = useState(showcaseArcItems[0]);
  const [mode, setMode] = useState('auto');

  const handleSelect = (item) => {
    setActiveItem(item);
    if (item.targetSection) {
      const el = document.querySelector(item.targetSection);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="relative mb-12 overflow-hidden rounded-3xl border-[1.5px] border-ink bg-white p-5 shadow-sketch-lg sm:p-8">
      {/* Top Tape decoration */}
      <div className="absolute -top-3 left-12">
        <DoodleTape width={100} rotation="1.5deg" />
      </div>

      {/* Header with Title and Mode Controls */}
      <div className="flex flex-col justify-between gap-4 border-b border-pencil pb-6 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-indigo-sketch">
            <Sparkles size={14} />
            <span>Interactive Visual Archive</span>
          </div>
          <h3 className="mt-1 font-serif text-2xl font-medium tracking-tight text-ink sm:text-3xl">
            The Works &amp; Wireframes Rolodex
          </h3>
          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-ink-muted">
            A continuous rotating reel of live systems, UX wireframes, and engineering blueprints. Hover over any card to freeze and inspect.
          </p>
        </div>

        {/* Mode Toggle Controls */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="font-mono text-[11px] text-ink-muted">Mode:</span>
          <div className="inline-flex rounded-xl border border-ink bg-paper p-1 shadow-[1.5px_1.5px_0px_#20201F]">
            <button
              type="button"
              onClick={() => setMode('auto')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-xs font-medium transition ${
                mode === 'auto'
                  ? 'border border-ink bg-white text-ink shadow-[1px_1px_0px_#20201F]'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <Play size={11} className={mode === 'auto' ? 'text-indigo-sketch fill-indigo-sketch' : ''} />
              <span>Auto Spin</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('scroll')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-xs font-medium transition ${
                mode === 'scroll'
                  ? 'border border-ink bg-white text-ink shadow-[1px_1px_0px_#20201F]'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <Compass size={11} className={mode === 'scroll' ? 'text-indigo-sketch' : ''} />
              <span>Scroll Turn</span>
            </button>
          </div>
        </div>
      </div>

      {/* The Animated Image Arc Wheel */}
      <div className="relative mt-2">
        <ImageArc
          images={showcaseArcItems}
          mode={mode}
          duration={50}
          direction="clockwise"
          scrollRotation={140}
          radius={0.46}
          itemSize={0.25}
          gap={26}
          fade={true}
          activeId={activeItem?.id}
          onSelectImage={(item) => handleSelect(item)}
          className="py-2"
        />

        {/* Ambient Doodle Note */}
        <div className="pointer-events-none absolute right-4 top-2 hidden items-center gap-2 font-hand text-base text-ink-faint sm:flex">
          <span>hover to pause &amp; click to jump</span>
          <DoodleArrow width={28} height={18} stroke="#8C8B85" />
        </div>
      </div>

      {/* Bottom Active Card Inspection Callout */}
      {activeItem && (
        <motion.div
          key={activeItem.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-4 flex flex-col items-start justify-between gap-4 rounded-2xl border border-pencil bg-paper-light p-4 sm:flex-row sm:items-center sm:px-6 sm:py-3.5"
        >
          <div className="flex items-center gap-3.5">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-ink bg-white shadow-[1.5px_1.5px_0px_#20201F]">
              <DoodleStar size={18} stroke="#5967A8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-indigo-sketch">
                  {activeItem.badge} • {activeItem.category}
                </span>
              </div>
              <h4 className="font-serif text-base font-semibold text-ink">
                {activeItem.title}
              </h4>
              <p className="line-clamp-1 text-xs text-ink-muted">
                {activeItem.description}
              </p>
            </div>
          </div>

          {activeItem.targetSection && (
            <a
              href={activeItem.targetSection}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-ink bg-white px-3.5 py-1.5 font-mono text-xs font-medium text-ink shadow-[1.5px_1.5px_0px_#20201F] transition hover:bg-paper-light hover:shadow-sketch"
            >
              <span>Jump to Case Study</span>
              <ArrowDown size={12} className="text-indigo-sketch" />
            </a>
          )}
        </motion.div>
      )}
    </div>
  );
}
