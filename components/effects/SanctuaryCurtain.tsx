'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

/**
 * SanctuaryCurtain — 0.85s Imperial Oxblood opening veil inspired by ERA Residence & Pasqua.
 * Auto-skips on prefers-reduced-motion, ?autostart=1, and repeat session navigations so it
 * never impedes accessibility or returning visitors.
 */
export function SanctuaryCurtain() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    if (typeof window === 'undefined') return;

    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return;

    try {
      if (window.sessionStorage.getItem('syro_curtain_seen') === '1') return;
      window.sessionStorage.setItem('syro_curtain_seen', '1');
    } catch {
      // Ignore restricted storage contexts
    }

    const showFrame = window.requestAnimationFrame(() => setVisible(true));
    const hideTimer = window.setTimeout(() => setVisible(false), 880);

    return () => {
      window.cancelAnimationFrame(showFrame);
      window.clearTimeout(hideTimer);
    };
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: '0%' }}
          animate={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[95] flex flex-col items-center justify-center bg-[#150D10] text-[#F4EFE6] pointer-events-none select-none will-change-transform"
        >
          {/* Subtle Imperial Bordeaux ambient vignette */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_48%,rgba(114,27,46,0.28)_0%,transparent_70%)]" />

          {/* Delicate chamfered architectural frame */}
          <div className="pointer-events-none absolute inset-6 sm:inset-10 border border-[#E5CBB8]/18" />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center gap-5"
          >
            <div className="relative h-20 w-20 overflow-hidden rounded-full bg-[#150D10]">
              <Image
                src="/images/syro-monogram-2026.jpg"
                alt=""
                width={80}
                height={80}
                priority
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="text-center">
              <div className="font-display text-3xl sm:text-4xl font-light uppercase tracking-[0.38em] text-[#F4EFE6] pl-[0.38em]">
                SYRO
              </div>
              <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.28em] text-[#E5CBB8]/80">
                Mindspace · Thakur Village
              </div>
            </div>

            <div className="mt-2 h-[1px] w-28 overflow-hidden bg-white/15">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-[#E5CBB8]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
