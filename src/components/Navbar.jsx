import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Terminal, X } from 'lucide-react';
import { useLenis } from 'lenis/react';
import { profile } from '../data/projects';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Journey', href: '#journey' },
  { label: 'Terminal', href: '#terminal' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const lenis = useLenis();

  const scrollToContact = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setActiveSection('#contact');
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      // Position #contact right below the navbar (~56px) so <main>'s curved
      // paper edge lifts completely above the marquee ribbon without covering the running letters
      const targetScroll = Math.max(0, contactEl.offsetTop - 56);
      if (lenis) {
        lenis.scrollTo(targetScroll, { duration: 1.2 });
      } else {
        window.scrollTo({
          top: targetScroll,
          behavior: 'smooth',
        });
      }
    }
    setMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      for (const link of links) {
        const el = document.querySelector(link.href);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.href);
            return;
          }
        }
      }
      if (window.scrollY < 200) setActiveSection('');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-5xl items-center justify-between rounded-full border-[1.5px] border-ink bg-[#FAF9F6]/95 px-4 py-2.5 shadow-sketch backdrop-blur-md sm:px-6"
      >
        {/* Brand / Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-sketch focus-visible:ring-offset-2"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full border-[1.5px] border-ink bg-white font-mono text-xs font-bold text-ink shadow-[1.5px_1.5px_0px_#20201F] transition-transform group-hover:rotate-6">
            CS
          </span>
          <div className="flex flex-col">
            <span className="font-serif text-base font-semibold tracking-tight text-ink">
              {profile.name}
            </span>
            <span className="hidden sm:inline font-mono text-[9px] uppercase tracking-wider text-ink-muted">
              Designer & Developer
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const isActive = activeSection === link.href;
            const isContact = link.href === '#contact';
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={isContact ? scrollToContact : undefined}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-sketch ${
                  isActive
                    ? 'border border-ink bg-white text-ink shadow-[1.5px_1.5px_0px_#20201F]'
                    : 'text-ink-muted hover:text-ink hover:bg-paper-dark/60'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {/* Right Action / Availability */}
        <div className="flex items-center gap-2.5">
          <a
            href="#terminal"
            className="hidden lg:inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-white px-3 py-1.5 text-xs font-mono font-medium text-ink shadow-[1.5px_1.5px_0px_#20201F] transition hover:bg-indigo-tint hover:border-indigo-sketch"
          >
            <Terminal size={12} className="text-indigo-sketch" />
            <span>terminal</span>
          </a>

          <a
            href="#contact"
            onClick={scrollToContact}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-indigo-sketch px-4 py-1.5 text-xs font-medium text-white shadow-[2px_2px_0px_#20201F] transition hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_#20201F]"
          >
            Let&apos;s talk <ArrowUpRight size={13} />
          </a>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="grid h-9 w-9 place-items-center rounded-full border-[1.5px] border-ink bg-white text-ink shadow-[1.5px_1.5px_0px_#20201F] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-sketch"
          >
            {menuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.16 }}
              className="absolute left-0 right-0 top-[calc(100%+10px)] rounded-2xl border-[1.5px] border-ink bg-[#FAF9F6] p-3 shadow-sketch-md md:hidden"
            >
              <div className="space-y-1">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={link.href === '#contact' ? scrollToContact : closeMenu}
                    className="block rounded-xl px-4 py-2.5 text-sm font-medium text-ink transition hover:bg-paper-dark"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <div className="mt-3 border-t border-pencil pt-2">
                <a
                  href="#contact"
                  onClick={scrollToContact}
                  className="flex items-center justify-between rounded-xl border border-ink bg-indigo-sketch px-4 py-2.5 text-sm font-medium text-white shadow-[2px_2px_0px_#20201F]"
                >
                  Let&apos;s talk <ArrowUpRight size={15} />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
