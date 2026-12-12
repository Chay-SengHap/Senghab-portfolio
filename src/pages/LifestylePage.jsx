import { useScrollReveal } from '../utils/motion';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Camera, Expand, X } from 'lucide-react';
import FilterDropdown from '../components/FilterDropdown';
import GlobalBackgroundDoodles from '../components/GlobalBackgroundDoodles';
import { DoodleUnderline } from '../components/Doodles';
import { lifestyle } from '../data/gallery';

const LIFESTYLE_FILTERS = [
  { id: 'all', label: 'All Moments' },
  { id: 'campus', label: 'Campus & Study' },
  { id: 'creative', label: 'Creative' },
  { id: 'everyday', label: 'Everyday' },
];

function ContactSheetFrame({ item, frameNumber, isLead, isFiltered, singleResult, onOpen }) {
  const reveal = useScrollReveal();
  const [hasError, setHasError] = useState(false);
  const hasPhoto = Boolean(item.image) && !hasError;

  const colSpanClass = isFiltered
    ? singleResult
      ? 'sm:col-span-2 lg:col-span-7'
      : 'sm:col-span-1 lg:col-span-6'
    : isLead
    ? 'sm:col-span-2 lg:col-span-7'
    : frameNumber === '02'
    ? 'sm:col-span-1 lg:col-span-5'
    : 'sm:col-span-1 lg:col-span-4';

  const mediaAspectClass = isFiltered
    ? 'aspect-[4/3]'
    : isLead
    ? 'aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/10]'
    : frameNumber === '02'
    ? 'aspect-[4/3] lg:aspect-[5/4]'
    : 'aspect-[4/3]';

  return (
    <motion.article
      {...reveal()}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-pencil-dark bg-white/95 ${colSpanClass}`}
    >
      {/* Top Film-Strip Meta Row */}
      <div className="flex items-center justify-between gap-2 border-b border-pencil bg-paper-light/80 px-4 py-2.5 font-mono text-[11px]">
        <div className="flex items-center gap-2">
          <span className="font-semibold tabular-nums text-indigo-deep">
            {frameNumber}
          </span>
          <span className="text-pencil-dark" aria-hidden="true">
            /
          </span>
          <span className="uppercase tracking-wider text-ink-muted">
            {item.categoryLabel}
          </span>
        </div>

        {hasPhoto ? (
          <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-indigo-deep">
            <span>View</span>
            <Expand size={11} aria-hidden="true" />
          </span>
        ) : (
          <span className="text-[10px] uppercase tracking-wider text-ink-faint">
            Pending
          </span>
        )}
      </div>

      {/* Photo Slot or Clean Archival Frame */}
      {hasPhoto ? (
        <button
          type="button"
          onClick={() => onOpen(item)}
          aria-label={`View full photo: ${item.title}`}
          data-cursor="Zoom ↗"
          className={`relative w-full overflow-hidden bg-paper-light text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-sketch ${mediaAspectClass}`}
        >
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            draggable={false}
            onError={() => setHasError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </button>
      ) : (
        <div
          className={`relative flex w-full flex-col items-center justify-center bg-paper-light px-6 py-8 text-center ${mediaAspectClass}`}
          style={{
            backgroundImage:
              'radial-gradient(rgba(32, 32, 31, 0.07) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        >
          <div className="grid h-10 w-10 place-items-center rounded-xl border border-dashed border-pencil-dark bg-white/90 text-ink-muted">
            <Camera size={18} strokeWidth={1.75} aria-hidden="true" />
          </div>
          <p className="mt-3 font-mono text-[11px] text-ink-muted">
            Photo slot {frameNumber}
          </p>
          <p className="mt-1 font-mono text-[10px] text-ink-faint">
            {item.suggestedPath}
          </p>
        </div>
      )}

      {/* Caption Footer */}
      <div className="mt-auto border-t border-pencil px-4 py-3.5 sm:px-5">
        <h3 className="font-serif text-lg font-medium tracking-tight text-ink">
          {item.title}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-ink-muted">
          {item.note}
        </p>
      </div>
    </motion.article>
  );
}

export default function LifestylePage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    if (!selectedItem) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  const filteredItems =
    activeCategory === 'all'
      ? lifestyle
      : lifestyle.filter((item) => item.category === activeCategory);

  const loadedCount = lifestyle.filter((item) => Boolean(item.image)).length;
  const isFiltered = activeCategory !== 'all';

  return (
    <section className="relative min-h-[75vh] px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <GlobalBackgroundDoodles minimal />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Back Link */}
        <Link
          to="/"
          className="inline-flex min-h-10 items-center gap-2 rounded-full border-[1.5px] border-ink bg-white px-4 py-1.5 font-mono text-xs font-medium text-ink shadow-[1.5px_1.5px_0px_#20201F] transition-colors hover:border-indigo-sketch hover:bg-indigo-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-sketch"
        >
          <ArrowLeft size={13} aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>

        {/* Clean Page Header (no eyebrow clutter) */}
        <div className="mt-8 max-w-2xl">
          <h1 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
            Life &amp;{' '}
            <span className="relative inline-block">
              moments.
              <span className="absolute -bottom-1.5 left-0 w-full">
                <DoodleUnderline width="100%" stroke="#5967A8" delay={0.1} duration={0.7} />
              </span>
            </span>
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Snapshots from CADT campus life, visual design experiments, and time away from the screen.
          </p>
        </div>

        {/* Contact Sheet Filter Bar */}
        <div className="relative z-20 mt-12 mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-pencil pb-4">
          <div className="flex items-center gap-2.5 font-mono text-xs">
            <span className="font-semibold uppercase tracking-wider text-ink">
              Contact Sheet
            </span>
            <span className="text-pencil-dark" aria-hidden="true">
              ·
            </span>
            <span className="tabular-nums text-ink-muted">
              {loadedCount} / {lifestyle.length} photos
            </span>
          </div>

          <FilterDropdown
            options={LIFESTYLE_FILTERS}
            value={activeCategory}
            onChange={setActiveCategory}
            ariaLabel="Filter lifestyle moments"
            minWidthClass="min-w-[164px]"
          />
        </div>

        {/* Asymmetric Bento Contact Sheet */}
        <motion.div
          key={activeCategory}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12"
        >
          {filteredItems.map((item, idx) => (
            <ContactSheetFrame
              key={item.id}
              item={item}
              frameNumber={String(idx + 1).padStart(2, '0')}
              isLead={!isFiltered && idx === 0}
              isFiltered={isFiltered}
              singleResult={filteredItems.length === 1}
              onOpen={setSelectedItem}
            />
          ))}
        </motion.div>
      </div>

      {/* Lightbox Modal (only opened for frames with loaded images) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedItem && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedItem(null)}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm sm:p-8"
              >
                <button
                  type="button"
                  aria-label="Close photo preview"
                  onClick={() => setSelectedItem(null)}
                  className="fixed right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-ink/60 text-white backdrop-blur-md transition hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-6 sm:top-6"
                >
                  <X size={18} />
                </button>

                <motion.div
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-h-[88vh] max-w-[92vw] overflow-hidden rounded-2xl border border-white/20 bg-white shadow-2xl"
                >
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    className="max-h-[76vh] w-auto object-contain"
                  />
                  <div className="border-t border-pencil bg-white px-5 py-3">
                    <p className="font-serif text-base font-medium text-ink">
                      {selectedItem.title}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {selectedItem.note}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
