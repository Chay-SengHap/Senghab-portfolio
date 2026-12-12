import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Expand, Image as ImageIcon, X } from 'lucide-react';

const REST_ANGLES = [-2.2, 1.8, -1.4, 2.1, -1.7, 1.5];

function GalleryImage({ item, inModal = false }) {
  const [hasError, setHasError] = useState(false);
  const showPlaceholder = !item.image || hasError;

  if (showPlaceholder) {
    return (
      <div
        className={`flex h-full w-full items-center justify-center bg-paper-light ${
          inModal ? 'min-h-[340px] sm:min-h-[420px]' : ''
        }`}
        style={{
          backgroundImage:
            'radial-gradient(rgba(32, 32, 31, 0.08) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      >
        <div className="grid h-11 w-11 place-items-center rounded-xl border border-dashed border-ink/30 bg-white/80 text-indigo-sketch">
          <ImageIcon size={20} />
        </div>
      </div>
    );
  }

  return (
    <img
      src={item.image}
      alt={item.title || 'Gallery image'}
      loading="lazy"
      draggable={false}
      onError={() => setHasError(true)}
      className={`h-full w-full select-none transition-transform duration-300 ${
        inModal ? 'object-contain' : 'object-cover group-hover:scale-[1.03]'
      }`}
    />
  );
}

/**
 * Reusable image-only Hanging Polaroid Line Carousel with auto-scroll,
 * drag-to-slide, velocity peg swing, and fullscreen image lightbox.
 */
export default function HangingGallery({
  id,
  eyebrow,
  icon: Icon,
  title,
  subtitle,
  items,
  aspectClass = 'aspect-[3/4]',
  cardWidthClass = 'w-[225px] sm:w-[255px]',
  modalAspectClass = 'aspect-[3/4] h-[82vh] max-h-[88vh] max-w-[92vw] sm:h-[88vh]',
  speed = 38,
  headingLevel = 'h3',
  className = '',
}) {
  const [selectedItem, setSelectedItem] = useState(null);
  const [isHovered, setIsHovered] = useState(false);
  const [swingAngle, setSwingAngle] = useState(0);

  const trackRef = useRef(null);
  const dragRef = useRef({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
    lastX: 0,
    moved: false,
  });
  const swingResetTimer = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const trackItems = [...items, ...items];
  const HeadingTag = headingLevel;

  const triggerSwing = useCallback(
    (deltaX) => {
      if (shouldReduceMotion) return;
      const clamped = Math.max(-9, Math.min(9, deltaX * 0.45));
      setSwingAngle(clamped);
      if (swingResetTimer.current) clearTimeout(swingResetTimer.current);
      swingResetTimer.current = setTimeout(() => {
        setSwingAngle(0);
      }, 120);
    },
    [shouldReduceMotion]
  );

  // Smooth continuous auto-scroll along the sagging string
  useEffect(() => {
    const el = trackRef.current;
    if (!el || isHovered || selectedItem || shouldReduceMotion) {
      return;
    }

    let rafId;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!dragRef.current.isDown && el.scrollWidth > el.clientWidth) {
        el.scrollLeft += speed * dt;
        const halfWidth = el.scrollWidth / 2;
        if (el.scrollLeft >= halfWidth) {
          el.scrollLeft -= halfWidth;
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isHovered, selectedItem, shouldReduceMotion, speed]);

  // Close lightbox on Escape
  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  useEffect(() => {
    return () => {
      if (swingResetTimer.current) clearTimeout(swingResetTimer.current);
    };
  }, []);

  const handlePointerDown = (e) => {
    const el = trackRef.current;
    if (!el) return;
    dragRef.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      lastX: e.pageX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e) => {
    const el = trackRef.current;
    if (!el || !dragRef.current.isDown) return;
    const x = e.pageX - el.offsetLeft;
    const walk = x - dragRef.current.startX;
    const delta = e.pageX - dragRef.current.lastX;
    dragRef.current.lastX = e.pageX;
    if (Math.abs(walk) > 6) {
      dragRef.current.moved = true;
    }
    el.scrollLeft = dragRef.current.scrollLeft - walk;
    triggerSwing(delta);
  };

  const handlePointerUp = () => {
    dragRef.current.isDown = false;
    setSwingAngle(0);
  };

  const handleTrackKeyDown = (e) => {
    const el = trackRef.current;
    if (!el) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      triggerSwing(12);
      el.scrollBy({ left: -300, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      triggerSwing(-12);
      el.scrollBy({ left: 300, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <div id={id} className={`scroll-mt-24 ${className}`}>
      {/* Header */}
      <div className="mb-8 max-w-xl">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-indigo-sketch">
          {Icon && <Icon size={14} />}
          <span>{eyebrow}</span>
        </div>
        <HeadingTag className="mt-2 font-serif text-2xl font-medium tracking-tight text-ink sm:text-3xl">
          {title}
        </HeadingTag>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
          {subtitle}
        </p>
      </div>

      {/* Hanging Line Carousel */}
      <div
        className="relative -mx-2 rounded-2xl border border-dashed border-pencil-dark/70 bg-paper-light/60 px-2 pb-5 pt-4"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          handlePointerUp();
        }}
        onKeyDown={handleTrackKeyDown}
        tabIndex={0}
        aria-label={`${title} carousel, use left and right arrow keys to browse`}
      >
        {/* Sagging Clothesline String SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 44"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-3 z-0 h-11 w-full"
        >
          <path
            d="M 0,10 Q 600,40 1200,10"
            fill="none"
            stroke="#20201F"
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="14" cy="11" r="3.5" fill="#20201F" />
          <circle cx="1186" cy="11" r="3.5" fill="#20201F" />
        </svg>

        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative z-10 flex gap-6 overflow-x-auto px-4 pb-3 pt-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden cursor-grab active:cursor-grabbing"
        >
          {trackItems.map((item, idx) => {
            const baseAngle = REST_ANGLES[idx % REST_ANGLES.length];
            const targetRotate = shouldReduceMotion ? 0 : baseAngle + swingAngle;

            return (
              <motion.article
                key={`${item.id}-${idx}`}
                animate={{ rotate: targetRotate }}
                whileHover={shouldReduceMotion ? {} : { rotate: 0, y: -4 }}
                transition={{
                  type: 'spring',
                  stiffness: 220,
                  damping: 16,
                  mass: 0.7,
                }}
                style={{ transformOrigin: 'top center' }}
                onClick={() => {
                  if (!dragRef.current.moved) {
                    setSelectedItem(item);
                  }
                }}
                data-cursor="Zoom ↗"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedItem(item);
                  }
                }}
                className={`group relative ${aspectClass} ${cardWidthClass} shrink-0 cursor-pointer rounded-xl border border-ink/20 bg-white shadow-md transition-shadow duration-200 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-sketch`}
              >
                {/* Minimal Clothespin Peg */}
                <div
                  aria-hidden="true"
                  className="absolute -top-3.5 left-1/2 z-20 flex h-6 w-3.5 -translate-x-1/2 flex-col items-center justify-between rounded-[3px] border border-ink/60 bg-[#EFE7D6] py-1 shadow-sm"
                >
                  <span className="h-[1px] w-1.5 bg-ink/45" />
                  <span className="h-1 w-1 rounded-full bg-ink/30" />
                </div>

                {/* Full-Bleed Image Only */}
                <div className="relative h-full w-full overflow-hidden rounded-xl bg-paper-light">
                  <GalleryImage item={item} />

                  {/* Hover Zoom Pill */}
                  <div className="pointer-events-none absolute right-2.5 top-2.5 grid h-7 w-7 place-items-center rounded-full border border-ink/30 bg-white/90 text-ink opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100">
                    <Expand size={12} />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Image-Only Lightbox Modal (portaled to body above navbar) */}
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
                  aria-label="Close preview"
                  onClick={() => setSelectedItem(null)}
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
                  className={`relative ${modalAspectClass} overflow-hidden rounded-xl shadow-2xl`}
                >
                  <GalleryImage item={selectedItem} inModal />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
