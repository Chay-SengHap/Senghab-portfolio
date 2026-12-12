import { useMemo, useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CornerDownLeft, Terminal, Trash2 } from 'lucide-react';
import { profile, projects, skillsCategories } from '../data/projects';
import { DoodleTape } from './Doodles';

const commandsData = {
  help: [
    'Available commands in Chay’s Terminal:',
    '  about     → Learn about Chay SengHap and full-stack focus',
    '  projects  → Summary of flagship and selected projects',
    '  skills    → Core technologies, languages, and frameworks',
    '  journey   → Study journey, CADT computer science, and milestones',
    '  contact   → Reach out directly via email or social links',
    '  clear     → Reset and clear terminal screen',
  ],
  about: [
    `Name:        ${profile.name}`,
    `Role:        ${profile.role}`,
    `Status:      ${profile.availability}`,
    `Specialty:   Full-stack web engineering & clean interface craft`,
    `Philosophy:  "Code is like drafting: clear lines make sturdy structures."`,
  ],
  projects: [
    'Featured Projects:',
    ...projects.map((p, i) => `  [${i + 1}] ${p.title} (${p.technologies.slice(0, 3).join(', ')})`),
    'Type "contact" if you would like to discuss a custom build.',
  ],
  skills: [
    'Engineering Stack Overview:',
    ...skillsCategories.map(
      (c) => `  • ${c.category.padEnd(22)} : ${c.skills.slice(0, 4).join(', ')}`
    ),
  ],
  journey: [
    'Study Journey & Academic Foundations:',
    '  • CADT (Cambodia Academy of Digital Technologies) — Bachelor of Computer Science [Present]',
    '  • Preah Yukunthor High School — Graduated with Honors [2022 - 2024]',
    '  • Self-Learning: freeCodeCamp, Coursera UI/UX, Adobe Creative Suite',
    '  • Future Goals: Master’s in Software Engineering & Scalable SaaS Platforms',
    '  • Metrics: 10+ Online Courses | 8+ Certificates | 1+ Years Coding | ∞ Learning Mode',
  ],
  education: [
    'Study Journey & Academic Foundations:',
    '  • CADT (Cambodia Academy of Digital Technologies) — Bachelor of Computer Science [Present]',
    '  • Preah Yukunthor High School — Graduated with Honors [2022 - 2024]',
    '  • Self-Learning: freeCodeCamp, Coursera UI/UX, Adobe Creative Suite',
    '  • Future Goals: Master’s in Software Engineering & Scalable SaaS Platforms',
    '  • Metrics: 10+ Online Courses | 8+ Certificates | 1+ Years Coding | ∞ Learning Mode',
  ],
  contact: [
    'Get in Touch with Chay:',
    profile.email ? `  Email:    ${profile.email}` : '  Email:    Available upon inquiry (use form below)',
    `  GitHub:   ${profile.githubUrl}`,
    `  LinkedIn: ${profile.linkedinUrl}`,
    `  Status:   Open to full-time roles & engineering collaborations`,
  ],
};

const initialHistory = [
  { type: 'system', text: 'Chay SengHap [v1.0.0-doodle] — Interactive Developer Terminal' },
  { type: 'system', text: 'Type "help" or click any shortcut chip below to explore.' },
];

export default function TerminalCard({ standalone = false }) {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState(initialHistory);
  const scrollRef = useRef(null);

  // Auto-scroll terminal when output grows
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const output = useMemo(() => history.slice(-24), [history]);

  function executeCommand(rawCommand) {
    const cmd = rawCommand.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      setInputVal('');
      return;
    }

    const commandEntry = { type: 'command', text: `chay@sketchbook:~$ ${cmd}` };

    if (commandsData[cmd]) {
      const responseEntries = commandsData[cmd].map((line) => ({
        type: 'response',
        text: line,
      }));
      setHistory((prev) => [...prev, commandEntry, ...responseEntries]);
    } else {
      setHistory((prev) => [
        ...prev,
        commandEntry,
        {
          type: 'error',
          text: `Command not found: "${cmd}". Type "help" to see available commands.`,
        },
      ]);
    }

    setInputVal('');
  }

  function handleSubmit(e) {
    e.preventDefault();
    executeCommand(inputVal);
  }

  return (
    <section
      id="terminal"
      className={standalone ? 'scroll-mt-24' : 'scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24'}
    >
      <div className="mx-auto max-w-5xl">
        {/* Terminal Notebook Container with Spring Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={standalone ? { opacity: 1, y: 0, scale: 1 } : undefined}
          whileInView={standalone ? undefined : { opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.1, margin: '0px 0px 60px 0px' }}
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          className="relative rounded-2xl border-[1.5px] border-ink bg-white p-5 shadow-sketch-lg sm:p-8"
        >
          {/* Top Tape Accent */}
          <div className="absolute -top-3 left-12">
            <DoodleTape width={100} rotation="1deg" />
          </div>

          {/* Section heading within terminal card */}
          <div className="mb-6 flex flex-col justify-between gap-4 border-b border-pencil pb-5 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-indigo-sketch">
                <Terminal size={14} />
                <span>05 / Interactive Console</span>
              </div>
              <h2 className="mt-1 font-serif text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                The Sketchbook Terminal
              </h2>
            </div>

            {/* Clickable shortcut chips */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-[11px] text-ink-muted mr-1">Quick run:</span>
              {['help', 'about', 'projects', 'skills', 'journey', 'contact'].map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => executeCommand(cmd)}
                  className="rounded-md border border-ink bg-paper px-2 py-1 font-mono text-xs text-ink shadow-[1px_1px_0px_#20201F] transition hover:bg-indigo-tint hover:border-indigo-sketch hover:text-indigo-sketch focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-sketch"
                >
                  {cmd}
                </button>
              ))}
              <button
                type="button"
                onClick={() => executeCommand('clear')}
                title="Clear output"
                className="rounded-md border border-ink bg-paper p-1 text-ink shadow-[1px_1px_0px_#20201F] hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-sketch"
              >
                <Trash2 size={13} />
              </button>
            </div>
          </div>

          {/* Actual Terminal Window */}
          <div className="overflow-hidden rounded-xl border-[1.5px] border-ink bg-[#1C1C1E] text-[#F5F3EE] shadow-[3px_3px_0px_#20201F]">
            {/* Window bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#2C2C2E] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
              </div>
              <span className="font-mono text-xs text-zinc-400">
                chay@sketchbook: ~ (zsh)
              </span>
              <span className="font-mono text-[10px] text-zinc-500">utf-8</span>
            </div>

            {/* Terminal Screen output */}
            <div
              ref={scrollRef}
              role="log"
              aria-live="polite"
              aria-label="Terminal output log"
              className="h-64 overflow-y-auto p-4 font-mono text-xs leading-6 sm:h-72 sm:text-[13px]"
            >
              {output.map((line, index) => (
                <div
                  key={`${line.text}-${index}`}
                  className={`whitespace-pre-wrap ${
                    line.type === 'command'
                      ? 'font-semibold text-emerald-400'
                      : line.type === 'error'
                      ? 'text-rose-400'
                      : line.type === 'system'
                      ? 'text-indigo-300'
                      : 'text-zinc-300'
                  }`}
                >
                  {line.text}
                </div>
              ))}
              {history.length === 0 && (
                <div className="text-zinc-500">
                  Terminal screen cleared. Type &ldquo;help&rdquo; to start again.
                </div>
              )}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/10 bg-[#161618] px-4 py-2.5"
            >
              <span className="font-mono text-xs font-bold text-emerald-400 sm:text-sm">
                chay@sketchbook:~$
              </span>
              <label htmlFor="terminal-input" className="sr-only">
                Enter terminal command
              </label>
              <input
                id="terminal-input"
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="type 'help', 'about', 'skills'..."
                autoComplete="off"
                spellCheck="false"
                className="flex-1 bg-transparent font-mono text-xs text-white placeholder-zinc-500 outline-none sm:text-sm focus:ring-0"
              />
              <button
                type="submit"
                aria-label="Submit command"
                className="grid h-7 w-7 place-items-center rounded border border-white/20 bg-white/10 text-zinc-300 transition hover:bg-emerald-500 hover:text-black focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
              >
                <CornerDownLeft size={13} />
              </button>
            </form>
          </div>

          {/* Micro annotation */}
          <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-ink-muted">
            <span>Simulated sandbox • Safe client-side parser</span>
            <span className="font-hand text-sm text-indigo-sketch">
              try keyboard commands!
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
