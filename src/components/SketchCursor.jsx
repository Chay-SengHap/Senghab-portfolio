import React, { useEffect, useRef, useState } from 'react';

// Color tokens matching the portfolio's sketchbook palette
const INK_CHARCOAL = '#20201F';
const INDIGO_SKETCH = '#5967A8';
const TRAIL_LIFETIME = 680; // milliseconds

/**
 * High-performance 2D Canvas Sketch Pen Trail with Doodle Bursts
 * and non-intrusive floating hover badge.
 */
export default function SketchCursor() {
  const canvasRef = useRef(null);
  const badgeRef = useRef(null);

  // Badge state for custom labels over interactive elements
  const [badgeState, setBadgeState] = useState({
    visible: false,
    text: '',
    x: 0,
    y: 0,
  });

  useEffect(() => {
    // 1. Accessibility & Device Checks: Desktop mouse/trackpad only
    if (typeof window === 'undefined') return;

    const finePointerQuery = window.matchMedia('(pointer: fine)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!finePointerQuery.matches || reducedMotionQuery.matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animFrameId = null;
    let dpr = window.devicePixelRatio || 1;

    // Canvas resize handling
    const resizeCanvas = () => {
      dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    // State collections
    const trail = []; // { x, y, time, speed }
    const doodles = []; // Floating mini trail doodles (stars, circles, squiggles)
    const bursts = []; // Click explosion particles

    let lastX = 0;
    let lastY = 0;
    let lastTime = performance.now();
    let distanceSinceLastDoodle = 0;

    // Mouse badge positioning lerp
    let targetBadgeX = 0;
    let targetBadgeY = 0;
    let currentBadgeX = 0;
    let currentBadgeY = 0;
    let hasBadge = false;
    let badgeLabel = '';

    // Fast check for interactive hover elements
    const checkHoverElement = (clientX, clientY) => {
      const el = document.elementFromPoint(clientX, clientY);
      if (!el) {
        hasBadge = false;
        setBadgeState((prev) => (prev.visible ? { ...prev, visible: false } : prev));
        return;
      }

      // Check explicit data-cursor
      const explicit = el.closest('[data-cursor]');
      if (explicit) {
        const text = explicit.getAttribute('data-cursor');
        if (text) {
          hasBadge = true;
          badgeLabel = text;
          targetBadgeX = clientX + 22;
          targetBadgeY = clientY + 22;
          setBadgeState({ visible: true, text, x: targetBadgeX, y: targetBadgeY });
          return;
        }
      }

      // Check Project cards
      const projectCard = el.closest('article, [id^="project-"]');
      if (projectCard) {
        hasBadge = true;
        badgeLabel = 'View ↗';
        targetBadgeX = clientX + 22;
        targetBadgeY = clientY + 22;
        setBadgeState({ visible: true, text: 'View ↗', x: targetBadgeX, y: targetBadgeY });
        return;
      }

      // Check External links
      const extLink = el.closest('a[target="_blank"], a[href^="http"]');
      if (extLink) {
        hasBadge = true;
        badgeLabel = 'Open ↗';
        targetBadgeX = clientX + 22;
        targetBadgeY = clientY + 22;
        setBadgeState({ visible: true, text: 'Open ↗', x: targetBadgeX, y: targetBadgeY });
        return;
      }

      // Check Terminal Card
      const terminal = el.closest('#terminal, [data-terminal]');
      if (terminal) {
        hasBadge = true;
        badgeLabel = "Type 'help' ↵";
        targetBadgeX = clientX + 22;
        targetBadgeY = clientY + 22;
        setBadgeState({ visible: true, text: "Type 'help' ↵", x: targetBadgeX, y: targetBadgeY });
        return;
      }

      // Check standard buttons and links
      const btn = el.closest('button, a, [role="button"]');
      if (btn) {
        hasBadge = true;
        badgeLabel = 'Explore';
        targetBadgeX = clientX + 22;
        targetBadgeY = clientY + 22;
        setBadgeState({ visible: true, text: 'Explore', x: targetBadgeX, y: targetBadgeY });
        return;
      }

      // Nothing interactive
      hasBadge = false;
      setBadgeState((prev) => (prev.visible ? { ...prev, visible: false } : prev));
    };

    // Pointer move listener
    const onPointerMove = (e) => {
      // Ignore touch events
      if (e.pointerType === 'touch') return;

      const now = performance.now();
      const dt = Math.max(1, now - lastTime);
      const x = e.clientX;
      const y = e.clientY;

      const dx = x - lastX;
      const dy = y - lastY;
      const dist = Math.hypot(dx, dy);
      const speed = dist / dt;

      // Add trail point
      trail.push({ x, y, time: now, speed });

      // Check if we should spawn an occasional mini trail doodle
      distanceSinceLastDoodle += dist;
      if (distanceSinceLastDoodle > Math.random() * 45 + 85) {
        distanceSinceLastDoodle = 0;
        // Normal angle to stroke direction
        const angle = Math.atan2(dy, dx) + (Math.random() > 0.5 ? Math.PI / 2 : -Math.PI / 2);
        const offset = Math.random() * 8 + 6;
        const doodleX = x + Math.cos(angle) * offset;
        const doodleY = y + Math.sin(angle) * offset;

        // Choose doodle kind: star (50%), ring (20%), cross (20%), squiggle (10%)
        const rand = Math.random();
        let kind = 'star';
        if (rand < 0.45) kind = 'star';
        else if (rand < 0.7) kind = 'ring';
        else if (rand < 0.9) kind = 'cross';
        else kind = 'squiggle';

        doodles.push({
          x: doodleX,
          y: doodleY,
          kind,
          color: Math.random() > 0.35 ? INK_CHARCOAL : INDIGO_SKETCH,
          size: Math.random() * 4 + 6,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.04,
          birth: now,
          lifetime: Math.random() * 200 + 550,
        });
      }

      lastX = x;
      lastY = y;
      lastTime = now;

      // Update interactive hover
      checkHoverElement(x, y);
    };

    // Pointer down / click burst listener
    const onPointerDown = (e) => {
      if (e.pointerType === 'touch') return;

      const now = performance.now();
      const x = e.clientX;
      const y = e.clientY;

      // 1. Expanding shockwave ring
      bursts.push({
        type: 'ring',
        x,
        y,
        radius: 4,
        maxRadius: Math.random() * 8 + 24,
        color: INDIGO_SKETCH,
        birth: now,
        lifetime: 420,
      });

      // 2. Radiating sketch sparks and ink droplets (6-8 particles)
      const count = 7;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
        const speed = Math.random() * 2.4 + 1.6;
        const kind = i % 3 === 0 ? 'star' : i % 3 === 1 ? 'dot' : 'cross';
        bursts.push({
          type: 'spark',
          kind,
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.12,
          size: Math.random() * 3 + 4,
          color: Math.random() > 0.4 ? INK_CHARCOAL : INDIGO_SKETCH,
          birth: now,
          lifetime: Math.random() * 150 + 400,
        });
      }
    };

    const onPointerLeave = () => {
      hasBadge = false;
      setBadgeState((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    // Helpers to draw doodle shapes
    const drawStar = (c, size) => {
      c.beginPath();
      c.moveTo(0, -size);
      c.quadraticCurveTo(0, 0, size, 0);
      c.quadraticCurveTo(0, 0, 0, size);
      c.quadraticCurveTo(0, 0, -size, 0);
      c.quadraticCurveTo(0, 0, 0, -size);
      c.closePath();
      c.fill();
    };

    const drawCross = (c, size) => {
      c.beginPath();
      c.moveTo(-size, 0);
      c.lineTo(size, 0);
      c.moveTo(0, -size);
      c.lineTo(0, size);
      c.stroke();
    };

    const drawRing = (c, size) => {
      c.beginPath();
      c.arc(0, 0, size, 0, Math.PI * 2);
      c.stroke();
    };

    const drawSquiggle = (c, size) => {
      c.beginPath();
      c.moveTo(-size, size * 0.5);
      c.quadraticCurveTo(0, -size * 0.8, size, size * 0.5);
      c.stroke();
    };

    // Main 60fps render loop
    const render = () => {
      animFrameId = requestAnimationFrame(render);
      const now = performance.now();

      // Clear full canvas
      ctx.clearRect(0, 0, window.innerWidth * dpr, window.innerHeight * dpr);
      ctx.save();
      ctx.scale(dpr, dpr);

      // --- 1. RENDER INK TRAIL ---
      // Filter expired points
      while (trail.length > 0 && now - trail[0].time > TRAIL_LIFETIME) {
        trail.shift();
      }

      if (trail.length > 2) {
        for (let i = 1; i < trail.length - 1; i++) {
          const p0 = trail[i - 1];
          const p1 = trail[i];
          const p2 = trail[i + 1];

          // Catmull-Rom midpoint interpolation
          const xc1 = (p0.x + p1.x) / 2;
          const yc1 = (p0.y + p1.y) / 2;
          const xc2 = (p1.x + p2.x) / 2;
          const yc2 = (p1.y + p2.y) / 2;

          const age = now - p1.time;
          const progress = age / TRAIL_LIFETIME; // 0 (new) -> 1 (old)
          const alpha = Math.max(0, 1 - progress);

          // Variable stroke width mimicking fountain pen nib
          const baseWidth = Math.max(0.6, (1 - progress * 0.7) * (2.2 - Math.min(1.2, p1.speed * 0.35)));

          // Primary ink stroke
          ctx.beginPath();
          ctx.moveTo(xc1, yc1);
          ctx.quadraticCurveTo(p1.x, p1.y, xc2, yc2);
          ctx.strokeStyle = `rgba(32, 32, 31, ${(alpha * 0.75).toFixed(3)})`;
          ctx.lineWidth = baseWidth;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.stroke();

          // Subtle organic double-nib sketch accent when drawing slowly
          if (p1.speed < 1.2 && alpha > 0.4) {
            ctx.beginPath();
            ctx.moveTo(xc1 + 0.6, yc1 - 0.6);
            ctx.quadraticCurveTo(p1.x + 0.6, p1.y - 0.6, xc2 + 0.6, yc2 - 0.6);
            ctx.strokeStyle = `rgba(89, 103, 168, ${(alpha * 0.25).toFixed(3)})`;
            ctx.lineWidth = baseWidth * 0.6;
            ctx.stroke();
          }
        }
      }

      // --- 2. RENDER TRAIL DOODLES ---
      for (let i = doodles.length - 1; i >= 0; i--) {
        const d = doodles[i];
        const age = now - d.birth;
        if (age > d.lifetime) {
          doodles.splice(i, 1);
          continue;
        }

        const t = age / d.lifetime; // 0 -> 1
        const alpha = Math.sin(t * Math.PI); // Smooth fade in and fade out
        const scale = t < 0.25 ? (t / 0.25) * 1.15 : 1.15 - (t - 0.25) * 0.2; // Spring pop

        d.rot += d.rotSpeed;

        ctx.save();
        ctx.translate(d.x, d.y);
        ctx.rotate(d.rot);
        ctx.scale(scale, scale);

        const colorStr =
          d.color === INDIGO_SKETCH
            ? `rgba(89, 103, 168, ${alpha.toFixed(3)})`
            : `rgba(32, 32, 31, ${(alpha * 0.85).toFixed(3)})`;

        ctx.fillStyle = colorStr;
        ctx.strokeStyle = colorStr;
        ctx.lineWidth = 1.4;
        ctx.lineCap = 'round';

        if (d.kind === 'star') drawStar(ctx, d.size);
        else if (d.kind === 'ring') drawRing(ctx, d.size * 0.8);
        else if (d.kind === 'cross') drawCross(ctx, d.size * 0.7);
        else if (d.kind === 'squiggle') drawSquiggle(ctx, d.size);

        ctx.restore();
      }

      // --- 3. RENDER CLICK BURST PARTICLES ---
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        const age = now - b.birth;
        if (age > b.lifetime) {
          bursts.splice(i, 1);
          continue;
        }

        const t = age / b.lifetime;

        if (b.type === 'ring') {
          // Expanding sketch ring
          const currentRadius = b.radius + (b.maxRadius - b.radius) * Math.sin((t * Math.PI) / 2);
          const alpha = 1 - t;
          ctx.beginPath();
          ctx.arc(b.x, b.y, currentRadius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(89, 103, 168, ${(alpha * 0.65).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.5, (1 - t) * 1.8);
          ctx.setLineDash([3, 3]); // Sketchy dashed ring
          ctx.stroke();
          ctx.setLineDash([]);
        } else if (b.type === 'spark') {
          // Radiating spark
          b.x += b.vx;
          b.y += b.vy;
          b.vx *= 0.95;
          b.vy *= 0.95;
          b.vy += 0.04; // Light gravity
          b.rot += b.rotSpeed;

          const alpha = Math.max(0, 1 - t);
          const scale = 1 - t * 0.3;

          ctx.save();
          ctx.translate(b.x, b.y);
          ctx.rotate(b.rot);
          ctx.scale(scale, scale);

          const colorStr =
            b.color === INDIGO_SKETCH
              ? `rgba(89, 103, 168, ${alpha.toFixed(3)})`
              : `rgba(32, 32, 31, ${(alpha * 0.9).toFixed(3)})`;

          ctx.fillStyle = colorStr;
          ctx.strokeStyle = colorStr;
          ctx.lineWidth = 1.3;
          ctx.lineCap = 'round';

          if (b.kind === 'star') drawStar(ctx, b.size);
          else if (b.kind === 'cross') drawCross(ctx, b.size * 0.8);
          else {
            ctx.beginPath();
            ctx.arc(0, 0, b.size * 0.45, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.restore();
        }
      }

      ctx.restore();

      // Smooth lerp for badge position
      if (hasBadge && badgeRef.current) {
        currentBadgeX += (targetBadgeX - currentBadgeX) * 0.18;
        currentBadgeY += (targetBadgeY - currentBadgeY) * 0.18;
        badgeRef.current.style.transform = `translate3d(${currentBadgeX}px, ${currentBadgeY}px, 0)`;
      }
    };

    animFrameId = requestAnimationFrame(render);

    // Cleanup listeners & loop
    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  return (
    <>
      {/* 60fps Fullscreen Transparent Trail & Burst Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[99999] h-full w-full select-none"
        style={{ touchAction: 'none' }}
      />

      {/* Tactile Hand-Drawn Custom Cursor Hover Label */}
      <div
        ref={badgeRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[100000] select-none transition-opacity duration-150 ease-out ${
          badgeState.visible ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
        }`}
        style={{ willChange: 'transform, opacity' }}
      >
        <div className="flex items-center gap-1.5 rounded-full border border-ink bg-[#FAF9F6] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-ink shadow-[2px_2px_0px_#20201F]">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-sketch" />
          <span>{badgeState.text}</span>
        </div>
      </div>
    </>
  );
}
