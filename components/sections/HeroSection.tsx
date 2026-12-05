'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Pause, Phone, Play, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { SITE_CONFIG } from '@/lib/config/site';
import { trackEvent } from '@/lib/analytics';
import { PondRippleLink } from '@/components/effects/PondRippleButton';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(true);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (prefersReduced) {
      video.pause();
    } else {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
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
      ref={sectionRef}
      aria-label="Hero"
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#0B0B0A] pt-16"
    >
      {/* Full-Bleed Architectural Cinema Backdrop (scale-[1.09] crops any edge mark cleanly) */}
      <motion.div
        style={prefersReduced ? undefined : { y: mediaY }}
        className="absolute inset-0 -z-10 overflow-hidden"
      >
        <Image
          src={SITE_CONFIG.hero.posterSrc}
          alt="Air-conditioned strength training floor at Vicky's Gym Dahisar East"
          fill
          priority
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-center scale-[1.04]"
        />
        {!prefersReduced && (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={SITE_CONFIG.hero.posterSrc}
            aria-label="Walkthrough preview of Vicky's Gym training floor"
            className="absolute inset-0 h-full w-full object-cover object-center scale-[1.09] opacity-85"
          >
            <source src={SITE_CONFIG.hero.videoSrc} type="video/mp4" />
          </video>
        )}

        {/* Measured directional editorial scrim for WCAG AA+ readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A] via-[#0B0B0A]/68 to-[#0B0B0A]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0B0A]/92 via-[#0B0B0A]/52 to-transparent"
        />
      </motion.div>

      {/* Main Above-the-Fold Editorial Composition */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-4 pt-8 pb-7 sm:px-8 lg:px-12 lg:pt-10 lg:pb-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mb-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[var(--text-secondary)]"
            >
              <span className="text-[var(--accent)] font-semibold">
                Dahisar East · Dahisar West · Malad East
              </span>
              <span aria-hidden="true">·</span>
              <span>Established 2019</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 text-[var(--text-primary)]/90">
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Trademark App ID 4116149</span>
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-extrabold leading-[0.94] tracking-[-0.01em] text-[clamp(2.65rem,5.2vw,4.75rem)] text-[var(--text-primary)] max-w-4xl"
            >
              Northern Mumbai&apos;s training house — built for real strength.
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed text-[var(--text-primary)]/85"
            >
              Full-floor air conditioning, certified floor coaches, an outdoor synthetic turf lane,
              steam recovery, and transparent memberships from ₹3,000/month — zero lock-in stress.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <PondRippleLink
                href="/free-trial"
                onClick={() => trackEvent('cta_click', { location: 'hero_primary' })}
                className="inline-flex h-12 items-center justify-center bg-[var(--accent)] px-8 text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap"
              >
                <span>{SITE_CONFIG.hero.primaryCta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </PondRippleLink>

              <a
                href={SITE_CONFIG.primaryPhoneHref}
                onClick={() => trackEvent('call_click', { location: 'hero_secondary' })}
                className="inline-flex h-12 items-center justify-center gap-2.5 border border-white/25 bg-[#0B0B0A]/75 px-7 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors font-mono tabular-nums whitespace-nowrap"
              >
                <Phone className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>{SITE_CONFIG.primaryPhoneDisplay}</span>
              </a>
            </motion.div>
          </div>

          {/* Right Quiet Editorial Cue & Accessible Video Toggle */}
          <div className="lg:col-span-4 flex flex-row items-center justify-between lg:flex-col lg:items-end lg:justify-end gap-3.5">
            <div className="text-xs text-[var(--text-secondary)] lg:text-right space-y-0.5">
              <div className="font-mono text-[var(--text-primary)] tabular-nums">
                Mon–Sat 6:00 AM – 11:00 PM
              </div>
              <div>Sun 7:00 AM – 1:00 PM · ₹49 Day Pass via FlexIndia</div>
            </div>

            {!prefersReduced && (
              <button
                type="button"
                onClick={togglePlayback}
                aria-label={
                  isPlaying
                    ? 'Pause background gym walkthrough video'
                    : 'Play background gym walkthrough video'
                }
                className="inline-flex h-10 items-center gap-2 border border-white/20 bg-[#0B0B0A]/80 px-4 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors whitespace-nowrap cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    <span>Pause Film</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    <span>Play Film</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Architectural Proof Ledger */}
      <div className="border-t border-white/12 bg-[#0B0B0A]/94">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-x divide-y divide-white/10 sm:divide-y-0 lg:grid-cols-4">
          {SITE_CONFIG.trustStats.map((stat) => (
            <div key={stat.label} className="px-4 py-4 sm:px-8 lg:px-10 lg:py-5">
              <div className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-none text-[var(--text-primary)] tabular-nums">
                {stat.value}
                <span className="text-[var(--accent)]">{stat.suffix}</span>
              </div>
              <div className="mt-1.5 text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                {stat.label}
              </div>
              <div className="mt-0.5 text-[11px] sm:text-xs text-[var(--text-secondary)]">
                {stat.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
