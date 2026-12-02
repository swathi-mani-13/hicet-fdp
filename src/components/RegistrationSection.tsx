import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, Clock, ExternalLink, Mail, Phone, ShieldCheck } from 'lucide-react';
import { CONTACT_DETAILS, PROGRAMME_INFO } from '../data/fdpData';
import { CINEMATIC_EASE, CinematicReveal, SectionHeader } from './MotionPrimitives';

export function RegistrationSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="registration"
      className="relative overflow-hidden bg-[#0B1120] py-20 sm:py-28 text-white"
    >
      {/* Campus atmospheric backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-[0.12]" aria-hidden="true">
        <img
          src={PROGRAMME_INFO.campusImage}
          alt=""
          className="h-full w-full object-cover object-center"
          loading="lazy"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'linear-gradient(135deg, rgba(11,17,32,0.96) 0%, rgba(11,17,32,0.88) 55%, rgba(30,20,24,0.95) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-28 right-0 z-0 h-80 w-80 rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #FFF044 0%, #FF8A00 50%, #FF263B 90%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Registration"
          title="Programme Participation & Portal Access"
          subtitle="This AICTE ATAL Sponsored Online Faculty Development Program offers free registration for eligible faculty and academic participants."
          align="center"
          dark
        />

        <CinematicReveal delay={0.12} yOffset={26} className="mt-12">
          <div className="relative overflow-hidden rounded-3xl border border-[#FFD629]/30 bg-[#111A2E]/95 p-7 shadow-[0_28px_70px_rgba(0,0,0,0.45)] sm:p-10">
            <span
              className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-spectrum-horizontal"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              {/* Left: Verified Registration Summary */}
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full bg-spectrum px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[#0B1120]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  {PROGRAMME_INFO.registrationFee}
                </div>

                <h3 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {PROGRAMME_INFO.programmeTitle}
                </h3>

                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  Organized by the {PROGRAMME_INFO.department}, {PROGRAMME_INFO.institution},
                  Coimbatore. Participant registrations are administered via the official AICTE ATAL
                  Academy portal.
                </p>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 pt-1">
                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
                    <Calendar className="h-5 w-5 shrink-0 text-[#FFF044]" aria-hidden="true" />
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        Dates
                      </span>
                      <span className="text-sm font-bold text-white">{PROGRAMME_INFO.dates}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
                    <Clock className="h-5 w-5 shrink-0 text-[#FF8A00]" aria-hidden="true" />
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        Time
                      </span>
                      <span className="text-sm font-bold text-white">{PROGRAMME_INFO.time}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Verified Portal Link & Ready Registration Slot (Strictly No QR Code / No Unverified Form) */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-white/15 bg-[#0B1120]/90 p-6 space-y-5">
                  <div>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFD629]">
                      Official Registration Channel
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      Direct programme registration destination will be published here once the
                      verified registration link is issued. Meanwhile, participants may access the
                      official AICTE ATAL Academy portal.
                    </p>
                  </div>

                  {/* Verified ATAL Academy Portal CTA */}
                  <motion.a
                    href={CONTACT_DETAILS.atalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={prefersReduced ? undefined : { y: -2, scale: 1.01 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.99 }}
                    transition={{ duration: 0.25, ease: CINEMATIC_EASE }}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-spectrum px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-[#0B1120] shadow-[0_10px_28px_rgba(255,138,0,0.3)] transition-shadow hover:shadow-[0_14px_36px_rgba(255,38,59,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF044]"
                  >
                    <span>Visit ATAL Academy Portal</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </motion.a>

                  {/* Coordinator Assistance */}
                  <div className="border-t border-white/10 pt-4 space-y-2.5 text-xs text-slate-300">
                    <span className="block font-mono uppercase tracking-[0.16em] text-slate-400">
                      Registration Support
                    </span>
                    <a
                      href={CONTACT_DETAILS.phoneHref}
                      className="flex items-center gap-2 font-semibold text-white transition-colors hover:text-[#FFF044]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#FF8A00]" aria-hidden="true" />
                      {CONTACT_DETAILS.phoneDisplay}
                    </a>
                    <a
                      href={CONTACT_DETAILS.emailHref}
                      className="flex items-center gap-2 font-semibold text-white transition-colors hover:text-[#FFF044] break-all"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#FF263B]" aria-hidden="true" />
                      {CONTACT_DETAILS.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CinematicReveal>
      </div>
    </section>
  );
}
