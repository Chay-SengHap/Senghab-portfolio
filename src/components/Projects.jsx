import { useScrollReveal } from '../utils/motion';
import { motion } from 'framer-motion';
import { Layers } from 'lucide-react';
import ProjectCard from './ProjectCard';
import PosterGallery from './PosterGallery';
import { projects } from '../data/projects';

export default function Projects() {
  const reveal = useScrollReveal();

  return (
    <section id="projects" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-5xl">
        {/* Section Heading */}
        <motion.div
          {...reveal()}
          className="mb-10 max-w-2xl sm:mb-12"
        >
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-indigo-sketch">
            <Layers size={14} />
            <span>02 / Selected Works</span>
          </div>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            Real Projects &amp; Engineered Systems
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            A curated selection of full-stack applications, AI research, and interactive systems from my GitHub.
          </p>
        </motion.div>

        {/* Clean Responsive 2x2 Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              {...reveal((idx % 2) * 0.08)}
              className="flex"
            >
              <ProjectCard project={project} index={idx} />
            </motion.div>
          ))}
        </div>

        {/* Visual Design & Poster Showcase */}
        <motion.div {...reveal()}>
          <PosterGallery />
        </motion.div>
      </div>
    </section>
  );
}
