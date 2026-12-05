import { motion, useReducedMotion } from 'framer-motion';
import { INSTITUTIONAL_LOGOS, PROGRAMME_INFO } from '../data/fdpData';
import { CINEMATIC_EASE, SectionHeader } from './MotionPrimitives';

export function AccreditationsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="accreditation"
      className="relative overflow-hidden border-t border-amber-200/75 bg-[#FFFDF5] py-16 sm:py-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-academic-grid opacity-55" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,253,245,0.95) 0%, rgba(255,248,220,0.88) 50%, rgba(255,253,245,0.95) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Accreditations & Recognition"
          title="Institutional Accreditations & Academic Standing"
          subtitle={`${PROGRAMME_INFO.institution} (${PROGRAMME_INFO.institutionStatus}) — recognized national accreditations, rankings, and AICTE ATAL sponsorship.`}
          align="center"
        />

        <div className="mt-12 flex flex-wrap justify-center gap-4 sm:gap-5">
          {INSTITUTIONAL_LOGOS.map((item, index) => (
            <motion.article
              key={item.id}
              initial={prefersReduced ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: index * 0.07,
                ease: CINEMATIC_EASE,
              }}
              whileHover={prefersReduced ? undefined : { y: -4 }}
              className="group relative flex w-full min-[420px]:w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.85rem)] lg:w-[calc(20%-1rem)] flex-col items-center overflow-hidden rounded-3xl border border-amber-300/75 bg-white p-4 text-center shadow-[0_14px_38px_rgba(11,17,32,0.06)] transition-colors hover:border-[#FF8A00]"
            >
              <span
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-spectrum-horizontal"
                aria-hidden="true"
              />

              <div className="mt-1 flex h-28 sm:h-32 w-full items-center justify-center rounded-2xl border border-amber-200/75 bg-[#FEF9DA] p-3">
                <img
                  src={item.logoImage}
                  alt={item.alt}
                  className="max-h-full max-w-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="mt-3.5 flex flex-1 flex-col items-center justify-start">
                <span className="inline-block rounded-full bg-[#0B1120] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#FFF044]">
                  {item.label}
                </span>
                <p className="mt-2 text-xs font-semibold leading-snug text-slate-700">
                  {item.detail}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
