'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  RotateCcw,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EQUIPMENT_GALLERY } from '@/lib/config/site';
import { FlashlightSurface } from '@/components/effects/FlashlightSurface';
import { useConcierge } from '@/components/providers/ConciergeProvider';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

const EXHIBITION_MATERIALS = [
  'Imported Biomechanics · Matte Slate & Acoustic Timber',
  'Full-Length Sprint Turf · Weighted Performance Sleds',
  'Basalt 4°C Cold Plunge · Backlit Himalayan Salt Brick 65°C',
  'Honed Travertine Counter · Brushed Brass & Matcha Bar',
  'Dual Cable Architecture · Zero-Crowd Strength Bay',
  'Private 1-on-1 Coaching · Acoustic Mind-Body Studio',
];

const SHORT_PLATE_LABELS = [
  '01 Floor',
  '02 Sprint Track',
  '03 Ice & Sauna',
  '04 SYRO Eats',
  '05 Strength Bay',
  '06 Coaching',
];

interface TrailStamp {
  uid: number;
  galleryIdx: number;
  /** Percentage X (14..86) inside the stage so plates stay framed on all viewports */
  xPct: number;
  /** Percentage Y (20..78) inside the stage */
  yPct: number;
  rotate: number;
  aspect: 'landscape' | 'portrait';
}

const INITIAL_STAMPS: TrailStamp[] = [
  { uid: 1, galleryIdx: 0, xPct: 24, yPct: 46, rotate: -4.5, aspect: 'landscape' },
  { uid: 2, galleryIdx: 1, xPct: 50, yPct: 52, rotate: 1.5, aspect: 'portrait' },
  { uid: 3, galleryIdx: 2, xPct: 76, yPct: 44, rotate: 4.2, aspect: 'landscape' },
];

const MAX_ACTIVE_STAMPS = 8;
const SPAWN_DISTANCE_PX = 84;

/**
 * PhotoTrailStage — Interactive Museum Cursor Photo Trail (meermohsin.me × pasqua.it × magische-spiegelungen.de).
 * Sweeping the pointer across the dark architectural canvas paints floating, momentum-tilted club
 * photography plates with spring entrance physics and layered decay. Pre-seeded with 3 framed plates
 * for instant editorial balance, plus direct click-to-inspect fullscreen lightbox & bottom plate index.
 */
export function PhotoTrailStage() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const lastSpawnPosRef = useRef<{ x: number; y: number } | null>(null);
  const uidCounterRef = useRef(10);
  const galleryCursorRef = useRef(3);
  const prefersReduced = useReducedMotion();
  const { openConcierge } = useConcierge();

  const [stamps, setStamps] = useState<TrailStamp[]>(INITIAL_STAMPS);
  const [activeIdx, setActiveIdx] = useState<number>(2);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const spawnStampAt = useCallback(
    (
      clientX: number,
      clientY: number,
      dx = 0,
      forcedGalleryIdx?: number
    ) => {
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const rawXPct = ((clientX - rect.left) / rect.width) * 100;
      const rawYPct = ((clientY - rect.top) / rect.height) * 100;

      // Clamp comfortably inside stage so painted museum plates never clip harshly off-canvas
      const xPct = Math.min(84, Math.max(16, rawXPct));
      const yPct = Math.min(76, Math.max(22, rawYPct));

      const nextGalleryIdx =
        typeof forcedGalleryIdx === 'number'
          ? forcedGalleryIdx
          : galleryCursorRef.current % EQUIPMENT_GALLERY.length;

      if (typeof forcedGalleryIdx !== 'number') {
        galleryCursorRef.current = (galleryCursorRef.current + 1) % EQUIPMENT_GALLERY.length;
      }

      const uid = ++uidCounterRef.current;
      const velocityTilt =
        dx !== 0
          ? Math.max(-8.5, Math.min(8.5, dx * 0.12))
          : ((uid % 5) - 2) * 2.4;

      const nextStamp: TrailStamp = {
        uid,
        galleryIdx: nextGalleryIdx,
        xPct,
        yPct,
        rotate: prefersReduced ? 0 : velocityTilt,
        aspect: nextGalleryIdx % 2 === 1 ? 'portrait' : 'landscape',
      };

      setActiveIdx(nextGalleryIdx);
      setHasInteracted(true);
      setStamps((prev) => {
        const next = [...prev, nextStamp];
        return next.length > MAX_ACTIVE_STAMPS
          ? next.slice(next.length - MAX_ACTIVE_STAMPS)
          : next;
      });
    },
    [prefersReduced]
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const prev = lastSpawnPosRef.current;
    if (!prev) {
      lastSpawnPosRef.current = { x: e.clientX, y: e.clientY };
      return;
    }

    const dx = e.clientX - prev.x;
    const dy = e.clientY - prev.y;
    const dist = Math.hypot(dx, dy);

    if (dist >= SPAWN_DISTANCE_PX) {
      lastSpawnPosRef.current = { x: e.clientX, y: e.clientY };
      spawnStampAt(e.clientX, e.clientY, dx);
    }
  };

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, a')) return;
    lastSpawnPosRef.current = { x: e.clientX, y: e.clientY };
    spawnStampAt(e.clientX, e.clientY, 0);
  };

  const summonPlateCenter = (galleryIdx: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const jitterX = (((galleryIdx * 17) % 15) - 7) * 0.01;
    const jitterY = (((galleryIdx * 13) % 11) - 5) * 0.01;
    const cx = rect.left + rect.width * (0.5 + jitterX);
    const cy = rect.top + rect.height * (0.48 + jitterY);
    spawnStampAt(cx, cy, (galleryIdx % 2 === 0 ? -1 : 1) * 18, galleryIdx);
  };

  const handleResetCanvas = () => {
    lastSpawnPosRef.current = null;
    galleryCursorRef.current = 3;
    setStamps(INITIAL_STAMPS);
    setActiveIdx(2);
    setHasInteracted(false);
  };

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % EQUIPMENT_GALLERY.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + EQUIPMENT_GALLERY.length) % EQUIPMENT_GALLERY.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx]);

  const activePlate = EQUIPMENT_GALLERY[activeIdx] || EQUIPMENT_GALLERY[0];
  const lightboxPlate = lightboxIdx !== null ? EQUIPMENT_GALLERY[lightboxIdx] : null;

  return (
    <section
      id="floor-lookbook"
      aria-labelledby="floor-trail-heading"
      className="scroll-mt-[72px] bg-[var(--surface-950)] text-[var(--text-primary)] border-t border-white/10 overflow-hidden"
    >
      <FlashlightSurface beamRadius={580} className="w-full">
        <div className="mx-auto max-w-[1440px] px-4 pt-24 pb-8 sm:px-8 lg:px-12 lg:pt-32">
          {/* Curatorial Header */}
          <div className="flex flex-col gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
                06 · Walk the Sanctuary · Interactive Photo Trail
              </p>
              <h2
                id="floor-trail-heading"
                className="mt-4 font-display font-light leading-[0.94] tracking-[-0.025em] text-[clamp(2.8rem,5.4vw,5rem)] text-[var(--text-primary)]"
              >
                Precision iron. Ice plunge.{' '}
                <em className="italic font-light text-[var(--accent)]">Red-light salt sauna.</em>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)] tabular-nums">
                {hasInteracted ? 'Painting Sanctuary' : 'Move Cursor to Paint'} · 0
                {activeIdx + 1} / 0{EQUIPMENT_GALLERY.length}
              </span>
              <button
                type="button"
                onClick={handleResetCanvas}
                aria-label="Reset photo trail stage"
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/18 bg-[var(--surface-900)] px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setLightboxIdx(activeIdx);
                  trackEvent('gallery_plate_inspect', { id: activePlate.id });
                }}
                aria-label={`Inspect ${activePlate.title} fullscreen`}
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#F4EFE6]/25 bg-[#F4EFE6] px-4 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#150D10] hover:bg-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Inspect Active</span>
              </button>
            </div>
          </div>

          {/* Interactive Full-Bleed Photo Trail Canvas */}
          <div
            ref={stageRef}
            data-testid="photo-trail-stage"
            data-cursor="PAINT"
            onPointerMove={handlePointerMove}
            onPointerDown={handleStagePointerDown}
            className="relative mt-8 h-[520px] sm:h-[590px] lg:h-[650px] w-full overflow-hidden border border-white/12 bg-[radial-gradient(ellipse_75%_65%_at_50%_48%,rgba(114,27,46,0.22)_0%,rgba(21,13,16,0.98)_76%)] select-none"
          >
            {/* Subtle Architectural Hairline Grid & Corner Crosshairs */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.16] bg-[linear-gradient(to_right,rgba(244,239,230,0.25)_1px,transparent_1px),linear-gradient(to_bottom,rgba(244,239,230,0.25)_1px,transparent_1px)] bg-[size:120px_120px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 sm:inset-6 border border-[#F4EFE6]/8"
            />

            {/* Top-Left Live Plate Telemetry */}
            <div className="pointer-events-none absolute top-6 left-6 sm:top-8 sm:left-8 z-20 max-w-sm">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent)] tabular-nums">
                Active Plate · Fig. 0{activeIdx + 1} · {activePlate.branch}
              </div>
              <div className="mt-1 font-display text-xl sm:text-2xl font-light text-[#F4EFE6]">
                {activePlate.title}
              </div>
              <div className="mt-0.5 font-display italic text-xs sm:text-sm text-[var(--text-secondary)]">
                {EXHIBITION_MATERIALS[activeIdx % EXHIBITION_MATERIALS.length]}
              </div>
            </div>

            {/* Top-Right Quiet Gesture Prompt */}
            <div className="pointer-events-none absolute top-6 right-6 sm:top-8 sm:right-8 z-20 hidden sm:block text-right font-mono text-[10px] uppercase tracking-[0.20em] text-[#F4EFE6]/65">
              <div>Glide cursor to unveil spaces</div>
              <div className="mt-1 text-[var(--accent)]">Click any plate to enlarge</div>
            </div>

            {/* Centerpiece Subtle Prompt (Visible Behind Painted Plates) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center px-6 text-center"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.30em] text-[var(--accent)]/75">
                Mindspace Malad West · Thakur Village
              </span>
              <span className="mt-3 font-display font-light italic text-[clamp(2rem,4.5vw,3.8rem)] leading-[1.05] text-[#F4EFE6]/25 max-w-2xl">
                Sweep across the sanctuary floor
              </span>
            </div>

            {/* Painted Floating Museum Plates */}
            <AnimatePresence initial={false}>
              {stamps.map((stamp, stackPos) => {
                const item = EQUIPMENT_GALLERY[stamp.galleryIdx];
                const isNewest = stackPos === stamps.length - 1;
                const ageFromTop = stamps.length - 1 - stackPos;
                const dimmedOpacity = Math.max(0.42, 1 - ageFromTop * 0.09);

                return (
                  <motion.button
                    key={stamp.uid}
                    type="button"
                    data-testid="trail-photo-card"
                    aria-label={`Inspect ${item.title} (${item.branch})`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveIdx(stamp.galleryIdx);
                      setLightboxIdx(stamp.galleryIdx);
                      trackEvent('gallery_plate_inspect', { id: item.id, mode: 'trail_click' });
                    }}
                    initial={
                      prefersReduced
                        ? { opacity: 1, scale: 1 }
                        : { opacity: 0, scale: 0.72, rotate: stamp.rotate * 1.4 }
                    }
                    animate={{
                      opacity: dimmedOpacity,
                      scale: isNewest ? 1 : Math.max(0.88, 1 - ageFromTop * 0.025),
                      rotate: stamp.rotate,
                    }}
                    exit={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.84, y: 18 }
                    }
                    transition={{
                      type: 'spring',
                      stiffness: 260,
                      damping: 24,
                      mass: 0.72,
                    }}
                    style={{
                      left: `${stamp.xPct}%`,
                      top: `${stamp.yPct}%`,
                      zIndex: 10 + stackPos,
                    }}
                    className={cn(
                      'group absolute -translate-x-1/2 -translate-y-1/2 overflow-hidden border bg-[#1B1115] p-1.5 sm:p-2 text-left shadow-[0_28px_68px_rgba(7,3,5,0.68)] transition-colors duration-200 cursor-pointer will-change-transform',
                      isNewest
                        ? 'border-[var(--accent)]/65'
                        : 'border-[#F4EFE6]/16 hover:border-[var(--accent)]/60',
                      stamp.aspect === 'portrait'
                        ? 'w-[195px] sm:w-[245px] lg:w-[275px]'
                        : 'w-[245px] sm:w-[320px] lg:w-[375px]'
                    )}
                  >
                    <div
                      className={cn(
                        'relative w-full overflow-hidden bg-[#150D10]',
                        stamp.aspect === 'portrait' ? 'aspect-[4/5]' : 'aspect-[16/10]'
                      )}
                    >
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 250px, 380px"
                        referrerPolicy="no-referrer"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#150D10]/75 via-transparent to-transparent"
                      />
                      <span className="absolute top-2.5 left-2.5 font-mono text-[9.5px] uppercase tracking-[0.20em] text-[#F4EFE6]/90">
                        Fig. 0{stamp.galleryIdx + 1}
                      </span>
                      <span className="absolute top-2.5 right-2.5 inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/25 bg-[#150D10]/65 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="h-3 w-3 text-[#F4EFE6]" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="flex items-baseline justify-between gap-2 px-1 pt-2 pb-0.5">
                      <span className="font-display text-sm sm:text-base font-normal text-[#F4EFE6] truncate">
                        {item.title}
                      </span>
                      <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--accent)] shrink-0">
                        {item.branch.split(' ')[0]}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </AnimatePresence>

            {/* Desktop Overlaid Plate Index Dock */}
            <div className="hidden lg:flex absolute inset-x-6 bottom-5 z-30 items-center justify-between gap-2 border border-white/12 bg-[#150D10]/92 px-4 py-2.5">
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label="Summon sanctuary plate"
              >
                {EQUIPMENT_GALLERY.map((item, idx) => {
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        summonPlateCenter(idx);
                      }}
                      aria-pressed={active}
                      className={cn(
                        'h-8 rounded-full px-3 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors whitespace-nowrap cursor-pointer border',
                        active
                          ? 'border-[#F4EFE6] bg-[#F4EFE6] text-[#150D10] font-semibold'
                          : 'border-white/15 bg-[#1E1317] text-[#F4EFE6]/78 hover:border-[var(--accent)] hover:text-[#F4EFE6]'
                      )}
                    >
                      {SHORT_PLATE_LABELS[idx] || `0${idx + 1}`}
                    </button>
                  );
                })}
              </div>

              <span className="hidden xl:inline font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                Tap canvas or select plate · Click photo to inspect
              </span>
            </div>
          </div>

          {/* Mobile & Tablet Plate Index Dock (Cleanly Below Canvas, Zero Overlap) */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5 border border-white/12 bg-[#1B1115] p-3 lg:hidden">
            {EQUIPMENT_GALLERY.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={`mobile-${item.id}`}
                  type="button"
                  onClick={() => summonPlateCenter(idx)}
                  aria-pressed={active}
                  className={cn(
                    'h-8 rounded-full px-3 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors whitespace-nowrap cursor-pointer border',
                    active
                      ? 'border-[#F4EFE6] bg-[#F4EFE6] text-[#150D10] font-semibold'
                      : 'border-white/15 bg-[#150D10] text-[#F4EFE6]/78 hover:border-[var(--accent)]'
                  )}
                >
                  {SHORT_PLATE_LABELS[idx] || `0${idx + 1}`}
                </button>
              );
            })}
          </div>

          {/* Bottom Exhibition Footer Bar */}
          <div className="mt-8 pb-24 lg:pb-32 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-[var(--text-secondary)] max-w-xl">
              Six curated performance &amp; recovery environments across Mindspace (Malad West) and
              Thakur Village — glide across the canvas to reveal each zone or tap any plate to
              inspect in full detail.
            </p>
            <Link
              href="/gallery"
              onClick={() => trackEvent('cta_click', { location: 'photo_trail_gallery' })}
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-[#F4EFE6]/25 bg-[var(--surface-950)] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
            >
              <span>Open Full Floor Gallery</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </FlashlightSurface>

      {/* Fullscreen Museum Plate Inspector Lightbox */}
      <AnimatePresence>
        {lightboxPlate && lightboxIdx !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxPlate.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[92] flex flex-col justify-between bg-[#150D10]/96 backdrop-blur-xl p-5 sm:p-10"
          >
            <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between gap-4 border-b border-white/12 pb-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent)] tabular-nums">
                SYRO Archive · Fig. 0{lightboxIdx + 1} / 0{EQUIPMENT_GALLERY.length} ·{' '}
                {lightboxPlate.branch}
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close plate inspector"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#F4EFE6] hover:border-[var(--accent)] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mx-auto my-6 relative w-full max-w-[1120px] flex-1 min-h-[280px] max-h-[65vh] border border-white/15 bg-[#1C1216] overflow-hidden">
              <Image
                src={lightboxPlate.image}
                alt={lightboxPlate.alt}
                fill
                sizes="90vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>

            <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-4 border-t border-white/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-light text-[#F4EFE6]">
                  {lightboxPlate.title}
                </h3>
                <p className="mt-1 font-display italic text-sm text-[var(--text-secondary)]">
                  {EXHIBITION_MATERIALS[lightboxIdx % EXHIBITION_MATERIALS.length]}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + EQUIPMENT_GALLERY.length) % EQUIPMENT_GALLERY.length
                    )
                  }
                  aria-label="Previous plate"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#F4EFE6] hover:border-[var(--accent)] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % EQUIPMENT_GALLERY.length)
                  }
                  aria-label="Next plate"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#F4EFE6] hover:border-[var(--accent)] cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLightboxIdx(null);
                    openConcierge({ source: `gallery_plate_${lightboxPlate.id}` });
                  }}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-[#F4EFE6] px-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#150D10] hover:bg-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Visit This Zone</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
