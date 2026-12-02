import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_DETAILS, NAV_ITEMS, PROGRAMME_INFO } from '../data/fdpData';
import { CinematicReveal } from './MotionPrimitives';

export function FooterSection() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#070B14] text-slate-300">
      <div className="h-[3px] w-full bg-spectrum-horizontal" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <CinematicReveal yOffset={20}>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* HICET Academic Branding */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-white p-1 shadow-md">
                  <img
                    src={PROGRAMME_INFO.logoImage}
                    alt="Hindusthan College of Engineering and Technology Official Logo"
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div>
                  <h2 className="text-base font-extrabold tracking-tight text-white sm:text-lg">
                    {PROGRAMME_INFO.institution}
                  </h2>
                  <p className="text-xs font-medium text-amber-200/90">
                    ({PROGRAMME_INFO.institutionStatus})
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-slate-400">
                {PROGRAMME_INFO.department} &bull; {PROGRAMME_INFO.sponsorWording} One-Week National
                Level Online Faculty Development Program on{' '}
                <span className="font-semibold text-white">
                  {PROGRAMME_INFO.programmeTitle}
                </span>
                .
              </p>

              <div className="inline-flex items-center gap-2 text-xs text-slate-400">
                <MapPin className="h-4 w-4 text-[#FF8A00]" aria-hidden="true" />
                <span>{PROGRAMME_INFO.location}</span>
              </div>
            </div>

            {/* Navigation Shortcuts */}
            <div className="md:col-span-3">
              <h3 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#FFD629]">
                Quick Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="inline-block text-slate-300 transition-colors hover:text-[#FFF044] focus:outline-none focus-visible:underline"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Verified Latest Contact Details */}
            <div className="md:col-span-4">
              <h3 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#FFD629]">
                Contact Us
              </h3>
              <ul className="mt-4 space-y-3.5 text-sm">
                <li>
                  <a
                    href={CONTACT_DETAILS.phoneHref}
                    className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white transition-colors hover:border-[#FFD629]/50 hover:text-[#FFF044]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#FFF044]" aria-hidden="true" />
                    <span className="font-semibold">{CONTACT_DETAILS.phoneDisplay}</span>
                  </a>
                </li>

                <li>
                  <a
                    href={CONTACT_DETAILS.emailHref}
                    className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white transition-colors hover:border-[#FF8A00]/50 hover:text-[#FFF044]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#FF8A00]" aria-hidden="true" />
                    <span className="font-semibold break-all">{CONTACT_DETAILS.email}</span>
                  </a>
                </li>

                <li>
                  <a
                    href={CONTACT_DETAILS.atalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white transition-colors hover:border-[#FF263B]/50 hover:text-[#FFF044]"
                  >
                    <div>
                      <span className="block text-xs font-mono uppercase tracking-wider text-slate-400">
                        {CONTACT_DETAILS.atalLabel}
                      </span>
                      <span className="block text-xs font-semibold break-all text-amber-200 group-hover:text-[#FFF044]">
                        {CONTACT_DETAILS.atalUrl}
                      </span>
                    </div>
                    <ExternalLink className="h-4 w-4 shrink-0 text-[#FF263B]" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-7 text-xs text-slate-400 sm:flex-row">
            <p>
              &copy; 2026 {PROGRAMME_INFO.institution}, Coimbatore. {PROGRAMME_INFO.sponsorWording}.
            </p>
            <p className="font-mono text-[11px] text-slate-500">
              {PROGRAMME_INFO.dates} &bull; {PROGRAMME_INFO.time}
            </p>
          </div>
        </CinematicReveal>
      </div>
    </footer>
  );
}
