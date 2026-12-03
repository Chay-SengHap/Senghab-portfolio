import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function IconFolder({
  id = '',
  title = 'Design',
  categoryCode = 'DIR.01',
  tags = ['Figma', 'Higgsfield', 'Hotjar', 'After Effects'],
  items = [],
  className = '',
}) {
  const [isFolderHovered, setIsFolderHovered] = useState(false);
  const [activeItemIndex, setActiveItemIndex] = useState(null);

// Tactile spring physics
const spring = { type: 'spring', stiffness: 360, damping: 25 };

function renderIcon(icon, isMini = false) {
  if (!icon) return null;

  // 1. If imported as an image file via Vite (resolves to a URL string)
  if (typeof icon === 'string') {
    return (
      <img
        src={icon}
        alt=""
        className={isMini ? 'h-3.5 w-3.5 object-contain' : 'h-8 w-8 object-contain'}
        draggable={false}
      />
    );
  }

  // 2. If passed as a component function (e.g. icon: FigmaIcon)
  if (typeof icon === 'function') {
    const IconComponent = icon;
    return <IconComponent size={isMini ? 14 : 30} className={isMini ? 'h-3.5 w-3.5' : 'h-8 w-8'} />;
  }

  // 3. If passed as a JSX element (e.g. icon: <FigmaIcon size={30} />)
  return icon;
}

  return (
    <div
      className={`group relative mx-auto w-full max-w-[420px] select-none ${className}`}
      onMouseEnter={() => setIsFolderHovered(true)}
      onMouseLeave={() => {
        setIsFolderHovered(false);
        setActiveItemIndex(null);
      }}
    >
      {/* 1. TOP PAPER FOLDER TAB */}
      <div className="flex items-end justify-between px-4">
        <div className="inline-flex items-center gap-1.5 rounded-t-lg border-t-[1.5px] border-l-[1.5px] border-r-[1.5px] border-ink bg-paper-dark px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink shadow-[1px_0px_0px_#20201F]">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-sketch" />
          <span>{categoryCode || 'FOLDER'}</span>
        </div>
        <span className="font-hand text-xs text-ink-muted hidden sm:inline-block">
          hover to fan &amp; inspect
        </span>
      </div>

      {/* 2. MAIN FOLDER BODY */}
      <div className="relative h-[270px] w-full overflow-visible rounded-2xl rounded-tl-none border-[1.5px] border-ink bg-[#FAF9F6] shadow-sketch transition-all duration-200 group-hover:shadow-sketch-lg">
        
        {/* Interior Dot Grid Background */}
        <div
          className="absolute inset-0 rounded-2xl opacity-40 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(rgba(32, 32, 31, 0.12) 1px, transparent 1px)',
            backgroundSize: '16px 16px',
          }}
        />

        {/* 3. FANNING APP ICONS (Middle Layer) */}
        <div className="absolute inset-x-0 top-3 flex h-32 items-start justify-center overflow-visible">
          {items.map((item, idx) => {
            const isHovered = activeItemIndex === idx;
            const total = items.length;
            const center = (total - 1) / 2;
            const offset = idx - center;
            
            // Fanned distribution
            const baseRotate = offset * 6.5;
            const baseX = offset * 46;
            
            const targetY = isHovered ? -32 : isFolderHovered ? -16 : 0;
            const targetX = isHovered ? baseX * 1.14 : isFolderHovered ? baseX * 1.1 : baseX;
            const targetRotate = isHovered ? 0 : isFolderHovered ? baseRotate * 1.15 : baseRotate;
            const targetScale = isHovered ? 1.12 : 1;
            const zIndex = isHovered ? 30 : 10 + idx;

            return (
              <motion.div
                key={item.id || idx}
                className="absolute top-1 cursor-pointer"
                animate={{
                  x: targetX,
                  y: targetY,
                  rotate: targetRotate,
                  scale: targetScale,
                  zIndex,
                }}
                transition={spring}
                onMouseEnter={() => setActiveItemIndex(idx)}
                onMouseLeave={() => setActiveItemIndex(null)}
              >
                {/* Floating Minimalist Tooltip */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.92 }}
                      animate={{ opacity: 1, y: -8, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.92 }}
                      transition={{ duration: 0.16 }}
                      className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-ink bg-white px-2.5 py-1 text-[11px] font-mono font-medium text-ink shadow-sketch"
                    >
                      <span className="font-semibold text-ink">{item.name}</span>
                      {item.hint && (
                        <span className="text-ink-muted ml-1.5">• {item.hint}</span>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* The Squircle App Card */}
                <div
                  className={`relative flex h-[72px] w-[72px] items-center justify-center rounded-[18px] border-[1.5px] border-ink transition-shadow duration-200 ${
                    isHovered
                      ? 'shadow-[4px_4px_0px_#5967A8]'
                      : 'shadow-[2px_2px_0px_#20201F]'
                  }`}
                  style={{
                    backgroundColor: item.bgColor || '#FFFFFF',
                    color: item.textColor || '#20201F',
                  }}
                >
                  {/* Subtle top reflection sheen */}
                  <div className="pointer-events-none absolute inset-0 rounded-[18px] bg-gradient-to-b from-white/20 via-transparent to-black/10" />

                  {/* Icon */}
                  <div className="relative z-10 flex items-center justify-center select-none">
                    {renderIcon(item.icon)}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 4. FRONT FLAP (Paper & Frosted Vellum Pocket) */}
        <div
          className="absolute inset-x-0 bottom-0 top-[38%] overflow-hidden rounded-b-2xl border-t-[1.5px] border-ink bg-white/95 p-5 shadow-[0_-2px_10px_rgba(0,0,0,0.03)] backdrop-blur-md"
          style={{
            clipPath: 'polygon(0 0, 44% 0, 53% 11px, 100% 11px, 100% 100%, 0 100%)',
          }}
        >
          {/* Top Edge Notch Highlight */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-ink/10" />

          {/* Folder Header */}
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-2xl font-semibold tracking-tight text-ink">
              {title}
            </h3>
            <span className="font-mono text-[10px] text-ink-muted uppercase tracking-wider">
              {items.length} tools
            </span>
          </div>

          {/* Tag Pills */}
          <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
            {tags.map((tag, tIdx) => {
              const isMatched = activeItemIndex === tIdx;
              return (
                <button
                  key={tag}
                  type="button"
                  onMouseEnter={() => setActiveItemIndex(tIdx)}
                  onMouseLeave={() => setActiveItemIndex(null)}
                  className={`rounded-md border px-2.5 py-0.5 font-mono text-[11px] transition-all duration-150 ${
                    isMatched
                      ? 'border-ink bg-indigo-sketch text-white shadow-[1.5px_1.5px_0px_#20201F]'
                      : 'border-pencil bg-paper-light text-ink hover:border-ink hover:bg-white'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>

          {/* 5. MINI DOCK TRAY (Bottom-Right Corner) */}
          <div className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full border border-ink bg-paper-light px-2 py-1 shadow-[1px_1px_0px_#20201F]">
            {items.map((item, mIdx) => {
              const isActive = activeItemIndex === mIdx;
              return (
                <button
                  key={mIdx}
                  type="button"
                  onMouseEnter={() => setActiveItemIndex(mIdx)}
                  onMouseLeave={() => setActiveItemIndex(null)}
                  className={`relative flex h-5 w-5 items-center justify-center rounded-md border transition-all duration-150 ${
                    isActive
                      ? 'border-indigo-sketch scale-110 shadow-[1px_1px_0px_#5967A8]'
                      : 'border-ink/40 opacity-85 hover:opacity-100 hover:border-ink'
                  }`}
                  style={{
                    backgroundColor: item.bgColor || '#FFFFFF',
                    color: item.textColor || '#20201F',
                  }}
                  title={item.name}
                >
                  <div className="flex items-center justify-center">
                    {renderIcon(item.miniIcon || item.icon, true)}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
