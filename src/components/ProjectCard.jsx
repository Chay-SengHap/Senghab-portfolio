import { motion } from 'framer-motion';
import { ArrowUpRight, Github, FolderGit2 } from 'lucide-react';
import { DoodleStar } from './Doodles';

export default function ProjectCard({ project, featured = false }) {
  return (
    <article
      id={project.id}
      data-cursor="View ↗"
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border-[1.5px] border-ink bg-white p-6 shadow-sketch transition-all duration-200 hover:-translate-y-1 hover:shadow-sketch-lg sm:p-7 scroll-mt-28 ${featured ? 'lg:col-span-2' : ''
        }`}
    >
      {/* Top Header metadata */}
      <div>
        <div className="flex items-center justify-between gap-3 border-b border-pencil pb-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-sketch">
              {project.eyebrow}
            </span>
            {project.doodleTag && (
              <span className="rounded-full border border-ink bg-paper-dark px-2 py-0.5 font-hand text-sm font-medium text-ink">
                {project.doodleTag}
              </span>
            )}
          </div>
          <FolderGit2 size={16} className="text-ink-muted group-hover:text-indigo-sketch" />
        </div>

        {/* Title & Description */}
        <div className="mt-4">
          <h3
            className={`font-serif font-semibold tracking-tight text-ink ${featured ? 'text-2xl sm:text-3xl' : 'text-xl'
              }`}
          >
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
            {project.description}
          </p>
        </div>

        {/* Problem & Solution Callout if available */}
        {featured && project.problem && (
          <div className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-pencil bg-paper-light p-4 sm:grid-cols-2">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-bold">
                The Challenge
              </span>
              <p className="mt-1 text-xs leading-relaxed text-ink">{project.problem}</p>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-indigo-sketch font-bold">
                The Solution
              </span>
              <p className="mt-1 text-xs leading-relaxed text-ink">{project.solution}</p>
            </div>
          </div>
        )}

        {/* Hand-drawn Sketch Mockup frame for featured project */}
        {featured && (
          <div className="relative mt-6 overflow-hidden rounded-xl border-[1.5px] border-ink bg-paper-dark p-4 sm:p-6">
            {/* Window bar */}
            <div className="flex items-center justify-between border-b border-ink/20 pb-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full border border-ink bg-white" />
                <span className="h-2.5 w-2.5 rounded-full border border-ink bg-white" />
                <span className="h-2.5 w-2.5 rounded-full border border-ink bg-white" />
              </div>
              <span className="font-mono text-[10px] text-ink-muted">
                sketch_preview.svg
              </span>
              <DoodleStar size={16} stroke="#5967A8" />
            </div>

            {/* Sketched UI wireframe inside mockup */}
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="h-3 w-1/3 rounded-full border border-ink bg-white" />
                <div className="h-2.5 w-16 rounded-full border border-pencil bg-pencil" />
              </div>
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="h-16 rounded-lg border-[1.5px] border-dashed border-ink bg-white p-2">
                  <div className="h-2 w-12 rounded bg-indigo-sketch/30" />
                  <div className="mt-2 h-1.5 w-full rounded bg-pencil" />
                </div>
                <div className="h-16 rounded-lg border-[1.5px] border-dashed border-ink bg-white p-2">
                  <div className="h-2 w-14 rounded bg-indigo-sketch/30" />
                  <div className="mt-2 h-1.5 w-full rounded bg-pencil" />
                </div>
                <div className="h-16 rounded-lg border-[1.5px] border-dashed border-ink bg-white p-2">
                  <div className="h-2 w-10 rounded bg-indigo-sketch/30" />
                  <div className="mt-2 h-1.5 w-full rounded bg-pencil" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Technologies Tags */}
        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-ink bg-white px-2.5 py-1 font-mono text-[11px] text-ink shadow-[1px_1px_0px_#20201F]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Action links */}
      <div className="mt-7 flex items-center justify-between border-t border-pencil pt-4">
        <div className="flex items-center gap-2">
          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-ink bg-paper-light px-3 py-1.5 text-xs font-medium text-ink transition hover:bg-white hover:shadow-[1.5px_1.5px_0px_#20201F]"
            >
              <Github size={13} />
              <span>Repository</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              className="inline-flex items-center gap-1.5 rounded-lg border border-ink bg-indigo-sketch px-3 py-1.5 text-xs font-medium text-white transition hover:bg-indigo-sketch/90 hover:shadow-[1.5px_1.5px_0px_#20201F]"
            >
              <span>Live Demo</span>
              <ArrowUpRight size={13} />
            </a>
          )}
        </div>
        <span className="font-hand text-base text-ink-faint">case study</span>
      </div>
    </article>
  );
}
