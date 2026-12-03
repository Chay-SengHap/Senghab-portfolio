import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'framer-motion';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

function ratio(aspect) {
  const [w, h] = aspect.split('/').map((v) => parseFloat(v));
  return w && h ? w / h : 0.75;
}

export default function ImageArc({
  images = [],
  mode = 'auto',
  duration = 55,
  direction = 'clockwise',
  scrollRotation = 140,
  radius = 0.44,
  itemSize = 0.28,
  aspectRatio = '3 / 4',
  gap = 24,
  rounded = 14,
  pauseOnHover = true,
  fade = true,
  scroller,
  className = '',
  onSelectImage,
  activeId,
}) {
  const rootRef = useRef(null);
  const wheelRef = useRef(null);
  const tweenRef = useRef(null);
  const reduced = Boolean(useReducedMotion());
  const [width, setWidth] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const ro = new ResizeObserver(([entry]) => {
      if (entry && entry.contentRect.width > 0) {
        setWidth(entry.contentRect.width);
      }
    });
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  const R = width * radius;
  const itemW = Math.max(130, Math.min(230, R * itemSize));
  const itemH = itemW / ratio(aspectRatio);
  const centerY = R + itemH / 2 + 16;
  const containerH = Math.min(480, Math.max(340, centerY + R * 0.18));

  const minSlots = images.length
    ? Math.max(images.length, Math.floor((2 * Math.PI * R) / (itemW + gap)))
    : 0;
  const slots = Math.max(minSlots, images.length * 2);
  const sign = direction === 'clockwise' ? 1 : -1;

  useEffect(() => {
    const wheel = wheelRef.current;
    if (!wheel || reduced || width <= 0 || images.length === 0) return;

    if (tweenRef.current) {
      tweenRef.current.kill();
    }

    if (mode === 'auto') {
      const tween = gsap.to(wheel, {
        rotation: `+=${360 * sign}`,
        duration,
        ease: 'none',
        repeat: -1,
      });
      tweenRef.current = tween;

      return () => {
        tween.kill();
      };
    } else {
      const trigger = ScrollTrigger.create({
        trigger: rootRef.current,
        scroller: scroller || undefined,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.8,
        animation: gsap.fromTo(
          wheel,
          { rotation: 0 },
          {
            rotation: scrollRotation * sign,
            ease: 'none',
          }
        ),
      });

      return () => {
        trigger.kill();
      };
    }
  }, [mode, duration, sign, scrollRotation, scroller, reduced, width, images.length]);

  const setPaused = (paused) => {
    if (!pauseOnHover || mode !== 'auto' || !wheelRef.current) return;
    const tweens = gsap.getTweensOf(wheelRef.current);
    tweens.forEach((t) => {
      gsap.to(t, { timeScale: paused ? 0 : 1, duration: 0.45 });
    });
  };

  return (
    <div
      ref={rootRef}
      className={`relative w-full overflow-hidden select-none ${className}`}
      style={{
        height: width > 0 ? containerH : 380,
        maskImage: fade
          ? 'linear-gradient(to bottom, #000 68%, transparent 98%)'
          : undefined,
        WebkitMaskImage: fade
          ? 'linear-gradient(to bottom, #000 68%, transparent 98%)'
          : undefined,
      }}
    >
      {width > 0 && images.length > 0 && (
        <div
          ref={wheelRef}
          className="absolute left-1/2 size-0 will-change-transform"
          style={{ top: centerY }}
        >
          {Array.from({ length: slots }, (_, i) => {
            const item = images[i % images.length];
            const angle = (360 / slots) * i;
            const isHovered = hoveredIdx === i;
            const isSelected = activeId && item.id === activeId;

            return (
              <div
                key={i}
                className={`group absolute left-0 top-0 cursor-pointer transition-shadow duration-300 ${
                  isSelected ? 'ring-2 ring-indigo-sketch ring-offset-2' : ''
                }`}
                style={{
                  width: itemW,
                  height: itemH,
                  borderRadius: rounded,
                  transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(${-R}px)`,
                }}
                onPointerEnter={() => {
                  setHoveredIdx(i);
                  setPaused(true);
                }}
                onPointerLeave={() => {
                  setHoveredIdx(null);
                  setPaused(false);
                }}
                onClick={() => onSelectImage?.(item, i)}
              >
                <div className="relative h-full w-full overflow-hidden rounded-xl border-[1.5px] border-ink bg-white shadow-[3px_3px_0px_#20201F] transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-[5px_5px_0px_#5967A8]">
                  <div className="flex h-6 items-center justify-between border-b border-pencil bg-paper-light px-2.5">
                    <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-indigo-sketch">
                      {item.badge || `0${(i % images.length) + 1}`}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full border border-ink bg-white group-hover:bg-emerald-500" />
                  </div>

                  <div className="relative h-[calc(100%-48px)] w-full overflow-hidden bg-paper">
                    <img
                      src={item.src}
                      alt={item.alt || item.title || `Project item ${i}`}
                      draggable={false}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>

                  <div className="flex h-6 items-center justify-between border-t border-pencil bg-white px-2.5">
                    <span className="truncate font-serif text-[11px] font-medium text-ink">
                      {item.title}
                    </span>
                    <span className="shrink-0 font-hand text-[10px] text-indigo-sketch">
                      view &rarr;
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
