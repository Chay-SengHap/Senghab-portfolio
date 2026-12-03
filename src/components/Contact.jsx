import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MessageSquare } from 'lucide-react';
import { profile } from '../data/projects';
import { fadeUp, viewportReveal } from '../utils/motion';
import { DoodleArrow, DoodleCoffee, DoodleUnderline } from './Doodles';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const contactEmail = profile.email || 'chay.senghap.dev@gmail.com';

  const copyEmail = () => {
    navigator.clipboard.writeText(contactEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section id="contact" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-5xl">
        {/* Main Contact Folio Card */}
        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.1, margin: '0px 0px 60px 0px' }}
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          className="relative overflow-hidden rounded-3xl border-[1.5px] border-ink bg-white p-7 shadow-sketch-lg sm:p-12"
        >
          {/* Coffee mug doodle in the top-right corner */}
          <div className="absolute right-6 top-6 hidden sm:block">
            <DoodleCoffee size={36} />
          </div>

          <div className="max-w-2xl">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-indigo-sketch">
              <MessageSquare size={14} />
              <span>06 / Let&apos;s Connect</span>
            </div>

            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-5xl">
              Have an idea or need a{' '}
              <span className="relative inline-block">
                builder?
                <span className="absolute -bottom-2 left-0 w-full">
                  <DoodleUnderline width="100%" stroke="#5967A8" />
                </span>
              </span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
              I am currently open to full-stack engineering roles, ambitious contract builds, and meaningful open-source collaborations. Let&apos;s discuss how we can build something purposeful together.
            </p>
          </div>

          {/* Contact Actions Grid */}
          <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            {/* Primary Email CTA */}
            <a
              href={`mailto:${contactEmail}`}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-[1.5px] border-ink bg-indigo-sketch px-6 text-sm font-medium text-white shadow-sketch transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sketch-md"
            >
              <Mail size={16} />
              <span>Send me an email</span>
              <ArrowUpRight size={15} />
            </a>

            {/* Copy Email Button */}
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-[1.5px] border-ink bg-paper-light px-5 text-sm font-mono text-ink shadow-sketch transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-sketch-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-sketch"
            >
              {copied ? (
                <>
                  <Check size={15} className="text-emerald-600" />
                  <span className="text-emerald-700">Copied to clipboard!</span>
                </>
              ) : (
                <>
                  <Copy size={15} />
                  <span>{contactEmail}</span>
                </>
              )}
            </button>
          </div>

          {/* Social Links & Hand-Drawn Arrow */}
          <div className="mt-12 flex flex-col justify-between gap-6 border-t border-pencil pt-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 font-hand text-lg text-ink-muted">
              <span>Or find my code and profile here</span>
              <DoodleArrow width={34} height={20} stroke="#5967A8" />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {profile.githubUrl && (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-ink bg-white px-3.5 py-2 font-mono text-xs font-medium text-ink shadow-[1.5px_1.5px_0px_#20201F] transition hover:bg-paper-light"
                >
                  <Github size={14} />
                  <span>GitHub</span>
                </a>
              )}

              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-ink bg-white px-3.5 py-2 font-mono text-xs font-medium text-ink shadow-[1.5px_1.5px_0px_#20201F] transition hover:bg-paper-light"
                >
                  <Linkedin size={14} />
                  <span>LinkedIn</span>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
