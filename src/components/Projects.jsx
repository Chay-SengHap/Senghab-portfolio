import { motion } from 'framer-motion';
import { Layers } from 'lucide-react';
import ProjectCard from './ProjectCard';
import { projects } from '../data/projects';
import { fadeUp, viewportReveal } from '../utils/motion';
import { DoodleArrow } from './Doodles';

const safeViewport = { once: true, amount: 0.05, margin: '0px 0px 80px 0px' };

export default function Projects() {
  const featuredProject = projects.find((p) => p.featured) || projects[0];
  const secondaryProjects = projects.filter((p) => p.id !== featuredProject?.id);

  return (
    <section id="projects" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-5xl">
        {/* Section Heading with Spring Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.1, margin: '0px 0px 60px 0px' }}
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          className="mb-12 max-w-2xl"
        >
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-indigo-sketch">
            <Layers size={14} />
            <span>02 / Selected Works</span>
          </div>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            Real Projects &amp; Engineered Systems
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            A curated selection of full-stack systems, developer tooling, and interactive experiments built with care.
          </p>
        </motion.div>

        {/* Deep-Dive Project Cards Grid with Directional Spring Reveals */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
          {featuredProject && (
            <motion.div
              initial={{ opacity: 0, y: 36, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1, margin: '0px 0px 60px 0px' }}
              transition={{ type: 'spring', stiffness: 200, damping: 22 }}
              className="lg:col-span-2"
            >
              <ProjectCard project={featuredProject} featured />
            </motion.div>
          )}

          {secondaryProjects.map((project, pIdx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 36, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1, margin: '0px 0px 60px 0px' }}
              transition={{ type: 'spring', stiffness: 200, damping: 22, delay: pIdx * 0.08 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>

        {/* Callout below projects */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={safeViewport}
          className="mt-10 flex flex-col items-center justify-between gap-4 rounded-xl border border-dashed border-ink bg-[#FAF9F6] p-5 text-center sm:flex-row sm:text-left"
        >
          <div className="flex items-center gap-3">
            <div className="font-hand text-xl text-indigo-sketch sm:text-2xl">
              More experiments in the terminal &gt;
            </div>
          </div>
          <a
            href="#terminal"
            className="inline-flex items-center gap-2 rounded-lg border border-ink bg-white px-4 py-2 font-mono text-xs font-medium text-ink shadow-[2px_2px_0px_#20201F] transition hover:bg-paper-light"
          >
            <span>Run `projects` in Terminal</span>
            <DoodleArrow width={28} height={16} stroke="#20201F" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
