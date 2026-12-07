'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Pause, Phone, Play } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { SITE_CONFIG } from '@/lib/config/site';
import { trackEvent } from '@/lib/analytics';
import { MagneticField, MaskedLineReveal } from '@/components/effects/AtelierMotion';
import { SanctuarySoundToggle } from '@/components/effects/SanctuarySoundToggle';
import { useConcierge } from '@/components/providers/ConciergeProvider';

const HERO_VIDEO_SRC = '/assets/aistudio/gemini_generated_video_037e974a_79324173.mp4';

/**
 * HeroSection — Full-bleed museum cinema composition inspired directly by
 * magische-spiegelungen.de and era-residence.com: zero opaque header bar, zero bottom KPI grid
 * crowding the cinema, staggered monumental Cormorant Garamond light display typography, and an
 * inline sculpted warm-ivory pill CTA embedded directly into the typographic lockup.
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { openConcierge } = useConcierge();
  const [isPlaying, setIsPlaying] = useState(true);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1.14, 1.23]);
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -64]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);
  const metaY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (prefersReduced) {
      video.pause();
      return;
    }

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
    }
  }, [prefersReduced]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Hero"
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[var(--surface-950)] pt-[88px]"
    >
      {/* Full-Bleed Architectural Cinema Video Backdrop with Smooth Scroll Parallax */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden bg-[var(--surface-950)]"
      >
        <motion.div
          style={prefersReduced ? { scale: 1.14 } : { y: videoY, scale: videoScale }}
          className="h-full w-full will-change-transform origin-[48%_45%]"
        >
          <video
            ref={videoRef}
            data-testid="hero-cinema-video"
            src={HERO_VIDEO_SRC}
            poster="/images/syro-hero-club.jpg"
            autoPlay={!prefersReduced}
            muted
            loop
            playsInline
            preload="auto"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="h-full w-full object-cover object-[48%_45%] saturate-[0.94] contrast-[1.06] brightness-[0.94]"
          />
        </motion.div>

        {/* Smoked Oxblood-Umber Museum Cinema Scrims: luminous sprint corridor with 4.5:1+ bottom typography contrast */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_92%_80%_at_54%_48%,rgba(21,13,16,0.10)_0%,rgba(21,13,16,0.60)_62%,rgba(21,13,16,0.88)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#150D10]/65 via-transparent to-[#150D10]/94" />
        <div className="absolute inset-x-0 bottom-0 h-60 bg-gradient-to-t from-[#150D10] via-[#150D10]/72 to-transparent" />
      </div>

      {/* Quiet Top Museum Coordinates Bar (Floating gracefully below transparent Header) */}
      <motion.div
        style={prefersReduced ? undefined : { y: metaY }}
        className="mx-auto hidden w-full max-w-[1440px] items-center justify-between px-5 pt-4 sm:px-8 lg:flex lg:px-12 will-change-transform"
      >
        <div className="flex items-center gap-3.5 font-mono text-[10px] uppercase tracking-[0.26em] text-[#F4EFE6]/72">
          <span className="h-[1px] w-8 bg-[var(--accent)]/80" aria-hidden="true" />
          <span>Mumbai Private Performance Sanctuary · Est. Mindspace</span>
        </div>
        <div className="flex items-center gap-5">
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#F4EFE6]/70 tabular-nums">
            19.1862° N · 72.8350° E · 4.9★ Rated
          </span>
          <div
            aria-hidden="true"
            className="relative flex h-12 w-12 items-center justify-center rounded-full border border-[#E5CBB8]/30 bg-[#150D10]/35 backdrop-blur-sm"
          >
            <svg viewBox="0 0 100 100" className="h-11 w-11 animate-seal-spin">
              <defs>
                <path
                  id="syroSealCircle"
                  d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                />
              </defs>
              <text
                fill="currentColor"
                fontSize="8.2"
                letterSpacing="2.2"
                className="fill-[var(--accent)] font-mono uppercase"
              >
                <textPath href="#syroSealCircle">SYRO · MUMBAI · SANCTUARY ·</textPath>
              </text>
            </svg>
            <span className="absolute h-1.5 w-1.5 rotate-45 bg-[var(--accent)]" />
          </div>
        </div>
      </motion.div>

      {/* Centerpiece: Monumental Staggered Museum Typography + Embedded Capsule CTA (magische-spiegelungen.de DNA) */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-5 pb-10 pt-16 sm:px-8 lg:px-12 lg:pb-14">
        <motion.div
          style={prefersReduced ? undefined : { y: headlineY, opacity: headlineOpacity }}
          className="w-full will-change-transform"
        >
          {/* Mobile quiet eyebrow */}
          <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--accent)] lg:hidden">
            Mindspace Malad West · Thakur Village · 4.9★
          </div>

          <div className="w-full">
            <h1 className="sr-only">Architecture of strength and longevity.</h1>

            {/* Row 1: Grand Opening Line */}
            <div
              aria-hidden="true"
              className="font-display font-light text-[#F4EFE6] leading-[0.88] tracking-[-0.025em] text-[clamp(3.1rem,7.8vw,7.4rem)] drop-shadow-[0_10px_34px_rgba(10,4,6,0.58)]"
            >
              <MaskedLineReveal immediate delay={0.04}>
                <span className="block uppercase">Architecture</span>
              </MaskedLineReveal>
            </div>

            {/* Row 2: Desktop Offset Stagger (Subtitle Left + Monumental Italic Right); Mobile keeps headline continuous */}
            <div className="mt-1 sm:mt-2 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 lg:gap-8">
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="hidden lg:block max-w-[38ch] font-sans text-[13.5px] font-normal leading-[1.68] tracking-[0.01em] text-[#F4EFE6]/82"
              >
                {SITE_CONFIG.hero.subhead}
              </motion.p>

              <div
                aria-hidden="true"
                className="font-display font-light text-[#F4EFE6] leading-[0.88] tracking-[-0.025em] text-[clamp(3.1rem,7.8vw,7.4rem)] lg:text-right drop-shadow-[0_10px_34px_rgba(10,4,6,0.58)]"
              >
                <MaskedLineReveal immediate delay={0.12}>
                  <span className="italic font-light text-[var(--accent)]">of strength</span>
                  <span className="uppercase"> &amp;</span>
                </MaskedLineReveal>
              </div>
            </div>

            {/* Row 3: Closing Monumental Word + Perfectly Center-Aligned Capsule CTAs */}
            <div className="mt-1 sm:mt-2 flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-10">
              <div
                aria-hidden="true"
                className="font-display font-light text-[#F4EFE6] leading-[0.88] tracking-[-0.025em] text-[clamp(3.1rem,7.8vw,7.4rem)] drop-shadow-[0_10px_34px_rgba(10,4,6,0.58)]"
              >
                <MaskedLineReveal immediate delay={0.2}>
                  <span className="italic font-light text-[#F4EFE6]">longevity.</span>
                </MaskedLineReveal>
              </div>

              {/* Mobile subtitle sits cleanly below complete 3-line headline */}
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="lg:hidden max-w-[42ch] font-sans text-[13.5px] font-normal leading-[1.68] tracking-[0.01em] text-[#F4EFE6]/82"
              >
                {SITE_CONFIG.hero.subhead}
              </motion.p>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-3.5 sm:gap-4 lg:mt-2"
              >
                <MagneticField strength={0.16} className="inline-flex">
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent('cta_click', { location: 'hero_primary' });
                      openConcierge({ source: 'hero_primary' });
                    }}
                    className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#F4EFE6] px-7 sm:px-8 text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.16em] text-[#150D10] hover:bg-[var(--accent)] transition-all duration-200 whitespace-nowrap shadow-[0_12px_36px_rgba(21,13,16,0.45)] cursor-pointer"
                  >
                    <span>{SITE_CONFIG.hero.primaryCta}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </MagneticField>

                <a
                  href={SITE_CONFIG.primaryPhoneHref}
                  onClick={() => trackEvent('call_click', { location: 'hero_secondary' })}
                  className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full border border-[#F4EFE6]/28 bg-[#150D10]/50 backdrop-blur-md px-6 text-[12.5px] font-medium tracking-[0.04em] text-[#F4EFE6] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200 font-mono tabular-nums whitespace-nowrap"
                >
                  <Phone className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>{SITE_CONFIG.primaryPhoneDisplay}</span>
                </a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Minimal 3-Point Museum Footer Strip (Zero Heavy Boxed KPI Grid Eating the Cinema) */}
      <div className="border-t border-[#F4EFE6]/12 bg-gradient-to-t from-[#150D10]/90 to-transparent">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
          <div className="font-mono text-[10px] sm:text-[10.5px] uppercase tracking-[0.22em] text-[#F4EFE6]/68 tabular-nums">
            Mon–Sat 06:00–23:00 · Ice Plunge · Salt Sauna · SYRO Eats
          </div>

          <a
            href="#manifesto"
            className="hidden md:inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#F4EFE6]/78 hover:text-[var(--accent)] transition-colors"
          >
            <span>Scroll to Enter</span>
            <ArrowDown className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          </a>

          <div className="flex items-center gap-2.5">
            <SanctuarySoundToggle />

            <button
              type="button"
              onClick={togglePlayback}
              aria-pressed={!isPlaying}
              aria-label={isPlaying ? 'Pause sanctuary film' : 'Play sanctuary film'}
              className="inline-flex h-8 items-center gap-2 rounded-full border border-[#F4EFE6]/22 bg-[#150D10]/50 backdrop-blur-md px-4 font-mono text-[10px] uppercase tracking-[0.20em] text-[#F4EFE6]/88 hover:border-[var(--accent)] hover:text-[#F4EFE6] transition-colors cursor-pointer whitespace-nowrap"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                  <span>Pause Film</span>
                </>
              ) : (
                <>
                  <Play className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                  <span>Play Film</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
