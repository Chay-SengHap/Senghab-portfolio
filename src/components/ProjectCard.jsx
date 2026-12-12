import { ArrowUpRight, Box, Code2, Github, ScanText } from 'lucide-react';
import {
  SiExpress,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiSharp,
  SiTailwindcss,
  SiUnity,
} from 'react-icons/si';

const TECH_ICON_MAP = {
  React: { Icon: SiReact, color: '#087EA4' },
  Express: { Icon: SiExpress, color: '#20201F' },
  PostgreSQL: { Icon: SiPostgresql, color: '#336791' },
  OCR: { Icon: ScanText, color: '#5967A8' },
  Unity: { Icon: SiUnity, color: '#20201F' },
  'C#': { Icon: SiSharp, color: '#512BD4' },
  '3D Physics': { Icon: Box, color: '#5967A8' },
  'Node.js': { Icon: SiNodedotjs, color: '#339933' },
  'Google AI Studio': { Icon: SiGooglegemini, color: '#4285F4' },
  HTML: { Icon: SiHtml5, color: '#E34F26' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: '#06B6D4' },
  JavaScript: { Icon: SiJavascript, color: '#D4A017' },
};

export default function ProjectCard({ project, index = 0 }) {
  const numberLabel = String(index + 1).padStart(2, '0');
  const isFeatured = Boolean(project.featured);

  return (
    <article
      id={project.id}
      data-cursor="View ↗"
      className={`group relative flex h-full w-full flex-col justify-between rounded-2xl border-[1.5px] border-ink bg-white p-6 shadow-sketch transition-all duration-200 hover:-translate-y-1 hover:shadow-sketch-hover sm:p-7 scroll-mt-24 ${
        isFeatured ? 'ring-1 ring-indigo-sketch/15' : ''
      }`}
    >
      <div>
        {/* Top Meta Row — single line, never squishes */}
        <div className="flex items-center justify-between gap-3 border-b border-pencil pb-3.5">
          <div className="flex min-w-0 items-center gap-2">
            <span className="font-mono text-[11px] font-semibold text-indigo-sketch">
              {numberLabel}
            </span>
            <span aria-hidden="true" className="text-pencil-dark">
              /
            </span>
            <span className="truncate font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted">
              {project.eyebrow}
            </span>
          </div>

          {project.doodleTag && (
            <span
              className={`shrink-0 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wide ${
                isFeatured
                  ? 'border-indigo-sketch/40 bg-indigo-tint text-indigo-deep'
                  : 'border-pencil bg-paper-light text-ink-muted'
              }`}
            >
              {project.doodleTag.replace(/^[^\w\s★]+\s*/, '')}
            </span>
          )}
        </div>

        {/* Title & Summary */}
        <div className="mt-5">
          <h3 className="font-serif text-xl font-semibold tracking-tight text-ink transition-colors duration-150 group-hover:text-indigo-sketch sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
            {project.description}
          </p>
        </div>

        {/* Tech Stack Tags with Brand Logos */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => {
            const entry = TECH_ICON_MAP[tech] || { Icon: Code2, color: '#545450' };
            const TechIcon = entry.Icon;
            return (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 rounded-md border border-pencil bg-paper-light px-2.5 py-1 font-mono text-[11px] text-ink-muted transition-colors group-hover:border-pencil-dark group-hover:text-ink"
              >
                <TechIcon
                  size={12}
                  aria-hidden="true"
                  style={{ color: entry.color }}
                  className="shrink-0"
                />
                <span>{tech}</span>
              </span>
            );
          })}
        </div>
      </div>

      {/* Bottom Action Footer */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-pencil pt-4">
        <div className="flex items-center gap-2.5">
          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-white px-3.5 py-1.5 text-xs font-medium text-ink shadow-[1.5px_1.5px_0px_#20201F] transition-all duration-150 hover:-translate-y-0.5 hover:border-indigo-sketch hover:bg-indigo-tint hover:shadow-[2px_2px_0px_#5967A8]"
            >
              <Github size={13} />
              <span>Source Code</span>
              <ArrowUpRight size={12} className="text-ink-muted" />
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-indigo-sketch px-3.5 py-1.5 text-xs font-medium text-white shadow-[1.5px_1.5px_0px_#20201F] transition-all duration-150 hover:-translate-y-0.5 hover:bg-indigo-deep"
            >
              <span>Live Demo</span>
              <ArrowUpRight size={12} />
            </a>
          )}
        </div>

        <span className="font-hand text-base text-ink-faint">
          {isFeatured ? 'featured work' : 'github repo'}
        </span>
      </div>
    </article>
  );
}
