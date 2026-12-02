import type { ReactNode } from 'react';
import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';

/**
 * Calibrated easing curve inspired by cinematic editorial motion systems:
 * crisp acceleration followed by a long, silk-smooth architectural settle.
 */
export const CINEMATIC_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const VIEWPORT_REVERSIBLE = {
  once: false,
  amount: 0.18,
} as const;

interface MaskedRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  as?: 'div' | 'h1' | 'h2' | 'h3' | 'p' | 'span';
  /** Use immediate mount animation (Hero) vs scroll-triggered reversible reveal */
  immediate?: boolean;
}

/**
 * Text masking & typography reveal: slides content up cleanly out of an
 * overflow-hidden aperture, supporting smooth forward and reverse scroll transitions.
 */
export function MaskedReveal({
  children,
  delay = 0,
  duration = 0.72,
  className = '',
  as = 'div',
  immediate = false,
}: MaskedRevealProps) {
  const prefersReduced = useReducedMotion();
  const MotionTag = motion[as];

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <MotionTag
        initial={{ y: '105%', opacity: 0 }}
        {...(immediate
          ? { animate: { y: '0%', opacity: 1 } }
          : {
              whileInView: { y: '0%', opacity: 1 },
              viewport: VIEWPORT_REVERSIBLE,
            })}
        transition={{
          duration,
          delay,
          ease: CINEMATIC_EASE,
        }}
      >
        {children}
      </MotionTag>
    </div>
  );
}

interface StaggeredTextProps {
  text: string;
  className?: string;
  delayOffset?: number;
  wordDelay?: number;
  immediate?: boolean;
}

/**
 * Word-by-word masked entrance for cinematic headlines.
 */
export function StaggeredWords({
  text,
  className = '',
  delayOffset = 0.12,
  wordDelay = 0.05,
  immediate = false,
}: StaggeredTextProps) {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={`inline-flex flex-wrap gap-x-[0.28em] gap-y-1 ${className}`}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom pb-[0.06em]">
          <motion.span
            className="inline-block"
            initial={{ y: '112%', opacity: 0 }}
            {...(immediate
              ? { animate: { y: '0%', opacity: 1 } }
              : {
                  whileInView: { y: '0%', opacity: 1 },
                  viewport: VIEWPORT_REVERSIBLE,
                })}
            transition={{
              duration: 0.7,
              delay: delayOffset + index * wordDelay,
              ease: CINEMATIC_EASE,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

interface CinematicRevealProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
  xOffset?: number;
  className?: string;
}

/**
 * Scroll-triggered reversible container reveal with subtle depth translation.
 */
export function CinematicReveal({
  children,
  delay = 0,
  yOffset = 28,
  xOffset = 0,
  className = '',
  ...rest
}: CinematicRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, x: xOffset }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={VIEWPORT_REVERSIBLE}
      transition={{
        duration: 0.68,
        delay,
        ease: CINEMATIC_EASE,
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  dark?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  dark = false,
}: SectionHeaderProps) {
  const isCentered = align === 'center';

  return (
    <div className={isCentered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <CinematicReveal yOffset={16}>
        <div
          className={`inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] ${
            dark ? 'text-[#FFD629]' : 'text-[#B45309]'
          }`}
        >
          <span className="h-[2px] w-7 bg-spectrum-horizontal rounded-full" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      </CinematicReveal>

      <h2
        className={`mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] ${
          dark ? 'text-white' : 'text-[#0B1120]'
        }`}
      >
        <StaggeredWords text={title} delayOffset={0.05} wordDelay={0.04} />
      </h2>

      {subtitle && (
        <CinematicReveal delay={0.14} yOffset={18}>
          <p
            className={`mt-4 text-base leading-relaxed sm:text-lg ${
              dark ? 'text-slate-300' : 'text-slate-700'
            }`}
          >
            {subtitle}
          </p>
        </CinematicReveal>
      )}
    </div>
  );
}
