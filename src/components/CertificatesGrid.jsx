import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Award, Image as ImageIcon, X } from 'lucide-react';
import { certificates } from '../data/gallery';

function CertificateModalImage({ cert }) {
  const [hasError, setHasError] = useState(false);
  const showPlaceholder = !cert.image || hasError;

  if (showPlaceholder) {
    return (
      <div
        className="flex h-[65vh] w-[85vw] max-w-3xl flex-col items-center justify-center rounded-xl bg-paper-light p-6 text-center"
        style={{
          backgroundImage:
            'radial-gradient(rgba(32, 32, 31, 0.08) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      >
        <div className="grid h-12 w-12 place-items-center rounded-xl border border-dashed border-ink/30 bg-white text-indigo-sketch">
          <ImageIcon size={22} />
        </div>
        <p className="mt-4 font-serif text-lg font-medium text-ink">
          {cert.title}
        </p>
        <p className="mt-1 font-mono text-xs text-ink-muted">
          Drop image in <span className="text-indigo-sketch">public/certificates/</span>
        </p>
      </div>
    );
  }

  return (
    <img
      src={cert.image}
      alt={cert.title}
      onError={() => setHasError(true)}
      className="max-h-[88vh] max-w-[92vw] rounded-xl object-contain shadow-2xl"
    />
  );
}

export default function CertificatesGrid() {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  return (
    <div id="certificates" className="scroll-mt-24">
      {/* Header */}
      <div className="mb-8 max-w-xl">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-indigo-sketch">
          <Award size={14} />
          <span>Achievements</span>
        </div>
        <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          Certificates &amp; Awards
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
          Milestones and certifications — click any card to view the certificate.
        </p>
      </div>

      {/* Responsive Certificate Cards Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((cert, idx) => (
          <motion.article
            key={cert.id}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 24, delay: idx * 0.06 }}
            onClick={() => setSelectedCert(cert)}
            data-cursor="View ↗"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedCert(cert);
              }
            }}
            className="group flex cursor-pointer flex-col justify-between rounded-2xl border-[1.5px] border-ink bg-white p-6 shadow-sketch transition-all duration-200 hover:-translate-y-1 hover:shadow-sketch-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-sketch"
          >
            <div>
              {/* Top Row: Icon + Category */}
              <div className="flex items-center justify-between gap-3 border-b border-pencil pb-3.5">
                <span className="grid h-8 w-8 place-items-center rounded-lg border border-ink/20 bg-indigo-tint text-indigo-sketch">
                  <Award size={16} />
                </span>
                <span className="rounded-full border border-pencil bg-paper-light px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  {cert.category}
                </span>
              </div>

              {/* Title & Issuer */}
              <h2 className="mt-4 font-serif text-xl font-semibold tracking-tight text-ink transition-colors group-hover:text-indigo-sketch">
                {cert.title}
              </h2>
              <p className="mt-1.5 font-mono text-xs text-ink-muted">
                {cert.issuer} · {cert.year}
              </p>
            </div>

            {/* Bottom Action Cue */}
            <div className="mt-6 flex items-center justify-between border-t border-pencil pt-3.5 text-xs font-medium text-ink">
              <span className="inline-flex items-center gap-1.5 group-hover:text-indigo-sketch">
                View Certificate
                <ArrowUpRight
                  size={13}
                  className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
              <span className="font-mono text-[10px] text-ink-faint">
                {String(idx + 1).padStart(2, '0')}
              </span>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Fullscreen Image Lightbox (portaled to body above navbar) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedCert && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedCert(null)}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm sm:p-8"
              >
                <button
                  type="button"
                  aria-label="Close certificate preview"
                  onClick={() => setSelectedCert(null)}
                  className="fixed right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-ink/60 text-white backdrop-blur-md transition hover:bg-ink sm:right-6 sm:top-6"
                >
                  <X size={18} />
                </button>

                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative"
                >
                  <CertificateModalImage cert={selectedCert} />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
