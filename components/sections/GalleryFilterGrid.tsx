'use client';

import React, { useState } from 'react';
import { EQUIPMENT_GALLERY, type GalleryItem } from '@/lib/config/site';
import { EquipmentShowcase } from '@/components/sections/EquipmentShowcase';
import { cn } from '@/lib/utils';

type GalleryCategory = 'All' | GalleryItem['category'];

const CATEGORIES: GalleryCategory[] = ['All', 'Floor', 'Strength', 'Track', 'Recovery', 'Nutrition'];

export function GalleryFilterGrid() {
  const [category, setCategory] = useState<GalleryCategory>('All');

  const items =
    category === 'All'
      ? EQUIPMENT_GALLERY
      : EQUIPMENT_GALLERY.filter((item) => item.category === category);

  return (
    <div>
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 pb-6">
        <div
          role="tablist"
          aria-label="Filter sanctuary photos by zone"
          className="flex flex-wrap gap-2 border-y border-white/10 py-4"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={cn(
                  'h-9 px-4 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer',
                  active
                    ? 'bg-[var(--accent)] text-[var(--accent-fg)] font-bold'
                    : 'border border-white/15 bg-[#111114] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <EquipmentShowcase items={items} showHeader={false} showSeeAllLink={false} />
    </div>
  );
}
