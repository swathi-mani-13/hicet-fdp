import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Globe2, GraduationCap, Shield } from 'lucide-react';
import { ABOUT_CONTENT, PROGRAMME_INFO } from '../data/fdpData';
import { CINEMATIC_EASE, CinematicReveal, SectionHeader } from './MotionPrimitives';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const parallaxImgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const accentBarY = useTransform(scrollYProgress, [0, 1], ['24px', '-24px']);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FFFDF5] py-20 sm:py-28 border-t border-amber-200/70"
    >
      {/* Subtle Campus Backdrop Layer with Warm Cream Gradient Veil */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-[0.07]" aria-hidden="true">
        <img
          src={PROGRAMME_INFO.campusImage}
          alt=""
          className="h-full w-full object-cover object-center"
          loading="lazy"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-academic-grid opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,253,245,0.92) 0%, rgba(255,249,224,0.82) 50%, rgba(255,253,245,0.96) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Parallax Campus Frame + Verified Programme Highlights */}
          <div className="lg:col-span-5">
            <CinematicReveal xOffset={-28} yOffset={0}>
              <div className="relative">
                {/* Floating spectrum backplate */}
                <motion.div
                  style={prefersReduced ? undefined : { y: accentBarY }}
                  className="absolute -inset-3 rounded-[2rem] bg-spectrum opacity-20 blur-xl"
                  aria-hidden="true"
                />

                <div className="relative overflow-hidden rounded-3xl border border-amber-300/60 bg-white shadow-[0_24px_60px_rgba(11,17,32,0.12)]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#0B1120]">
                    <motion.img
                      style={prefersReduced ? undefined : { y: parallaxImgY, scale: 1.12 }}
                      src={PROGRAMME_INFO.campusImage}
                      alt="Hindusthan College of Engineering and Technology Aerial Campus View"
                      className="h-full w-full object-cover object-center"
                      loading="lazy"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/85 via-[#0B1120]/20 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                      <div>
                        <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#FFF044]">
                          Host Institution
                        </span>
                        <span className="block text-sm font-bold text-white">
                          HICET, Coimbatore
                        </span>
                      </div>
                      <div className="h-11 w-11 shrink-0 rounded-xl bg-white p-1 shadow-md">
                        <img
                          src={PROGRAMME_INFO.logoImage}
                          alt="HICET Emblem"
                          className="h-full w-full object-contain"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Verified Quick Facts Grid */}
                  <div className="grid grid-cols-2 divide-x divide-y divide-amber-200/70 bg-white">
                    <div className="p-4">
                      <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#B45309]">
                        <GraduationCap className="h-3.5 w-3.5 text-[#FF8A00]" aria-hidden="true" />
                        Sponsorship
                      </span>
                      <p className="mt-1 text-sm font-bold text-[#0B1120]">
                        {PROGRAMME_INFO.sponsorWording}
                      </p>
                    </div>
                    <div className="p-4">
                      <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#B45309]">
                        <Globe2 className="h-3.5 w-3.5 text-[#FF263B]" aria-hidden="true" />
                        Format &amp; Fee
                      </span>
                      <p className="mt-1 text-sm font-bold text-[#0B1120]">
                        {PROGRAMME_INFO.mode} &bull; Free
                      </p>
                    </div>
                    <div className="p-4 col-span-2">
                      <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#B45309]">
                        <Shield className="h-3.5 w-3.5 text-[#FF8A00]" aria-hidden="true" />
                        Organising Department
                      </span>
                      <p className="mt-1 text-sm font-bold text-[#0B1120]">
                        {PROGRAMME_INFO.department}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CinematicReveal>
          </div>

          {/* Right Column: Introduction, Purpose, Objectives */}
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow={ABOUT_CONTENT.eyebrow}
              title={ABOUT_CONTENT.heading}
            />

            <CinematicReveal delay={0.12} yOffset={22}>
              <p className="mt-6 text-base leading-relaxed text-slate-700 sm:text-[1.0625rem]">
                {ABOUT_CONTENT.introduction}
              </p>
            </CinematicReveal>

            <CinematicReveal delay={0.18} yOffset={22}>
              <div className="mt-5 rounded-2xl border-l-4 border-[#FF8A00] bg-amber-50/80 px-5 py-4">
                <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#B45309]">
                  Purpose of the Programme
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-800 sm:text-base">
                  {ABOUT_CONTENT.purpose}
                </p>
              </div>
            </CinematicReveal>

            <CinematicReveal delay={0.22} yOffset={22}>
              <h3 className="mt-8 text-sm font-extrabold uppercase tracking-[0.16em] text-[#0B1120]">
                Key Programme Objectives
              </h3>
            </CinematicReveal>

            <ul className="mt-4 space-y-3">
              {ABOUT_CONTENT.objectives.map((objective, idx) => (
                <motion.li
                  key={idx}
                  initial={prefersReduced ? false : { opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.08 * idx,
                    ease: CINEMATIC_EASE,
                  }}
                  className="flex items-start gap-3 rounded-xl border border-amber-200/80 bg-white/90 px-4 py-3 shadow-xs transition-colors hover:border-[#FF8A00]/60"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#FF263B]"
                    aria-hidden="true"
                  />
                  <span className="text-sm leading-relaxed text-slate-800 sm:text-[0.95rem]">
                    {objective}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
