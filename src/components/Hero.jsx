import { Github, Layers, Terminal } from 'lucide-react';
import { profile } from '../data/projects';
import MakerCard from './MakerCard';

const actionClass = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-[1.5px] border-ink px-4 text-sm font-medium shadow-sketch transition hover:-translate-y-0.5 hover:shadow-sketch-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-sketch focus-visible:ring-offset-2 motion-reduce:hover:translate-y-0 sm:px-5';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[min(50rem,100svh)] items-center px-5 pb-16 pt-28 sm:px-8 sm:pt-32"
    >
      <div className="mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div className="flex flex-col items-start">
          <p className="inline-flex items-center gap-2 rounded-full border border-ink bg-white px-3 py-1.5 font-mono text-xs text-ink shadow-sketch">
            <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
            {profile.availability}
          </p>

          <p className="mt-6 font-hand text-2xl font-semibold text-indigo-deep">
            Hi, I’m {profile.name}.
          </p>

          <h1 className="mt-2 font-serif text-[clamp(2.25rem,9vw,4.25rem)] font-medium leading-[0.98] tracking-[-0.045em] text-ink lg:text-[clamp(3.5rem,5.4vw,4.25rem)]">
            From pencil marks
            <br />
            to working code<span className="text-indigo-sketch">.</span>
          </h1>

          <p className="mt-5 max-w-[29rem] text-base leading-relaxed text-ink-muted sm:text-lg sm:leading-8">
            I’m a full-stack developer. I sketch interfaces and build the APIs and databases behind them.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#projects" className={`${actionClass} bg-ink text-white`}>
              <Layers size={16} aria-hidden="true" />
              Explore projects
            </a>
            <a href="#terminal" className={`${actionClass} bg-white text-ink hover:bg-indigo-tint`}>
              <Terminal size={16} className="text-indigo-sketch" aria-hidden="true" />
              Try the terminal
            </a>
          </div>

          <a
            href={profile.githubUrl}
            className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-sm text-sm font-medium text-ink-muted underline decoration-pencil-dark underline-offset-4 hover:text-indigo-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-sketch focus-visible:ring-offset-2"
          >
            <Github size={16} aria-hidden="true" />
            Find me on GitHub
          </a>
        </div>

        <MakerCard />
      </div>
    </section>
  );
}
