import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Camera,
  ChevronDown,
  Cpu,
  Layers,
  Menu,
  Milestone,
  Terminal,
  X,
} from 'lucide-react';
import { useLenis } from 'lenis/react';
import { profile } from '../data/projects';

const portfolioItems = [
  { label: 'About Me', href: '#about', icon: BookOpen },
  { label: 'Projects & Posters', href: '#projects', icon: Layers },
  { label: 'Skills & Stack', href: '#skills', icon: Cpu },
  { label: 'Study Journey', href: '#journey', icon: Milestone },
];

const extraPages = [
  { label: 'Certificates', to: '/certificates', icon: Award },
  { label: 'Lifestyle', to: '/lifestyle', icon: Camera },
];

const NAV_SPRING = {
  type: 'spring',
  stiffness: 420,
  damping: 34,
  mass: 0.75,
};

const DROPDOWN_TRANSITION = {
  duration: 0.18,
  ease: [0.22, 1, 0.36, 1],
};

// Smooth quartic ease-out for crisp, responsive Lenis anchor scrolls
const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [activeSection, setActiveSection] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  const shouldReduceMotion = useReducedMotion();
  const scrollLockRef = useRef({ active: false, timer: null });
  const closeDropdownTimerRef = useRef(null);
  const navRef = useRef(null);
  const lenis = useLenis();

  const clearCloseTimer = () => {
    if (closeDropdownTimerRef.current) {
      clearTimeout(closeDropdownTimerRef.current);
      closeDropdownTimerRef.current = null;
    }
  };

  const handleDropdownEnter = (key) => {
    clearCloseTimer();
    setOpenDropdown(key);
  };

  const handleDropdownLeave = () => {
    clearCloseTimer();
    closeDropdownTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 130);
  };

  const releaseScrollLock = useCallback(() => {
    if (scrollLockRef.current.timer) {
      clearTimeout(scrollLockRef.current.timer);
      scrollLockRef.current.timer = null;
    }
    scrollLockRef.current.active = false;
  }, []);

  const updateActiveSection = useCallback(() => {
    const scrollY = window.scrollY;
    setIsScrolled(scrollY > 24);

    if (scrollLockRef.current.active || !isHomePage) return;

    const docHeight = document.documentElement.scrollHeight;
    const viewportHeight = window.innerHeight;

    if (scrollY + viewportHeight >= docHeight - 48) {
      setActiveSection('#contact');
      return;
    }

    const triggerLine = Math.min(viewportHeight * 0.3, 220);

    const firstEl = document.querySelector(portfolioItems[0].href);
    if (firstEl && firstEl.getBoundingClientRect().top > triggerLine) {
      setActiveSection('');
      return;
    }

    let current = '';
    for (const item of portfolioItems) {
      const el = document.querySelector(item.href);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerLine) {
        current = item.href;
      }
    }

    setActiveSection(current);
  }, [isHomePage]);

  useEffect(() => {
    updateActiveSection();

    if (lenis) {
      lenis.on('scroll', updateActiveSection);
    }

    const cancelLockOnUserInput = () => {
      if (scrollLockRef.current.active) {
        releaseScrollLock();
      }
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMenuOpen(false);
      }
    };

    const onPointerDownOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
        setMenuOpen(false);
      }
    };

    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    window.addEventListener('wheel', cancelLockOnUserInput, { passive: true });
    window.addEventListener('touchstart', cancelLockOnUserInput, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDownOutside);

    return () => {
      if (lenis) {
        lenis.off('scroll', updateActiveSection);
      }
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
      window.removeEventListener('wheel', cancelLockOnUserInput);
      window.removeEventListener('touchstart', cancelLockOnUserInput);
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDownOutside);
      releaseScrollLock();
      clearCloseTimer();
    };
  }, [lenis, updateActiveSection, releaseScrollLock]);

  const smoothScrollToElement = useCallback(
    (href) => {
      const isHomeAnchor = href === '#home';
      const targetEl = isHomeAnchor ? null : document.querySelector(href);
      if (!isHomeAnchor && !targetEl) return;

      setActiveSection(isHomeAnchor ? '' : href);

      releaseScrollLock();
      scrollLockRef.current.active = true;

      const docHeight = document.documentElement.scrollHeight;
      const maxScroll = Math.max(0, docHeight - window.innerHeight);

      let targetY = 0;
      if (!isHomeAnchor && targetEl) {
        const elementDocTop = targetEl.getBoundingClientRect().top + window.scrollY;
        if (href === '#contact') {
          targetY = Math.min(maxScroll, Math.max(0, elementDocTop - 56));
        } else {
          targetY = Math.min(maxScroll, Math.max(0, elementDocTop - 16));
        }
      }

      const distance = Math.abs(targetY - window.scrollY);
      const duration = shouldReduceMotion
        ? 0
        : Math.min(1.15, Math.max(0.65, distance / 1800));

      const finishScroll = () => {
        releaseScrollLock();
        updateActiveSection();
      };

      scrollLockRef.current.timer = setTimeout(
        finishScroll,
        Math.max(150, duration * 1000 + 140)
      );

      if (lenis) {
        lenis.scrollTo(targetY, {
          duration,
          easing: easeOutQuart,
          immediate: shouldReduceMotion,
          force: true,
          onComplete: finishScroll,
        });
      } else {
        window.scrollTo({
          top: targetY,
          behavior: shouldReduceMotion ? 'auto' : 'smooth',
        });
      }
    },
    [lenis, releaseScrollLock, shouldReduceMotion, updateActiveSection]
  );

  const scrollToHomeSection = useCallback(
    (href, e) => {
      if (e && e.preventDefault) e.preventDefault();
      setMenuOpen(false);
      setOpenDropdown(null);

      if (!isHomePage && href !== '#contact') {
        navigate('/');
        setTimeout(() => {
          smoothScrollToElement(href);
        }, 90);
        return;
      }

      smoothScrollToElement(href);

      if (isHomePage && window.history && window.history.replaceState) {
        window.history.replaceState(null, '', href);
      }
    },
    [isHomePage, navigate, smoothScrollToElement]
  );

  const activePortfolioItem = portfolioItems.find((i) => i.href === activeSection);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-5 sm:px-8">
      <nav
        ref={navRef}
        aria-label="Main navigation"
        className={`relative mx-auto flex w-full max-w-5xl items-center justify-between rounded-full border-[1.5px] border-ink px-4 py-2.5 backdrop-blur-md transition-[background-color,box-shadow] duration-300 sm:px-6 ${
          isScrolled
            ? 'bg-[#FAF9F6]/95 shadow-[3px_3px_0px_#20201F]'
            : 'bg-[#FAF9F6]/90 shadow-sketch'
        }`}
      >
        {/* Brand / Logo */}
        <a
          href="#home"
          onClick={(e) => scrollToHomeSection('#home', e)}
          className="group flex items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-sketch focus-visible:ring-offset-2"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full border-[1.5px] border-ink bg-white font-mono text-xs font-bold text-ink shadow-[1.5px_1.5px_0px_#20201F] transition-transform duration-200 group-hover:rotate-6">
            CS
          </span>
          <div className="flex flex-col">
            <span className="font-serif text-base font-semibold tracking-tight text-ink">
              {profile.name}
            </span>
            <span className="hidden sm:inline font-mono text-[9px] uppercase tracking-wider text-ink-muted">
              Designer &amp; Developer
            </span>
          </div>
        </a>

        {/* Desktop Center Nav: Portfolio (Dropdown) · Certificates · Lifestyle */}
        <LayoutGroup id="navbar-desktop">
          <div className="hidden items-center gap-1.5 md:flex">
            {/* 1. Portfolio Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleDropdownEnter('portfolio')}
              onMouseLeave={handleDropdownLeave}
            >
              <Link
                to="/"
                aria-expanded={openDropdown === 'portfolio'}
                aria-haspopup="true"
                onClick={(e) => {
                  if (!isHomePage) {
                    setOpenDropdown(null);
                    setMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'auto' });
                  } else {
                    e.preventDefault();
                    setOpenDropdown((prev) => (prev === 'portfolio' ? null : 'portfolio'));
                  }
                }}
                className={`relative z-0 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-sketch ${
                  isHomePage
                    ? 'text-ink'
                    : 'text-ink-muted hover:bg-paper-dark/65 hover:text-ink'
                }`}
              >
                {isHomePage && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    aria-hidden="true"
                    transition={shouldReduceMotion ? { duration: 0 } : NAV_SPRING}
                    className="pointer-events-none absolute inset-0 -z-10 rounded-full border-[1.5px] border-ink bg-white shadow-[1.5px_1.5px_0px_#20201F]"
                  />
                )}
                <span className="relative z-10">
                  Portfolio
                  {isHomePage && activePortfolioItem ? (
                    <span className="ml-1 font-mono text-[10px] text-indigo-sketch">
                      · {activePortfolioItem.label.split(' ')[0]}
                    </span>
                  ) : null}
                </span>
                <ChevronDown
                  size={13}
                  className={`relative z-10 transition-transform duration-200 ${
                    openDropdown === 'portfolio' ? 'rotate-180 text-indigo-sketch' : ''
                  }`}
                />
              </Link>

              <AnimatePresence>
                {openDropdown === 'portfolio' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.98 }}
                    transition={shouldReduceMotion ? { duration: 0 } : DROPDOWN_TRANSITION}
                    className="absolute left-0 top-[calc(100%+18px)] z-50 w-52 rounded-2xl border-[1.5px] border-ink bg-[#FAF9F6] p-1.5 shadow-sketch-md"
                  >
                    <div className="mb-1 border-b border-pencil/70 px-3 pb-1.5 pt-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink-faint">
                      Sections
                    </div>
                    <div className="space-y-0.5">
                      {portfolioItems.map((item) => {
                        const Icon = item.icon;
                        const isItemActive = isHomePage && activeSection === item.href;
                        return (
                          <a
                            key={item.href}
                            href={item.href}
                            onClick={(e) => scrollToHomeSection(item.href, e)}
                            className={`group flex items-center justify-between rounded-xl px-3 py-2 text-[13px] transition-all duration-150 ${
                              isItemActive
                                ? 'bg-indigo-tint/80 font-semibold text-indigo-deep'
                                : 'font-medium text-ink-muted hover:bg-paper-dark/70 hover:text-ink'
                            }`}
                          >
                            <span className="flex items-center gap-2.5 transition-transform duration-150 group-hover:translate-x-0.5">
                              <Icon
                                size={14}
                                className={
                                  isItemActive
                                    ? 'text-indigo-sketch'
                                    : 'text-ink-faint transition-colors group-hover:text-indigo-sketch'
                                }
                              />
                              <span>{item.label}</span>
                            </span>
                            {isItemActive && (
                              <span className="h-1.5 w-1.5 rounded-full bg-indigo-sketch" />
                            )}
                          </a>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 2 & 3. Separate Pages: Certificates & Lifestyle */}
            {extraPages.map((page) => {
              const isPageActive = location.pathname === page.to;
              return (
                <Link
                  key={page.to}
                  to={page.to}
                  aria-current={isPageActive ? 'page' : undefined}
                  onClick={() => {
                    setOpenDropdown(null);
                    setMenuOpen(false);
                  }}
                  className={`relative z-0 rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-sketch ${
                    isPageActive
                      ? 'text-ink'
                      : 'text-ink-muted hover:bg-paper-dark/65 hover:text-ink'
                  }`}
                >
                  {isPageActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      aria-hidden="true"
                      transition={shouldReduceMotion ? { duration: 0 } : NAV_SPRING}
                      className="pointer-events-none absolute inset-0 -z-10 rounded-full border-[1.5px] border-ink bg-white shadow-[1.5px_1.5px_0px_#20201F]"
                    />
                  )}
                  <span className="relative z-10">{page.label}</span>
                </Link>
              );
            })}
          </div>
        </LayoutGroup>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-2">
          <Link
            to="/terminal"
            aria-current={location.pathname === '/terminal' ? 'page' : undefined}
            onClick={() => {
              setOpenDropdown(null);
              setMenuOpen(false);
            }}
            className={`hidden lg:inline-flex items-center gap-1.5 rounded-full border-[1.5px] px-3 py-1.5 text-xs font-mono font-medium text-ink shadow-[1.5px_1.5px_0px_#20201F] transition duration-200 hover:bg-indigo-tint hover:border-indigo-sketch ${
              location.pathname === '/terminal'
                ? 'border-indigo-sketch bg-indigo-tint'
                : 'border-ink bg-white'
            }`}
          >
            <Terminal size={12} className="text-indigo-sketch" />
            <span>terminal</span>
          </Link>

          <a
            href="#contact"
            onClick={(e) => scrollToHomeSection('#contact', e)}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-indigo-sketch px-4 py-1.5 text-xs font-medium text-white shadow-[2px_2px_0px_#20201F] transition duration-200 hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_#20201F]"
          >
            Let&apos;s talk <ArrowUpRight size={13} />
          </a>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="grid h-9 w-9 place-items-center rounded-full border-[1.5px] border-ink bg-white text-ink shadow-[1.5px_1.5px_0px_#20201F] transition-transform duration-150 active:scale-95 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-sketch"
          >
            {menuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>

        {/* Mobile Grouped Dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={shouldReduceMotion ? { duration: 0 } : DROPDOWN_TRANSITION}
              className="absolute left-0 right-0 top-[calc(100%+10px)] rounded-2xl border-[1.5px] border-ink bg-[#FAF9F6] p-3.5 shadow-sketch-md md:hidden"
            >
              <div className="px-2 pb-1.5 font-mono text-[10px] uppercase tracking-widest text-ink-faint">
                Portfolio Sections
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {portfolioItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = isHomePage && activeSection === item.href;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => scrollToHomeSection(item.href, e)}
                      className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                        isActive
                          ? 'border-[1.5px] border-ink bg-white text-ink shadow-[1.5px_1.5px_0px_#20201F]'
                          : 'text-ink-muted hover:bg-paper-dark hover:text-ink'
                      }`}
                    >
                      <Icon size={13} className="text-indigo-sketch" />
                      <span>{item.label.split(' ')[0]}</span>
                    </a>
                  );
                })}
              </div>

              <div className="mt-3 border-t border-pencil pt-2.5">
                <div className="px-2 pb-1.5 font-mono text-[10px] uppercase tracking-widest text-ink-faint">
                  Pages
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {[...extraPages, { label: 'Terminal', to: '/terminal', icon: Terminal }].map(
                    (page) => {
                      const Icon = page.icon;
                      const isActive = location.pathname === page.to;
                      return (
                        <Link
                          key={page.to}
                          to={page.to}
                          onClick={() => setMenuOpen(false)}
                          className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                            isActive
                              ? 'border-[1.5px] border-ink bg-white text-ink shadow-[1.5px_1.5px_0px_#20201F]'
                              : 'text-ink-muted hover:bg-paper-dark hover:text-ink'
                          }`}
                        >
                          <Icon size={13} className="text-indigo-sketch" />
                          <span>{page.label}</span>
                        </Link>
                      );
                    }
                  )}
                </div>
              </div>

              <div className="mt-3 border-t border-pencil pt-2.5">
                <a
                  href="#contact"
                  onClick={(e) => scrollToHomeSection('#contact', e)}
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
