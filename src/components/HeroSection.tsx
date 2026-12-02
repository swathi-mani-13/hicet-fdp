import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Calendar, Clock, ShieldCheck, Sparkles } from 'lucide-react';
import { ACCREDITATIONS, PROGRAMME_INFO } from '../data/fdpData';
import { CINEMATIC_EASE, MaskedReveal, StaggeredWords } from './MotionPrimitives';

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Camera-like depth: subtle background zoom & vertical drift on scroll
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.15]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const foregroundY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const foregroundOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.2]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#0B1120] pt-24 pb-10 sm:pt-28 sm:pb-12"
    >
      {/* Primary Background: Original HICET Campus Photograph with Cinematic Zoom & Parallax */}
      <motion.div
        style={prefersReduced ? undefined : { scale: bgScale, y: bgY }}
        initial={prefersReduced ? false : { scale: 1.12, opacity: 0.7 }}
        animate={{ scale: 1.03, opacity: 1 }}
        transition={{ duration: 1.5, ease: CINEMATIC_EASE }}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <img
          src={PROGRAMME_INFO.campusImage}
          alt="Hindusthan College of Engineering and Technology Campus, Coimbatore"
          className="h-full w-full object-cover object-[58%_38%] sm:object-center"
          fetchPriority="high"
        />
      </motion.div>

      {/* Carefully balanced gradient scrims: preserve building visibility while ensuring sharp text contrast */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(102deg, rgba(11,17,32,0.92) 0%, rgba(11,17,32,0.78) 44%, rgba(11,17,32,0.42) 74%, rgba(11,17,32,0.52) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(180deg, rgba(11,17,32,0.65) 0%, rgba(11,17,32,0.08) 38%, rgba(11,17,32,0.48) 76%, rgba(11,17,32,0.94) 100%)',
        }}
        aria-hidden="true"
      />
      {/* Subtle warm golden-red atmospheric rim inspired by the poster */}
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 z-[1] h-96 w-96 rounded-full opacity-25 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #FFD629 0%, #FF8A00 45%, #FF263B 85%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Main Hero Foreground Content */}
      <motion.div
        style={prefersReduced ? undefined : { y: foregroundY, opacity: foregroundOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-8 py-8"
      >
        <div className="max-w-4xl">
          {/* Institution Identity Lockup with Official HICET Logo */}
          <MaskedReveal immediate delay={0.05}>
            <div className="inline-flex flex-wrap items-center gap-3.5 rounded-2xl border border-white/15 bg-[#0B1120]/70 px-4 py-2.5 shadow-lg">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-white p-1 shadow-sm">
                <img
                  src={PROGRAMME_INFO.logoImage}
                  alt="Official HICET Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold tracking-tight text-white sm:text-base">
                  {PROGRAMME_INFO.institution}
                </p>
                <p className="text-xs font-medium text-amber-200/90">
                  ({PROGRAMME_INFO.institutionStatus}) &bull; {PROGRAMME_INFO.location}
                </p>
              </div>
            </div>
          </MaskedReveal>

          {/* Sponsor & Department Badges */}
          <MaskedReveal immediate delay={0.16} className="mt-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-spectrum px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#0B1120] shadow-[0_6px_24px_rgba(255,138,0,0.35)]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {PROGRAMME_INFO.sponsorWording}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFD629]/45 bg-[#0B1120]/75 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#FFF044]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#FF8A00]" aria-hidden="true" />
                {PROGRAMME_INFO.levelTitle}
              </span>
            </div>
          </MaskedReveal>

          {/* Organising Department */}
          <MaskedReveal immediate delay={0.24} className="mt-5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-amber-200 sm:text-sm">
              Organized by {PROGRAMME_INFO.department}
            </p>
          </MaskedReveal>

          {/* Main Programme Title — Word-by-word masked reveal */}
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.1rem] lg:leading-[1.06]">
            <StaggeredWords
              text="Emerging Cyber Threats &"
              delayOffset={0.28}
              wordDelay={0.055}
              immediate
            />{' '}
            <span className="block sm:inline">
              <StaggeredWords
                text="Intelligent Security Solutions"
                className="text-spectrum-bright"
                delayOffset={0.48}
                wordDelay={0.055}
                immediate
              />
            </span>
          </h1>

          {/* Event Dates, Time & Registration Status */}
          <MaskedReveal immediate delay={0.68} className="mt-7">
            <div className="inline-flex flex-wrap items-center gap-3 sm:gap-5 rounded-2xl border border-white/15 bg-[#0B1120]/80 px-5 py-3.5 shadow-xl">
              <div className="flex items-center gap-2.5 text-white">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFD629]/15 text-[#FFF044] ring-1 ring-[#FFD629]/30">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-300">
                    Event Dates
                  </span>
                  <span className="text-sm font-bold sm:text-base">{PROGRAMME_INFO.dates}</span>
                </div>
              </div>

              <div className="hidden h-8 w-px bg-white/15 sm:block" aria-hidden="true" />

              <div className="flex items-center gap-2.5 text-white">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF8A00]/15 text-[#FF8A00] ring-1 ring-[#FF8A00]/30">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-300">
                    Session Time
                  </span>
                  <span className="text-sm font-bold sm:text-base">{PROGRAMME_INFO.time}</span>
                </div>
              </div>

              <div className="hidden h-8 w-px bg-white/15 sm:block" aria-hidden="true" />

              <div className="flex items-center gap-2">
                <span className="rounded-lg border border-[#FF263B]/40 bg-[#FF263B]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FFD629]">
                  {PROGRAMME_INFO.registrationFee}
                </span>
              </div>
            </div>
          </MaskedReveal>

          {/* Hero CTAs */}
          <MaskedReveal immediate delay={0.82} className="mt-8">
            <div className="flex flex-wrap items-center gap-4">
              <motion.button
                type="button"
                onClick={() => scrollToSection('registration')}
                whileHover={prefersReduced ? undefined : { y: -2, scale: 1.015 }}
                whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                transition={{ duration: 0.25, ease: CINEMATIC_EASE }}
                className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-spectrum px-7 py-3.5 text-sm font-extrabold uppercase tracking-wider text-[#0B1120] shadow-[0_12px_32px_rgba(255,138,0,0.38)] transition-shadow hover:shadow-[0_16px_40px_rgba(255,38,59,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF044] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120] cursor-pointer"
              >
                <span>Register</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => scrollToSection('about')}
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                transition={{ duration: 0.25, ease: CINEMATIC_EASE }}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#0B1120]/65 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:border-[#FFD629] hover:bg-[#0B1120]/90 hover:text-[#FFF044] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD629] cursor-pointer"
              >
                <span>Explore</span>
              </motion.button>
            </div>
          </MaskedReveal>
        </div>
      </motion.div>

      {/* Bottom Institutional Accreditations Bar (Verified from Official Poster) */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.92, ease: CINEMATIC_EASE }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-2 gap-2.5 rounded-2xl border border-white/15 bg-[#0B1120]/82 p-3.5 sm:grid-cols-3 lg:grid-cols-6">
          {ACCREDITATIONS.map((item) => (
            <div
              key={item.badge}
              className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-left"
            >
              <span className="block text-xs font-extrabold tracking-wide text-[#FFD629]">
                {item.badge}
              </span>
              <span className="mt-0.5 block text-[11px] leading-snug text-slate-300">
                {item.detail}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
