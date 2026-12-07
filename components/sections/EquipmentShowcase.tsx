'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { EQUIPMENT_GALLERY, type GalleryItem } from '@/lib/config/site';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

interface EquipmentShowcaseProps {
  items?: GalleryItem[];
  showHeader?: boolean;
  showSeeAllLink?: boolean;
}

export function EquipmentShowcase({
  items = EQUIPMENT_GALLERY,
  showHeader = true,
  showSeeAllLink = true,
}: EquipmentShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
  }, [items.length]);
  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section
      aria-labelledby={showHeader ? 'equipment-heading' : undefined}
      className="bg-[var(--surface-950)] text-[var(--text-primary)] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {showHeader && (
          <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between pb-12 border-b border-white/10 mb-12">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
                Inside the Sanctuary
              </p>
              <h2
                id="equipment-heading"
                className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.94] tracking-[-0.015em] sm:text-6xl"
              >
                Iron, indoor track &amp; contrast <span className="text-[var(--accent)]">recovery</span>.
              </h2>
            </div>

            {showSeeAllLink && (
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-primary)] border-b border-white/30 pb-1 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
              >
                <span>Open Full Floor Lookbook</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </Reveal>
        )}

        {/* Asymmetric Editorial Magazine Grid */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-12">
          {items.map((item, idx) => {
            const spanClass =
              items.length >= 6
                ? idx === 0
                  ? 'md:col-span-7'
                  : idx === 1
                    ? 'md:col-span-5 md:mt-10'
                    : idx === 2
                      ? 'md:col-span-5'
                      : idx === 3
                        ? 'md:col-span-7 md:-mt-6'
                        : 'md:col-span-6'
                : 'md:col-span-6';

            const aspectClass =
              idx === 0 || idx === 3
                ? 'aspect-[16/10]'
                : idx === 1
                  ? 'aspect-[4/5]'
                  : 'aspect-[4/3]';

            return (
              <figure key={item.id} className={cn('group flex flex-col', spanClass)}>
                <button
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    trackEvent('gallery_open', { image_id: item.id });
                  }}
                  aria-label={`Inspect photo plate: ${item.title}`}
                  className={cn(
                    'relative w-full overflow-hidden bg-[#111114] text-left focus-visible:ring-2 focus-visible:ring-[var(--accent)] cursor-pointer',
                    aspectClass
                  )}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    priority={idx === 0}
                    sizes={
                      idx === 0 || idx === 3
                        ? '(max-width: 768px) 100vw, 58vw'
                        : '(max-width: 768px) 100vw, 42vw'
                    }
                    referrerPolicy="no-referrer"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500"
                  />
                  <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center border border-white/20 bg-black/60 text-white backdrop-blur-sm group-hover:bg-[var(--accent)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent-fg)] transition-colors">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </button>

                <figcaption className="mt-3.5 flex items-baseline justify-between gap-4 border-t border-white/10 pt-3">
                  <div>
                    <div className="font-mono text-xs text-[var(--accent)]">
                      0{idx + 1} · {item.category} · {item.branch}
                    </div>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Architectural Fullscreen Lightbox */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Photo lightbox: ${activeItem.title}`}
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 bg-[#150D10]/94 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-5xl border border-white/15 bg-[#111114]"
            >
              <div className="relative aspect-[16/10] w-full bg-black">
                <Image
                  src={activeItem.image}
                  alt={activeItem.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col gap-4 border-t border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">
                    PLATE 0{activeIndex + 1} / 0{items.length} · {activeItem.branch}
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-[var(--text-primary)]">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)]">
                    {activeItem.caption}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[var(--text-primary)] hover:border-[var(--accent)]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[var(--text-primary)] hover:border-[var(--accent)]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={closeLightbox}
                    aria-label="Close photo lightbox"
                    className="inline-flex h-10 w-10 items-center justify-center bg-[var(--accent)] text-[var(--accent-fg)]"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
