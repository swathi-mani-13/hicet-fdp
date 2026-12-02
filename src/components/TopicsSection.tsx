import { motion, useReducedMotion } from 'framer-motion';
import { ShieldAlert, Cpu, Lock, Network, Radar, Terminal } from 'lucide-react';
import { FDP_TOPICS, PROGRAMME_INFO } from '../data/fdpData';
import { CINEMATIC_EASE, SectionHeader } from './MotionPrimitives';

const DOMAIN_ICONS = [
  Radar,
  ShieldAlert,
  Terminal,
  Cpu,
  Network,
  Lock,
];

export function TopicsSection() {
  const prefersReduced = useReducedMotion();
  const primaryTopics = FDP_TOPICS.slice(0, 12);
  const capstoneTopic = FDP_TOPICS[12];

  return (
    <section
      id="topics"
      className="relative overflow-hidden bg-[#0B1120] py-20 sm:py-28 text-white"
    >
      {/* Subtle Campus Atmosphere in Dark Cinema Band */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-[0.09]" aria-hidden="true">
        <img
          src={PROGRAMME_INFO.campusImage}
          alt=""
          className="h-full w-full object-cover object-center"
          loading="lazy"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 z-0 bg-academic-grid-dark" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255,214,41,0.11) 0%, rgba(255,138,0,0.05) 45%, rgba(11,17,32,0.96) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Online FDP Topics"
          title="Curriculum & Technical Focus Areas"
          subtitle="Comprehensive coverage across threat intelligence, adversarial AI, intelligent detection, Zero Trust defense, cloud/IoT security, and applied cyber resilience—presented directly from the official programme syllabus."
          align="center"
          dark
        />

        {/* Staggered 12-Card Grid + Capstone Topic 13 */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {primaryTopics.map((topic, index) => {
            const Icon = DOMAIN_ICONS[index % DOMAIN_ICONS.length];
            return (
              <motion.article
                key={topic.number}
                initial={prefersReduced ? false : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.14 }}
                transition={{
                  duration: 0.55,
                  delay: (index % 3) * 0.07,
                  ease: CINEMATIC_EASE,
                }}
                whileHover={prefersReduced ? undefined : { y: -4 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#111A2E]/95 p-6 transition-colors duration-300 hover:border-[#FFD629]/55"
              >
                {/* Top spectrum hover highlight */}
                <span
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-spectrum-horizontal opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-bold tracking-widest text-[#FFF044]">
                      TOPIC {topic.number}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#FF8A00] transition-colors group-hover:border-[#FFD629]/40 group-hover:text-[#FFF044]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold leading-snug text-white transition-colors group-hover:text-[#FFF044]">
                    {topic.title}
                  </h3>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
                    {topic.domain}
                  </span>
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#FF8A00] transition-transform duration-300 group-hover:scale-150 group-hover:bg-[#FFF044]"
                    aria-hidden="true"
                  />
                </div>
              </motion.article>
            );
          })}

          {/* Topic 13 — Full-width balanced Capstone Banner Card */}
          {capstoneTopic && (
            <motion.article
              initial={prefersReduced ? false : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.14 }}
              transition={{ duration: 0.6, ease: CINEMATIC_EASE }}
              whileHover={prefersReduced ? undefined : { y: -3 }}
              className="group relative sm:col-span-2 lg:col-span-3 overflow-hidden rounded-2xl border border-[#FFD629]/35 bg-gradient-to-r from-[#162038] via-[#1A243D] to-[#23192B] p-6 sm:p-7 transition-colors duration-300 hover:border-[#FF8A00]"
            >
              <span
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-spectrum-horizontal"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="shrink-0 rounded-xl bg-spectrum px-3 py-1.5 font-mono text-xs font-extrabold tracking-widest text-[#0B1120]">
                    TOPIC {capstoneTopic.number}
                  </span>
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#FFD629]">
                      {capstoneTopic.domain}
                    </span>
                    <h3 className="mt-1 text-lg font-bold leading-snug text-white sm:text-xl">
                      {capstoneTopic.title}
                    </h3>
                  </div>
                </div>
                <span className="shrink-0 self-start sm:self-center rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 font-mono text-xs text-amber-200">
                  Official Syllabus Finale
                </span>
              </div>
            </motion.article>
          )}
        </div>
      </div>
    </section>
  );
}
