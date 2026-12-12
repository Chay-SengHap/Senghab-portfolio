import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Cpu, Orbit } from 'lucide-react';
import FilterDropdown from './FilterDropdown';
import IconFolder from './IconFolder';
import { skillsFoldersData } from '../data/skills';
import { DoodleArrow } from './Doodles';
import InteractiveIconCloud from './InteractiveIconCloud';
import { fadeUp, viewportReveal } from '../utils/motion';

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Folders' },
  ...skillsFoldersData.map((folder) => ({
    id: folder.id,
    label: folder.title,
  })),
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [showCloud, setShowCloud] = useState(false);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const selectedFolder =
    activeCategory === 'all'
      ? null
      : skillsFoldersData.find((f) => f.id === activeCategory);

  const handleSelectCategory = (categoryId) => {
    setActiveCategory(categoryId);
    setShowCloud(false);
  };

  return (
    <section id="skills" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24">
      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Section Heading */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
          whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1, margin: '0px 0px 60px 0px' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 max-w-2xl"
        >
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-indigo-sketch">
            <Cpu size={14} aria-hidden="true" />
            <span>03 / Technical Folio</span>
          </div>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            Skills, Languages &amp; Architecture
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            The core tools and systems I employ to build stable, maintainable full-stack products. Arranged as tactile file folders from my personal workbench.
          </p>
        </motion.div>

        {/* Clean Editorial Control Bar: Label + Compact Dropdown + 3D Cloud Toggle */}
        <div className="relative z-20 mb-8 flex flex-col justify-between gap-3.5 border-b border-pencil pb-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
              workbench dossier
            </span>
            <div className="hidden items-center gap-1.5 font-hand text-base text-indigo-deep sm:flex">
              <span>· hover folders to fan out cards</span>
              <DoodleArrow width={24} height={15} stroke="#5967A8" />
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <FilterDropdown
              options={FILTER_OPTIONS}
              value={activeCategory}
              onChange={handleSelectCategory}
              ariaLabel="Filter skill folders"
              buttonLabel={showCloud ? 'Folders' : undefined}
              inactive={showCloud}
              minWidthClass="min-w-[152px]"
            />

            {/* Single Secondary View Toggle: 3D Cloud */}
            <button
              type="button"
              aria-pressed={showCloud}
              onClick={() => setShowCloud((prev) => !prev)}
              className={`inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border-[1.5px] px-3.5 font-mono text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-sketch ${
                showCloud
                  ? 'border-ink bg-indigo-tint text-indigo-deep shadow-[1.5px_1.5px_0px_#20201F]'
                  : 'border-pencil-dark bg-white text-ink-muted hover:border-ink hover:text-ink'
              }`}
            >
              <Orbit size={14} aria-hidden="true" />
              <span>3D Cloud</span>
            </button>
          </div>
        </div>

        {/* Stage Container */}
        <div className="flex w-full flex-col gap-6">
          {showCloud ? (
            <div className="flex min-h-[340px] flex-1 items-center justify-center">
              <InteractiveIconCloud size={300} staticLayout={shouldReduceMotion} />
            </div>
          ) : (
            <AnimatePresence mode="wait">
              {activeCategory === 'all' ? (
                /* All 4 Folders Grid */
                <motion.div
                  key="all-grid"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.25, 1, 0.5, 1] }}
                  className="grid grid-cols-1 gap-8 md:grid-cols-2"
                >
                  {skillsFoldersData.map((folder) => (
                    <IconFolder
                      key={folder.id}
                      id={folder.id}
                      title={folder.title}
                      categoryCode={folder.categoryCode}
                      tags={folder.tags}
                      items={folder.items}
                    />
                  ))}
                </motion.div>
              ) : selectedFolder ? (
                /* Single Folder View */
                <motion.div
                  key={`single-${selectedFolder.id}`}
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.98, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.25, 1, 0.5, 1] }}
                  className="flex w-full justify-center pt-2"
                >
                  <IconFolder
                    id={selectedFolder.id}
                    title={selectedFolder.title}
                    categoryCode={selectedFolder.categoryCode}
                    tags={selectedFolder.tags}
                    items={selectedFolder.items}
                  />
                </motion.div>
              ) : null}
            </AnimatePresence>
          )}
        </div>

        {/* Bottom Minimalist Note */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportReveal}
          className="mt-8 rounded-xl border border-pencil bg-paper-light p-4 text-center font-mono text-xs text-ink-muted"
        >
          <span>
            * Focused on clean separation of concerns, resilient design systems, and pragmatic full-stack architecture.
          </span>
        </motion.div>
      </div>
    </section>
  );
}
