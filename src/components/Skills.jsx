import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu } from 'lucide-react';
import IconFolder from './IconFolder';
import { skillsFoldersData } from '../data/skills';
import { DoodleArrow } from './Doodles';
import InteractiveIconCloud from './InteractiveIconCloud';
import { fadeUp, viewportReveal } from '../utils/motion';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [showCloud, setShowCloud] = useState(false);

  const selectedFolder =
    activeCategory === 'all'
      ? null
      : skillsFoldersData.find((f) => f.id === activeCategory);

  return (
    <section id="skills" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-5xl">
        {/* Section Heading with Spring Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.1, margin: '0px 0px 60px 0px' }}
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          className="mb-10 max-w-2xl"
        >
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-indigo-sketch">
            <Cpu size={14} />
            <span>03 / Technical Folio</span>
          </div>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            Skills, Languages &amp; Architecture
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            The core tools and systems I employ to build stable, maintainable full-stack products. Arranged as tactile file folders from my personal workbench.
          </p>
        </motion.div>

        {/* Minimal Editorial Filter Bar */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-pencil pb-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
              workbench dossier:
            </span>
            <div className="flex items-center gap-1.5 font-hand text-base text-indigo-sketch">
              <span>hover folders to fan out cards</span>
              <DoodleArrow width={26} height={16} stroke="#5967A8" />
            </div>
          </div>

          {/* Minimal Category Filter Tabs */}
          <div className="inline-flex rounded-xl border border-ink bg-white p-1 shadow-[1.5px_1.5px_0px_#20201F]">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`rounded-lg px-3 py-1 font-mono text-xs font-medium transition-all duration-200 ${
                activeCategory === 'all'
                  ? 'border border-ink bg-paper-dark text-ink shadow-[1px_1px_0px_#20201F]'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              All Folders
            </button>
            {skillsFoldersData.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveCategory(f.id)}
                className={`rounded-lg px-2.5 py-1 font-mono text-xs font-medium transition-all duration-200 ${
                  activeCategory === f.id
                    ? 'border border-ink bg-paper-dark text-ink shadow-[1px_1px_0px_#20201F]'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {f.title}
              </button>
            ))}
          </div>
        </div>

        {/* Stable Stage Container */}
        <div className="min-h-[620px] md:min-h-[640px] w-full flex flex-col gap-6">
          {/* View Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowCloud(false)}
              className={`px-3 py-1 rounded-lg text-sm font-mono transition ${showCloud ? 'text-ink-muted' : 'text-ink bg-paper-dark border border-ink shadow-[1px_1px_0px_#20201F]'} `}
            >
              Folder View
            </button>
            <button
              type="button"
              onClick={() => setShowCloud(true)}
              className={`px-3 py-1 rounded-lg text-sm font-mono transition ${showCloud ? 'text-ink bg-paper-dark border border-ink shadow-[1px_1px_0px_#20201F]' : 'text-ink-muted'} `}
            >
              3D Cloud
            </button>
          </div>

          {showCloud ? (
            <div className="flex justify-center items-center flex-1">
              <InteractiveIconCloud size={300} />
            </div>
          ) : (
            <AnimatePresence mode="wait">
              {activeCategory === 'all' ? (
                /* All 4 Folders Grid */
                <motion.div
                  key="all-grid"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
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
                  initial={{ opacity: 0, scale: 0.96, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -6 }}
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
