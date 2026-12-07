'use client';

import React, { useRef } from 'react';
import { motion, MotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { SITE_CONFIG } from '@/lib/config/site';

interface KineticWordProps {
  word: string;
  italic?: boolean;
  progress: MotionValue<number>;
  range: [number, number];
  reduced: boolean;
}

function KineticWord({ word, italic, progress, range, reduced }: KineticWordProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  if (reduced) {
    return (
      <span
        className={
          italic
            ? 'italic font-normal text-[var(--accent-ink)] mr-[0.24em] inline-block'
            : 'mr-[0.24em] inline-block'
        }
      >
        {word}
      </span>
    );
  }

  return (
    <motion.span
      style={{ opacity }}
      className={
        italic
          ? 'italic font-normal text-[var(--accent-ink)] mr-[0.24em] inline-block will-change-[opacity]'
          : 'mr-[0.24em] inline-block will-change-[opacity]'
      }
    >
      {word}
    </motion.span>
  );
}

const MANIFESTO_TOKENS: Array<{ text: string; italic?: boolean }> = [
  { text: 'A' },
  { text: 'performance' },
  { text: 'sanctuary' },
  { text: 'built' },
  { text: 'around' },
  { text: 'stillness,', italic: true },
  { text: 'calibrated' },
  { text: 'iron' },
  { text: '&' },
  { text: 'thermal' },
  { text: 'contrast', italic: true },
  { text: '—' },
  { text: 'never' },
  { text: 'noise.' },
];

/**
 * ManifestoInterlude — Opens out of the Smoked Oxblood cinema Hero into Raw Museum Parchment Silk
 * (#F4EFE6). Houses the quiet 4-Column Architectural Proof Ledger at top, followed by scroll-scrubbed
 * word-by-word kinetic illumination (oryzo.ai / meermohsin.me DNA) and a single-line velocity ribbon.
 */
export function ManifestoInterlude() {
  const ref = useRef<HTMLElement | null>(null);
  const textRef = useRef<HTMLHeadingElement | null>(null);
  const prefersReduced = useReducedMotion() ?? false;

  const { scrollYProgress: sectionProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const { scrollYProgress: wordProgress } = useScroll({
    target: textRef,
    offset: ['start 88%', 'end 52%'],
  });

  const stripX = useTransform(sectionProgress, [0, 1], ['4%', '-14%']);

  return (
    <section
      id="manifesto"
      ref={ref}
      aria-label="SYRO architectural philosophy and credentials"
      className="relative overflow-hidden bg-[var(--paper-100)] text-[var(--paper-ink)] pb-24 sm:pb-32 lg:pb-36"
    >
      {/* 4-Column Architectural Proof Ledger (Moved out of Hero so Hero stays 100% pure cinema) */}
      <div className="border-b border-[var(--paper-rule)] bg-[var(--paper-100)]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-x divide-y divide-[var(--paper-rule)] sm:divide-y-0 lg:grid-cols-4">
          {SITE_CONFIG.trustStats.map((stat) => (
            <div key={stat.label} className="px-5 py-7 sm:px-8 lg:px-10 lg:py-9">
              <div className="font-display text-4xl sm:text-[3.1rem] font-light leading-none text-[var(--paper-ink)] tabular-nums tracking-[-0.02em]">
                {stat.value}
                <span className="italic text-[var(--accent-ink)]">{stat.suffix}</span>
              </div>
              <div className="mt-2.5 text-xs sm:text-[13px] font-semibold tracking-[0.02em] text-[var(--paper-ink)]">
                {stat.label}
              </div>
              <div className="mt-0.5 text-[11.5px] sm:text-xs text-[var(--paper-muted)]">
                {stat.detail}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll-Scrubbed Kinetic Word Illumination Manifesto */}
      <div className="mx-auto max-w-[1440px] px-5 pt-20 sm:px-8 sm:pt-28 lg:px-12 lg:pt-36 text-center">
        <div className="inline-flex items-center gap-4 font-mono text-[10.5px] uppercase tracking-[0.28em] text-[var(--accent-ink)]">
          <span className="h-[1px] w-10 bg-[var(--accent-ink)]/45" aria-hidden="true" />
          <span>The Quiet Sanctuary Manifesto</span>
          <span className="h-[1px] w-10 bg-[var(--accent-ink)]/45" aria-hidden="true" />
        </div>

        <h2
          ref={textRef}
          className="mx-auto mt-9 max-w-5xl font-display font-light leading-[1.06] tracking-[-0.02em] text-[clamp(2.4rem,4.9vw,4.65rem)] text-[var(--paper-ink)]"
        >
          {MANIFESTO_TOKENS.map((token, idx) => {
            const start = idx / MANIFESTO_TOKENS.length;
            const end = Math.min(1, start + 1.6 / MANIFESTO_TOKENS.length);
            return (
              <KineticWord
                key={`${token.text}-${idx}`}
                word={token.text}
                italic={token.italic}
                progress={wordProgress}
                range={[start, end]}
                reduced={prefersReduced}
              />
            );
          })}
        </h2>

        <p className="mx-auto mt-8 max-w-[56ch] text-sm sm:text-base leading-[1.78] text-[var(--paper-muted)]">
          Conceived across Mindspace (Malad West) and Thakur Village (Kandivali East) for Mumbai
          members who measure training by precision, recovery science, and spatial calm.
        </p>
      </div>

      {/* Scroll-Velocity Architectural Typographic Ribbon (Pure Compositor Transform) */}
      <div
        aria-hidden="true"
        className="mt-16 sm:mt-22 border-y border-[var(--paper-rule)] py-5 overflow-hidden select-none"
      >
        <motion.div
          style={prefersReduced ? undefined : { x: stripX }}
          className="flex w-max items-center gap-10 whitespace-nowrap [text-wrap:nowrap] font-display text-xl sm:text-2xl tracking-[0.14em] text-[var(--paper-ink)]/30 will-change-transform"
        >
          <span className="shrink-0 whitespace-nowrap">BIOMECHANICAL IRON</span>
          <span className="shrink-0 text-[var(--accent-ink)]/65">·</span>
          <span className="shrink-0 whitespace-nowrap italic text-[var(--accent-ink)]/80">
            4°C COLD PLUNGE
          </span>
          <span className="shrink-0 text-[var(--accent-ink)]/65">·</span>
          <span className="shrink-0 whitespace-nowrap">65°C HIMALAYAN SALT SAUNA</span>
          <span className="shrink-0 text-[var(--accent-ink)]/65">·</span>
          <span className="shrink-0 whitespace-nowrap italic text-[var(--accent-ink)]/80">
            INDOOR SPRINT TRACK
          </span>
          <span className="shrink-0 text-[var(--accent-ink)]/65">·</span>
          <span className="shrink-0 whitespace-nowrap">SYRO EATS LOUNGE</span>
          <span className="shrink-0 text-[var(--accent-ink)]/65">·</span>
          <span className="shrink-0 whitespace-nowrap italic text-[var(--accent-ink)]/80">
            ZERO-CROWD ARCHITECTURE
          </span>
          <span className="shrink-0 text-[var(--accent-ink)]/65">·</span>
          <span className="shrink-0 whitespace-nowrap">BIOMECHANICAL IRON</span>
        </motion.div>
      </div>
    </section>
  );
}
