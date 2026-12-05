'use client';

import React, { useCallback, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EQUIPMENT_GALLERY } from '@/lib/config/site';
import { FlashlightSurface } from '@/components/effects/FlashlightSurface';
import { FollowCursorLabel } from '@/components/effects/FollowCursorLabel';
import { trackEvent } from '@/lib/analytics';

interface TrailCard {
  uid: number;
  x: number;
  y: number;
  rotate: number;
  image: string;
  title: string;
  branch: string;
}

const AMBIENT_PRINTS = [
  {
    item: EQUIPMENT_GALLERY[0],
    posClass: 'left-10 top-48 -rotate-[4deg]',
  },
  {
    item: EQUIPMENT_GALLERY[2] ?? EQUIPMENT_GALLERY[1],
    posClass: 'right-10 top-48 rotate-[4deg]',
  },
];

const BRANCH_ZONES = [
  { label: 'Kokanipada Flagship', index: 0 },
  { label: 'C.S. Road Studio', index: 2 },
  { label: 'Maratha Colony', index: 1 },
  { label: 'Malad East', index: 3 },
];

/**
 * PhotoTrailStage — Editorial cursor photo-trail experience ("Walk the Floor").
 * Displays curated ambient lookbook plates at rest so the stage is never an empty void,
 * and spawns momentum-angled liquid-glass prints as the cursor glides or branch tabs are clicked.
 */
export function PhotoTrailStage() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const lastSpawnRef = useRef<{ x: number; y: number }>({ x: -999, y: -999 });
  const indexRef = useRef(0);
  const uidRef = useRef(1);
  const prefersReduced = useReducedMotion();

  const [trails, setTrails] = useState<TrailCard[]>([]);
  const [activeZone, setActiveZone] = useState<number | null>(null);

  const spawnCard = useCallback((x: number, y: number, tilt: number, forcedIdx?: number) => {
    const idx =
      forcedIdx !== undefined
        ? forcedIdx % EQUIPMENT_GALLERY.length
        : indexRef.current % EQUIPMENT_GALLERY.length;
    if (forcedIdx === undefined) {
      indexRef.current += 1;
    }

    const rect = stageRef.current?.getBoundingClientRect();
    const maxLeft = rect ? Math.max(48, rect.width - 276) : 1120;
    const maxTop = rect ? Math.max(168, rect.height - 370) : 290;

    const clampedX = Math.max(32, Math.min(x - 122, maxLeft));
    const clampedY = Math.max(156, Math.min(y - 92, maxTop));

    const item = EQUIPMENT_GALLERY[idx];
    const uid = uidRef.current++;

    const card: TrailCard = {
      uid,
      x: clampedX,
      y: clampedY,
      rotate: tilt,
      image: item.image,
      title: item.title,
      branch: item.branch,
    };

    setTrails((prev) => [...prev.slice(-5), card]);

    window.setTimeout(() => {
      setTrails((prev) => prev.filter((c) => c.uid !== uid));
    }, 2400);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const dx = x - lastSpawnRef.current.x;
    const dy = y - lastSpawnRef.current.y;
    const dist = Math.hypot(dx, dy);

    if (dist < 72) return;

    lastSpawnRef.current = { x, y };
    const tilt = Math.max(-9, Math.min(9, dx * 0.065));
    spawnCard(x, y, tilt);
  };

  const handleZonePreview = (zoneIdx: number) => {
    setActiveZone(zoneIdx);
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const positions = [
      { xRatio: 0.24, yRatio: 0.44, tilt: -5 },
      { xRatio: 0.48, yRatio: 0.42, tilt: 4 },
      { xRatio: 0.74, yRatio: 0.44, tilt: -4 },
      { xRatio: 0.62, yRatio: 0.46, tilt: 5 },
    ];
    const slot = positions[zoneIdx % positions.length];
    spawnCard(rect.width * slot.xRatio, rect.height * slot.yRatio, slot.tilt, zoneIdx);
  };

  const hasActiveTrails = trails.length > 0;

  return (
    <section
      id="floor-lookbook"
      aria-labelledby="floor-trail-heading"
      className="bg-[#0B0B0A] text-[var(--text-primary)] border-t border-white/10"
    >
      <FlashlightSurface beamRadius={520} className="w-full">
        <FollowCursorLabel label="Move to Explore">
          <div
            ref={stageRef}
            onMouseMove={handleMouseMove}
            className="relative mx-auto max-w-[1440px] px-4 py-20 sm:px-8 lg:px-12 lg:py-28 min-h-[560px] lg:min-h-[660px] flex flex-col justify-between overflow-hidden"
          >
            {/* Ambient Editorial Plates on Desktop (visible at rest so canvas never feels empty) */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 z-[5] hidden lg:block transition-opacity duration-500 ${
                hasActiveTrails ? 'opacity-20' : 'opacity-75'
              }`}
            >
              {AMBIENT_PRINTS.map(({ item, posClass }) => (
                <div
                  key={item.id}
                  className={`absolute w-[220px] border border-white/15 bg-[#131311] p-1.5 shadow-2xl ${posClass}`}
                >
                  <div className="liquid-glass-card relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="220px"
                      referrerPolicy="no-referrer"
                      className="object-cover brightness-90"
                    />
                  </div>
                  <div className="mt-1.5 px-1 text-[11px] font-medium text-[var(--text-secondary)] truncate">
                    {item.title}
                  </div>
                </div>
              ))}
            </div>

            {/* Live Cursor Photo Trail Layer (Desktop) */}
            <div
              aria-hidden="true"
              data-testid="photo-trail-layer"
              className="pointer-events-none absolute inset-0 z-10 hidden lg:block overflow-hidden"
            >
              <AnimatePresence>
                {trails.map((card) => (
                  <motion.div
                    key={card.uid}
                    data-testid="photo-trail-card"
                    initial={{ opacity: 0, scale: 0.78, rotate: card.rotate * 1.4 }}
                    animate={{ opacity: 1, scale: 1, rotate: card.rotate }}
                    exit={{ opacity: 0, scale: 0.9, y: 18 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      left: card.x,
                      top: card.y,
                    }}
                    className="absolute w-[244px] border border-white/25 bg-[#131311] p-1.5 shadow-2xl"
                  >
                    <div className="liquid-glass-card relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src={card.image}
                        alt=""
                        fill
                        sizes="244px"
                        referrerPolicy="no-referrer"
                        className="object-cover"
                      />
                    </div>
                    <div className="mt-1.5 flex items-center justify-between gap-2 px-1 text-[11px]">
                      <span className="font-medium text-[var(--text-primary)] truncate">
                        {card.title}
                      </span>
                      <span className="font-mono text-[10px] text-[var(--accent)] shrink-0">
                        {card.branch}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Top Header Row */}
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
              <p className="text-sm font-medium text-[var(--accent)]">
                06. Walk the Floor · Interactive Lookbook
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                <span className="hidden lg:inline">Glide cursor or pick a branch below · </span>
                6 Verified Training Zones
              </p>
            </div>

            {/* Monumental Center Display Statement */}
            <div className="relative z-20 my-14 text-center pointer-events-none">
              <h2
                id="floor-trail-heading"
                className="font-display font-extrabold leading-[0.92] tracking-[-0.015em] text-[clamp(3rem,7.8vw,6.25rem)] text-[var(--text-primary)] drop-shadow-[0_10px_32px_rgba(0,0,0,0.85)]"
              >
                Real steel. Cold AC.
                <br />
                <span className="text-[var(--accent)]">Outdoor conditioning turf.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-sm sm:text-base text-[var(--text-primary)]/85 drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)]">
                Olympic power racks in Kokanipada, commercial cardio and detox steam on C.S. Road,
                and weighted prowler sleds — inspect every zone before you walk in.
              </p>
            </div>

            {/* Mobile / Tablet Static Triptych */}
            <div className="relative z-20 mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:hidden">
              {EQUIPMENT_GALLERY.slice(0, 3).map((item) => (
                <div key={item.id} className="border border-white/12 bg-[#131311]">
                  <div className="liquid-glass-card relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-3.5 text-xs font-medium text-[var(--text-primary)]">
                    {item.title}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Interactive Branch Preview Controls + Gallery Link */}
            <div className="relative z-20 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                {BRANCH_ZONES.map((zone) => {
                  const isSelected = activeZone === zone.index;
                  return (
                    <button
                      key={zone.label}
                      type="button"
                      onClick={() => handleZonePreview(zone.index)}
                      className={`h-9 border px-3.5 text-xs font-medium transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--text-primary)]'
                          : 'border-white/15 bg-[#131311]/90 text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {zone.label}
                    </button>
                  );
                })}
              </div>

              <Link
                href="/gallery"
                onClick={() => trackEvent('cta_click', { location: 'photo_trail_gallery' })}
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 border border-white/25 bg-[#0B0B0A] px-6 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
              >
                <span>Open Full Floor Gallery</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </FollowCursorLabel>
      </FlashlightSurface>
    </section>
  );
}
