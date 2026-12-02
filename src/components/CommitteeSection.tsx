import { motion, useReducedMotion } from 'framer-motion';
import { Award, Building2, ShieldCheck, UserCheck } from 'lucide-react';
import { ORGANISING_COMMITTEE, PROGRAMME_INFO } from '../data/fdpData';
import { CINEMATIC_EASE, SectionHeader } from './MotionPrimitives';

const ROLE_ICONS = [Award, Building2, UserCheck, ShieldCheck];

export function CommitteeSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="committee"
      className="relative overflow-hidden py-20 sm:py-28 border-t border-amber-200/80"
      style={{
        background:
          'linear-gradient(180deg, #FFF7DA 0%, #FFFDF5 55%, #FFF5D6 100%)',
      }}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Organising Committee"
          title="Leadership & Programme Coordinators"
          subtitle={`${PROGRAMME_INFO.department} • ${PROGRAMME_INFO.institution}`}
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ORGANISING_COMMITTEE.map((member, index) => {
            const Icon = ROLE_ICONS[index % ROLE_ICONS.length];
            return (
              <motion.article
                key={member.name}
                initial={prefersReduced ? false : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: CINEMATIC_EASE,
                }}
                whileHover={prefersReduced ? undefined : { y: -5 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-amber-300/75 bg-white p-6 shadow-[0_16px_44px_rgba(11,17,32,0.07)] transition-colors hover:border-[#FF8A00]"
              >
                <span
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-spectrum-horizontal"
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full bg-[#0B1120] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FFF044]">
                      {member.role}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-[#FF8A00] ring-1 ring-amber-200 transition-colors group-hover:bg-spectrum group-hover:text-[#0B1120] group-hover:ring-0">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-extrabold tracking-tight text-[#0B1120]">
                    {member.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-bold text-[#B45309]">
                    {member.designation}
                  </p>
                </div>

                <div className="mt-6 border-t border-amber-100 pt-4">
                  <p className="text-xs leading-relaxed text-slate-600">
                    {member.affiliation}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
