import { motion, useReducedMotion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { PRINCIPAL_MESSAGE } from '../data/fdpData';
import { CINEMATIC_EASE, CinematicReveal, SectionHeader } from './MotionPrimitives';

export function PrincipalSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="principal"
      className="relative overflow-hidden py-20 sm:py-28 border-t border-amber-200/80"
      style={{
        background:
          'linear-gradient(135deg, #FFFDF2 0%, #FFF5C8 46%, #FFE8B5 78%, #FFE2DC 100%)',
      }}
    >
      {/* Subtle architectural accent gradient edge */}
      <div
        className="pointer-events-none absolute top-0 inset-x-0 h-1 bg-spectrum-horizontal opacity-80"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={PRINCIPAL_MESSAGE.eyebrow}
          title="Institutional Leadership & Vision"
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Completely Empty Portrait Frame — Ready for Official Photograph Later */}
          <div className="lg:col-span-5 flex justify-center">
            <CinematicReveal delay={0.1} yOffset={24} className="w-full max-w-sm">
              <div className="relative rounded-3xl border border-amber-400/55 bg-white/90 p-4 shadow-[0_24px_60px_rgba(11,17,32,0.1)]">
                {/* Architectural Corner Marks */}
                <span
                  className="pointer-events-none absolute top-2.5 left-2.5 h-4 w-4 border-t-2 border-l-2 border-[#FF8A00]"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute top-2.5 right-2.5 h-4 w-4 border-t-2 border-r-2 border-[#FF8A00]"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute bottom-2.5 left-2.5 h-4 w-4 border-b-2 border-l-2 border-[#FF263B]"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute bottom-2.5 right-2.5 h-4 w-4 border-b-2 border-r-2 border-[#FF263B]"
                  aria-hidden="true"
                />

                {/* Completely Empty Portrait Frame — No AI, No Stock, No Placeholder Avatar */}
                <div
                  role="img"
                  aria-label="Empty portrait frame reserved for Principal Dr. J. Jaya's official photograph"
                  className="aspect-[4/5] w-full rounded-2xl border-2 border-dashed border-amber-400/70 bg-gradient-to-br from-[#FFFDF7] via-[#FFF9E6] to-[#FFF2DB]"
                />

                <div className="mt-4 text-center">
                  <span className="inline-block rounded-full bg-[#0B1120] px-3 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFF044]">
                    {PRINCIPAL_MESSAGE.roleInFdp}
                  </span>
                  <h3 className="mt-2 text-xl font-extrabold tracking-tight text-[#0B1120]">
                    {PRINCIPAL_MESSAGE.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#B45309]">
                    {PRINCIPAL_MESSAGE.designation}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {PRINCIPAL_MESSAGE.institution}
                  </p>
                </div>
              </div>
            </CinematicReveal>
          </div>

          {/* Principal's Motivational Quote & Academic Message */}
          <div className="lg:col-span-7">
            <CinematicReveal delay={0.14} yOffset={24}>
              <div className="relative rounded-3xl border border-amber-300/70 bg-white/95 p-7 shadow-[0_20px_50px_rgba(11,17,32,0.07)] sm:p-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-spectrum text-[#0B1120] shadow-md">
                  <Quote className="h-6 w-6" aria-hidden="true" />
                </div>

                <blockquote className="mt-6">
                  <motion.p
                    initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.25 }}
                    transition={{ duration: 0.7, ease: CINEMATIC_EASE }}
                    className="font-serif text-2xl font-semibold italic leading-snug text-[#0B1120] sm:text-3xl lg:text-[2.15rem]"
                  >
                    &ldquo;{PRINCIPAL_MESSAGE.quote}&rdquo;
                  </motion.p>
                </blockquote>

                <div
                  className="my-6 h-[2px] w-24 rounded-full bg-spectrum-horizontal"
                  aria-hidden="true"
                />

                <motion.p
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.25 }}
                  transition={{ duration: 0.7, delay: 0.12, ease: CINEMATIC_EASE }}
                  className="text-base leading-relaxed text-slate-700 sm:text-[1.0625rem]"
                >
                  {PRINCIPAL_MESSAGE.body}
                </motion.p>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-amber-200/70 pt-5">
                  <div>
                    <p className="text-base font-extrabold text-[#0B1120]">
                      {PRINCIPAL_MESSAGE.name}
                    </p>
                    <p className="text-sm font-semibold text-slate-600">
                      {PRINCIPAL_MESSAGE.designation} &bull; {PRINCIPAL_MESSAGE.roleInFdp}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
                    HICET &bull; Coimbatore
                  </span>
                </div>
              </div>
            </CinematicReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
