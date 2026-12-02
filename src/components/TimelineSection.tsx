import { useRef } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { CalendarDays, Clock, Info, MonitorPlay } from 'lucide-react';
import { PROGRAMME_INFO, PROGRAMME_TIMELINE } from '../data/fdpData';
import { CINEMATIC_EASE, CinematicReveal, SectionHeader } from './MotionPrimitives';

export function TimelineSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 65%'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="schedule"
      className="relative overflow-hidden bg-[#FFFDF5] py-20 sm:py-28 border-t border-amber-200/70"
    >
      <div className="pointer-events-none absolute inset-0 bg-academic-grid opacity-60" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Programme Schedule"
          title="Six-Day Evening Programme Span"
          subtitle={`Confirmed schedule window: ${PROGRAMME_INFO.dates} from ${PROGRAMME_INFO.time} daily in online mode.`}
          align="center"
        />

        {/* Animated Vertical Progression Timeline (Responsive across Mobile & Desktop) */}
        <div ref={timelineRef} className="relative mx-auto mt-14 max-w-4xl">
          {/* Background Spine Track */}
          <div
            className="absolute top-2 bottom-2 left-5 w-[3px] rounded-full bg-amber-200/80 md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          {/* Scroll-Driven Illuminated Spectrum Spine */}
          <motion.div
            style={prefersReduced ? undefined : { scaleY }}
            className="absolute top-2 bottom-2 left-5 w-[3px] origin-top rounded-full bg-spectrum md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <div className="space-y-7 sm:space-y-9">
            {PROGRAMME_TIMELINE.map((item, idx) => {
              const isRight = idx % 2 === 1;
              return (
                <div
                  key={item.day}
                  className="relative grid grid-cols-1 items-center md:grid-cols-2 md:gap-10"
                >
                  {/* Node Marker */}
                  <motion.div
                    initial={prefersReduced ? false : { scale: 0.6, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: false, amount: 0.4 }}
                    transition={{ duration: 0.45, ease: CINEMATIC_EASE }}
                    className="absolute left-5 top-6 z-10 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full bg-[#0B1120] ring-4 ring-[#FFFDF5] md:left-1/2 md:top-1/2 md:-translate-y-1/2"
                    aria-hidden="true"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-spectrum" />
                  </motion.div>

                  {/* Card Column (alternates left/right on md+) */}
                  <div
                    className={`pl-14 md:pl-0 ${
                      isRight ? 'md:col-start-2 md:pl-6' : 'md:col-start-1 md:pr-6'
                    }`}
                  >
                    <motion.article
                      initial={
                        prefersReduced
                          ? false
                          : { opacity: 0, y: 24, x: isRight ? 18 : -18 }
                      }
                      whileInView={{ opacity: 1, y: 0, x: 0 }}
                      viewport={{ once: false, amount: 0.2 }}
                      transition={{ duration: 0.6, ease: CINEMATIC_EASE }}
                      whileHover={prefersReduced ? undefined : { y: -3 }}
                      className="group relative overflow-hidden rounded-2xl border border-amber-200/90 bg-white p-6 shadow-[0_12px_36px_rgba(11,17,32,0.06)] transition-colors hover:border-[#FF8A00]"
                    >
                      <span
                        className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-spectrum"
                        aria-hidden="true"
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center rounded-full bg-[#0B1120] px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-[#FFF044]">
                          {item.day}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#B45309]">
                          <MonitorPlay className="h-3.5 w-3.5 text-[#FF8A00]" aria-hidden="true" />
                          {item.mode}
                        </span>
                      </div>

                      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-xl font-extrabold tracking-tight text-[#0B1120]">
                          {item.date}
                        </h3>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          {item.weekday}
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-4 text-sm font-semibold text-slate-700">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-4 w-4 text-[#FF263B]" aria-hidden="true" />
                          {item.time}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-slate-500">
                          <CalendarDays className="h-4 w-4 text-[#FF8A00]" aria-hidden="true" />
                          {PROGRAMME_INFO.sponsorWording}
                        </span>
                      </div>
                    </motion.article>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Official Schedule Notice — Transparent without inventing sessions */}
        <CinematicReveal delay={0.15} yOffset={18}>
          <div className="mx-auto mt-12 flex max-w-3xl items-start gap-3.5 rounded-2xl border border-amber-300/80 bg-amber-50/85 px-5 py-4 text-sm text-slate-800">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#FF8A00]" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong className="font-bold text-[#0B1120]">Official Schedule Note:</strong>{' '}
              The programme runs across all six days from{' '}
              <span className="font-semibold">14 to 19 December 2026 (6:00 PM – 9:00 PM)</span>.
              Detailed day-wise session allocations and speaker details will be communicated
              officially by the {PROGRAMME_INFO.department}.
            </p>
          </div>
        </CinematicReveal>
      </div>
    </section>
  );
}
