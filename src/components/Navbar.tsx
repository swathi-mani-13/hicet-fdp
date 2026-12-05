import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROGRAMME_INFO } from '../data/fdpData';
import { CINEMATIC_EASE } from './MotionPrimitives';

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.05, 0.2, 0.45],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Scroll progress spectrum bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[3px] w-full origin-left bg-spectrum-horizontal"
        aria-hidden="true"
      />

      <nav
        aria-label="Primary Navigation"
        className={`transition-colors duration-300 ${
          scrolled
            ? 'bg-[#FFFDF5]/95 border-b border-amber-200/80 shadow-[0_8px_30px_rgba(11,17,32,0.08)]'
            : 'bg-[#0B1120]/55 border-b border-white/10'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate('home');
            }}
            className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00] rounded-lg pr-2 min-w-0"
          >
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <div className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 overflow-hidden rounded-lg bg-white p-0.5 shadow-sm ring-1 ring-black/10 transition-transform duration-300 group-hover:scale-105">
                <img
                  src={PROGRAMME_INFO.logoImage}
                  alt="Hindusthan College of Engineering and Technology Official Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="flex h-9 sm:h-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-0.5 shadow-sm ring-1 ring-black/10 transition-transform duration-300 group-hover:scale-105">
                <img
                  src={PROGRAMME_INFO.aicteLogoImage}
                  alt="All India Council for Technical Education (AICTE) Official Logo"
                  className="h-full w-auto object-contain"
                />
              </div>
            </div>
            <div className="leading-tight min-w-0">
              <span
                className={`block text-sm font-bold tracking-tight transition-colors ${
                  scrolled ? 'text-[#0B1120]' : 'text-white'
                }`}
              >
                HICET &bull; AIML
              </span>
              <span
                className={`block text-[11px] font-medium tracking-wide transition-colors ${
                  scrolled ? 'text-slate-600' : 'text-amber-200'
                }`}
              >
                {PROGRAMME_INFO.sponsorWording}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(item.id);
                  }}
                  className={`relative px-3.5 py-2 text-sm font-semibold transition-colors rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00] ${
                    scrolled
                      ? isActive
                        ? 'text-[#0B1120]'
                        : 'text-slate-600 hover:text-[#0B1120]'
                      : isActive
                        ? 'text-[#FFF044]'
                        : 'text-slate-200 hover:text-white'
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={{ duration: 0.35, ease: CINEMATIC_EASE }}
                      className={`absolute inset-x-3 bottom-1 h-[2.5px] rounded-full ${
                        scrolled ? 'bg-spectrum-horizontal' : 'bg-[#FFF044]'
                      }`}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`lg:hidden inline-flex items-center justify-center rounded-xl p-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00] ${
              scrolled
                ? 'text-[#0B1120] hover:bg-amber-100/70'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: CINEMATIC_EASE }}
              className={`lg:hidden overflow-hidden border-t ${
                scrolled
                  ? 'bg-[#FFFDF5] border-amber-200/70'
                  : 'bg-[#0B1120]/95 border-white/10'
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 py-3 space-y-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigate(item.id);
                      }}
                      className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                        scrolled
                          ? isActive
                            ? 'bg-amber-100/80 text-[#0B1120]'
                            : 'text-slate-700 hover:bg-amber-50'
                          : isActive
                            ? 'bg-white/15 text-[#FFF044]'
                            : 'text-slate-200 hover:bg-white/10'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-spectrum" aria-hidden="true" />
                      )}
                    </a>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
