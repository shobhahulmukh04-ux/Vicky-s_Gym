'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, MapPin, Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SITE_CONFIG } from '@/lib/config/site';
import { LOCATIONS } from '@/lib/config/location-data';
import { trackEvent } from '@/lib/analytics';
import { useConcierge } from '@/components/providers/ConciergeProvider';
import { cn } from '@/lib/utils';

export function Header() {
  const pathname = usePathname();
  const { openConcierge } = useConcierge();
  const [scrolled, setScrolled] = useState(false);
  const [locationsOpenPath, setLocationsOpenPath] = useState<string | null>(null);
  const [mobileMenuOpenPath, setMobileMenuOpenPath] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const locationsOpen = locationsOpenPath === pathname;
  const mobileMenuOpen = mobileMenuOpenPath === pathname;

  const setLocationsOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setLocationsOpenPath((prevPath) => {
      const current = prevPath === pathname;
      const target = typeof next === 'function' ? next(current) : next;
      return target ? pathname : null;
    });
  };

  const setMobileMenuOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setMobileMenuOpenPath((prevPath) => {
      const current = prevPath === pathname;
      const target = typeof next === 'function' ? next(current) : next;
      return target ? pathname : null;
    });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setLocationsOpenPath(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLocationsOpenPath(null);
        setMobileMenuOpenPath(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navItems = [
    { label: 'Membership', href: '/pricing' },
    { label: 'Coaches', href: '/trainers' },
    { label: 'Sanctuary', href: '/gallery' },
    { label: 'Journal', href: '/blog' },
  ];

  const isHome = pathname === '/';
  const isFloatingOverHero = isHome && !scrolled && !mobileMenuOpen;

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-50 h-[76px] w-full transition-all duration-300',
        isFloatingOverHero
          ? 'bg-transparent border-b border-transparent'
          : 'bg-[#150D10]/90 backdrop-blur-md border-b border-white/[0.08]'
      )}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 lg:gap-8 px-5 sm:px-8 lg:px-12">
        {/* Zone 1: Sculptural Double-Ring Architectural Crest + Slender Cormorant Wordmark */}
        <Link
          href="/"
          className="group inline-flex items-center gap-3 whitespace-nowrap shrink-0"
        >
          <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#150D10] transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/images/syro-monogram-2026.jpg"
              alt="SYRO architectural monogram"
              width={40}
              height={40}
              priority
              referrerPolicy="no-referrer"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="font-display text-[26px] font-light uppercase tracking-[0.30em] text-[#F4EFE6] group-hover:text-[var(--accent)] transition-colors leading-none">
            SYRO
          </span>
        </Link>

        {/* Zone 2: 5 Clean Single-Line Editorial Navigation Links */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-10">
          <div
            className="relative"
            ref={dropdownRef}
            onMouseEnter={() => setLocationsOpen(true)}
            onMouseLeave={() => setLocationsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setLocationsOpen((v) => !v)}
              aria-expanded={locationsOpen}
              aria-haspopup="menu"
              className={cn(
                'inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-[11px] font-medium uppercase tracking-[0.20em] transition-colors py-2 cursor-pointer',
                pathname.startsWith('/locations')
                  ? 'text-[#F4EFE6] underline decoration-[var(--accent)] decoration-1 underline-offset-8'
                  : 'text-[#F4EFE6]/78 hover:text-[#F4EFE6]'
              )}
            >
              <span>Clubs</span>
              <ChevronDown
                className={cn(
                  'h-3.5 w-3.5 transition-transform duration-150',
                  locationsOpen && 'rotate-180'
                )}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {locationsOpen && (
                <motion.div
                  role="menu"
                  aria-label="SYRO Mumbai Sanctuaries"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-0 top-full pt-3 w-[540px]"
                >
                  <div className="border border-white/15 bg-[#150D10]/98 backdrop-blur-xl p-4 shadow-[0_24px_64px_rgba(0,0,0,0.65)]">
                    <div className="flex items-center justify-between px-1 pb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent)] border-b border-white/10">
                      <span>Mumbai Private Sanctuaries</span>
                      <span className="text-[var(--text-secondary)]">4.9★ · Open Daily</span>
                    </div>
                    <div className="mt-3.5 grid grid-cols-2 gap-3">
                      {LOCATIONS.map((loc) => (
                        <Link
                          key={loc.slug}
                          role="menuitem"
                          href={`/locations/${loc.slug}`}
                          onClick={() => setLocationsOpen(false)}
                          className="group block border border-white/10 bg-[#1E1317]/80 hover:border-[var(--accent)]/60 transition-colors overflow-hidden"
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#150D10]">
                            <Image
                              src={loc.heroImage}
                              alt={loc.heroAlt}
                              fill
                              sizes="240px"
                              referrerPolicy="no-referrer"
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#150D10]/85 via-transparent to-transparent" />
                            <span className="absolute bottom-2 left-2.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#F4EFE6]/90">
                              {loc.area}
                            </span>
                          </div>
                          <div className="p-3">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-display text-lg font-normal text-[#F4EFE6] group-hover:text-[var(--accent)] transition-colors">
                                {loc.shortName}
                              </span>
                              <MapPin
                                className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                                aria-hidden="true"
                              />
                            </div>
                            <div className="mt-1 font-mono text-[10px] text-[var(--text-secondary)] truncate tabular-nums">
                              {loc.hoursWeekday.replace('Mon–Sat: ', '')}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-3.5 flex items-center justify-between border-t border-white/10 pt-3 px-1">
                      <span className="text-[11px] text-[var(--text-secondary)]">
                        Ice Plunge · Red-Light Salt Sauna · SYRO Eats
                      </span>
                      <Link
                        role="menuitem"
                        href="/locations"
                        onClick={() => setLocationsOpen(false)}
                        className="font-mono text-[10.5px] uppercase tracking-[0.16em] font-semibold text-[var(--accent)] hover:text-[#F4EFE6] transition-colors whitespace-nowrap"
                      >
                        Club Atlas →
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'whitespace-nowrap shrink-0 text-[11px] font-medium uppercase tracking-[0.20em] transition-colors py-2',
                  active
                    ? 'text-[#F4EFE6] underline decoration-[var(--accent)] decoration-1 underline-offset-8'
                    : 'text-[#F4EFE6]/78 hover:text-[#F4EFE6]'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Sculpted Warm Silk Ivory Capsule CTA (opens instant Luxury Concierge Drawer) */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              trackEvent('cta_click', { location: 'header_book_trial' });
              openConcierge({ source: 'header_cta' });
            }}
            className="inline-flex h-10 shrink-0 items-center justify-center rounded-full whitespace-nowrap bg-[#F4EFE6] px-5 sm:px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#150D10] hover:bg-[var(--accent)] transition-colors cursor-pointer"
          >
            <span className="sm:hidden">Book Tour</span>
            <span className="hidden sm:inline">Book Private Tour</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F4EFE6]/25 bg-[#150D10]/40 text-[#F4EFE6] hover:bg-white/[0.08] lg:hidden transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-x-0 top-[76px] bottom-0 z-50 overflow-y-auto bg-[var(--surface-950)] border-t border-white/10 px-5 py-6 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="space-y-6">
              <div>
                <div className="mb-3 text-xs font-semibold text-[var(--text-secondary)]">
                  Mumbai Sanctuaries
                </div>
                <div className="divide-y divide-white/10 border-y border-white/10">
                  {LOCATIONS.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/locations/${loc.slug}`}
                      className="flex min-h-[48px] items-center justify-between py-3 text-sm font-semibold text-[var(--text-primary)]"
                    >
                      <span>{loc.shortName}</span>
                      <span className="text-xs text-[var(--text-secondary)]">{loc.area}</span>
                    </Link>
                  ))}
                  <Link
                    href="/locations"
                    className="flex min-h-[44px] items-center py-2.5 text-sm font-semibold text-[var(--accent)]"
                  >
                    All Clubs &amp; Directions →
                  </Link>
                </div>
              </div>

              <div className="space-y-1">
                {[
                  { label: 'Membership Tiers', href: '/pricing' },
                  { label: 'Performance Coaches', href: '/trainers' },
                  { label: 'Sanctuary Lookbook', href: '/gallery' },
                  { label: 'Member Progress', href: '/transformations' },
                  { label: 'Journal & Guides', href: '/blog' },
                  { label: 'About SYRO', href: '/about' },
                  { label: 'FAQ', href: '/faq' },
                  { label: 'Concierge & Clubs', href: '/contact' },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex min-h-[44px] items-center justify-between text-base font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                  >
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>

              <div className="border-t border-white/10 pt-5 space-y-3 pb-10">
                <Link
                  href="/free-trial"
                  className="flex h-12 w-full items-center justify-center rounded-full bg-[#F4EFE6] text-xs font-semibold uppercase tracking-[0.16em] text-[#150D10] hover:bg-[var(--accent)] transition-colors"
                >
                  Book Private Club Tour
                </Link>
                <a
                  href={SITE_CONFIG.primaryPhoneHref}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/20 text-sm font-semibold text-[var(--text-primary)] font-mono tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>Call {SITE_CONFIG.primaryPhoneDisplay}</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
