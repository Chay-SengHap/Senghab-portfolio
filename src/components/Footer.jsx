import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { profile } from '../data/projects';
import { DoodleCoffee, DoodleStar, DoodleUnderline, DoodleSparkle, DoodleLoop, DoodleCodeBracket } from './Doodles';
import DoodleCrew from './DoodleCrew';

const marqueeItems = [
  '✦ FROM SKETCHBOOK TO PRODUCTION',
  '✦ CADT COMPUTER SCIENCE',
  '✦ FULL-STACK CRAFT',
  '✦ REACT & NODE.JS',
  '✦ CLEAN ARCHITECTURE',
  '✦ OPEN FOR COLLABORATION',
  '✦ AVAILABLE FOR HIRE',
];

export default function Footer() {
  const containerRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const contactEmail = profile.email || 'senghabchay@gmail.com';

  const copyEmail = () => {
    navigator.clipboard.writeText(contactEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  // Scroll progression for the fixed reveal curtain
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 20,
    restDelta: 0.001,
  });

  const contentY = useTransform(smoothProgress, [0.12, 1], [40, 0]);
  const contentOpacity = useTransform(smoothProgress, [0.12, 0.85], [0, 1]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      id="contact"
      ref={containerRef}
      className="relative h-[820px] w-full sm:h-[880px]"
      style={{ clipPath: 'polygon(0% 0, 100% 0%, 100% 100%, 0 100%)' }}
    >
      <footer className="fixed bottom-0 left-0 flex h-[820px] w-full flex-col justify-between overflow-hidden bg-[#FAF9F6] text-ink sm:h-[880px]">
        {/* Subtle Paper Watercolor Aurora Glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[55vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 animate-footer-breathe rounded-[50%] bg-[radial-gradient(circle_at_50%_50%,rgba(89,103,168,0.14)_0%,rgba(61,120,86,0.09)_40%,transparent_70%)] blur-[90px] z-0" />

        {/* Paper Drafting Grid Pattern */}
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-40"
          style={{
            backgroundImage:
              'radial-gradient(rgba(32, 32, 31, 0.08) 1.2px, transparent 1.2px)',
            backgroundSize: '24px 24px',
            maskImage:
              'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)',
          }}
        />

        {/* Ambient Floating Doodles in Footer Background */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none">
          <motion.div
            style={{ top: '18%', left: '7%' }}
            className="pointer-events-auto absolute cursor-pointer opacity-70"
            animate={{ y: [-4, 4, -4], rotate: [-6, 6, -6] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.35, opacity: 1 }}
          >
            <DoodleStar size={24} stroke="#5967A8" />
          </motion.div>

          <motion.div
            style={{ top: '35%', left: '88%' }}
            className="pointer-events-auto absolute cursor-pointer opacity-65"
            animate={{ y: [4, -4, 4], rotate: [6, -6, 6] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.35, opacity: 1 }}
          >
            <DoodleStar size={22} stroke="#20201F" />
          </motion.div>

          <motion.div
            style={{ top: '22%', right: '9%' }}
            className="pointer-events-auto absolute cursor-pointer opacity-70"
            animate={{ scale: [0.9, 1.25, 0.9], rotate: [0, 90, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.4, opacity: 1 }}
          >
            <DoodleSparkle size={20} stroke="#5967A8" />
          </motion.div>

          <motion.div
            style={{ top: '65%', left: '5%' }}
            className="pointer-events-auto absolute cursor-pointer opacity-60"
            animate={{ scale: [0.9, 1.2, 0.9] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.4, opacity: 1 }}
          >
            <DoodleSparkle size={18} stroke="#71706B" />
          </motion.div>

          <motion.div
            style={{ top: '48%', left: '3%' }}
            className="pointer-events-auto absolute hidden sm:block opacity-55"
            animate={{ y: [-3, 3, -3] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.25, opacity: 1 }}
          >
            <DoodleLoop width={50} stroke="#5967A8" />
          </motion.div>

          <motion.div
            style={{ top: '48%', right: '4%' }}
            className="pointer-events-auto absolute hidden sm:block opacity-55"
            animate={{ y: [3, -3, 3] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.25, opacity: 1 }}
          >
            <DoodleCodeBracket width={36} stroke="#20201F" />
          </motion.div>
        </div>

        {/* Top Floating Marquee Ribbon positioned cleanly below the fixed navbar */}
        <div className="relative z-10 mt-24 w-full overflow-hidden border-y-[1.5px] border-ink bg-white/95 py-2.5 shadow-sketch">
          <div className="flex w-max animate-footer-marquee font-mono text-xs font-semibold uppercase tracking-[0.28em] text-ink">
            {[...marqueeItems, ...marqueeItems].map((item, idx) => (
              <span key={idx} className="mx-4">
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Central Call to Action Content with Doodle Crew Stage */}
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 pt-3 text-center sm:px-6"
        >
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-ink bg-white px-4 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-indigo-sketch shadow-[1.5px_1.5px_0px_#20201F]">
            <MessageSquare size={13} className="text-indigo-sketch" />
            <span>06 / Let&apos;s Connect</span>
          </div>

          {/* Heading with Hand-Drawn Underline */}
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl md:text-5xl">
            Have an idea or need a{' '}
            <span className="relative inline-block font-semibold">
              builder?
              <span className="absolute -bottom-2 left-0 w-full">
                <DoodleUnderline width="100%" stroke="#5967A8" />
              </span>
            </span>
          </h2>

          <p className="mt-3 max-w-xl text-balance text-xs leading-relaxed text-ink-muted sm:text-sm">
            I am currently open to full-stack engineering roles, ambitious contract builds, and meaningful open-source collaborations. Let&apos;s build something purposeful together.
          </p>

          {/* Action Buttons in Tactile Paper & Ink Style */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
            {/* Primary Email CTA */}
            <a
              href={`mailto:${contactEmail}`}
              className="group inline-flex items-center gap-2 rounded-xl border-[1.5px] border-ink bg-indigo-sketch px-5 py-2.5 font-mono text-xs font-semibold text-white shadow-sketch transition-all hover:-translate-y-0.5 hover:shadow-sketch-lg sm:text-sm"
            >
              <Mail size={15} />
              <span>Send me an email</span>
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {/* Quick Copy Email Button */}
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-xl border-[1.5px] border-ink bg-white px-4 py-2.5 font-mono text-xs font-medium text-ink shadow-sketch transition-all hover:-translate-y-0.5 hover:bg-paper-light hover:shadow-sketch-lg sm:text-sm"
            >
              {copied ? (
                <>
                  <Check size={14} className="text-emerald-600" />
                  <span className="text-emerald-700 font-semibold">Copied to clipboard!</span>
                </>
              ) : (
                <>
                  <Copy size={14} className="text-ink-muted" />
                  <span>{contactEmail}</span>
                </>
              )}
            </button>

            {/* GitHub Profile */}
            {profile.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border-[1.5px] border-ink bg-white px-4 py-2.5 font-mono text-xs font-medium text-ink shadow-sketch transition-all hover:-translate-y-0.5 hover:bg-paper-light hover:shadow-sketch-lg sm:text-sm"
              >
                <Github size={15} />
                <span>GitHub</span>
              </a>
            )}

            {/* LinkedIn */}
            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border-[1.5px] border-ink bg-white px-4 py-2.5 font-mono text-xs font-medium text-ink shadow-sketch transition-all hover:-translate-y-0.5 hover:bg-paper-light hover:shadow-sketch-lg sm:text-sm"
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
              </a>
            )}
          </div>

          {/* Doodle Crew Footer Interactive Stage: SENGHAP with animated characters & eye tracking */}
          <div className="relative z-10 mt-3 sm:mt-5 w-full max-w-4xl">
            <DoodleCrew wordmark="SENGHAP" className="dcf-embedded" />
          </div>
        </motion.div>

        {/* Bottom Bar: Copyright, Heartbeat Stamp, and Back to Top */}
        <div className="relative z-20 flex flex-col items-center justify-between gap-4 border-t border-pencil bg-white/60 px-6 py-5 backdrop-blur-sm sm:flex-row sm:px-12">
          {/* Left copyright */}
          <div className="order-2 flex items-center gap-2 font-mono text-[11px] text-ink-muted sm:order-1 sm:text-xs">
            <DoodleStar size={14} stroke="#5967A8" />
            <span>&copy; 2026 {profile.name}. Designed on paper, shipped with code.</span>
          </div>

          {/* Center Heartbeat Stamp Pill */}
          <div className="order-1 flex items-center gap-2 rounded-full border border-ink bg-white px-4 py-1.5 font-mono text-xs text-ink shadow-[1.5px_1.5px_0px_#20201F] sm:order-2">
            <span>Crafted with</span>
            <span className="animate-footer-heartbeat text-sm text-rose-600">❤</span>
            <span>by</span>
            <span className="font-semibold text-ink">{profile.name}</span>
          </div>

          {/* Right Back to Top Button */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group order-3 grid h-9 w-9 place-items-center rounded-full border border-ink bg-white text-ink shadow-[1.5px_1.5px_0px_#20201F] transition-all hover:bg-paper-light hover:-translate-y-0.5 hover:shadow-sketch focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-sketch"
          >
            <ArrowUp
              size={15}
              className="transition-transform group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </footer>
    </div>
  );
}
