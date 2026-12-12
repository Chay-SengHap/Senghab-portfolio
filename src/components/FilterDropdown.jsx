import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, ChevronDown } from 'lucide-react';

/**
 * Accessible sketchbook-styled dropdown for filtering section items.
 */
export default function FilterDropdown({
  options,
  value,
  onChange,
  ariaLabel,
  buttonLabel,
  inactive = false,
  align = 'right',
  minWidthClass = 'min-w-[160px]',
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const activeOption = options.find((opt) => opt.id === value) || options[0];
  const displayLabel = buttonLabel ?? activeOption?.label ?? '';

  useEffect(() => {
    if (!open) return undefined;

    const handlePointerDown = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const menuAlignClass =
    align === 'left'
      ? 'left-0'
      : 'left-0 sm:left-auto sm:right-0';

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex h-10 ${minWidthClass} items-center justify-between gap-3 whitespace-nowrap rounded-xl border-[1.5px] px-3.5 font-mono text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-sketch ${
          !inactive
            ? 'border-ink bg-white text-ink shadow-[1.5px_1.5px_0px_#20201F]'
            : 'border-pencil-dark bg-paper-light text-ink-muted hover:border-ink hover:text-ink'
        }`}
      >
        <span>{displayLabel}</span>
        <ChevronDown
          size={14}
          aria-hidden="true"
          className={`shrink-0 text-ink-muted transition-transform duration-150 ${
            open ? 'rotate-180 text-indigo-deep' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label={ariaLabel}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute ${menuAlignClass} top-[calc(100%+8px)] z-30 min-w-[196px] rounded-xl border-[1.5px] border-ink bg-[#FAF9F6] p-1.5 shadow-sketch-md`}
          >
            {options.map((option) => {
              const isSelected = !inactive && value === option.id;
              return (
                <li key={option.id} role="none">
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onChange(option.id);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between gap-3 whitespace-nowrap rounded-lg px-3 py-2 text-left font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-sketch ${
                      isSelected
                        ? 'bg-indigo-tint font-semibold text-indigo-deep'
                        : 'text-ink-muted hover:bg-paper-dark/70 hover:text-ink'
                    }`}
                  >
                    <span>{option.label}</span>
                    {isSelected && (
                      <Check size={13} className="shrink-0 text-indigo-deep" aria-hidden="true" />
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
