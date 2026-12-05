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
import { cn } from '@/lib/utils';

export function Header() {
  const pathname = usePathname();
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
    const onScroll = () => setScrolled(window.scrollY > 24);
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
    { label: 'Pricing', href: '/pricing' },
    { label: 'Trainers', href: '/trainers' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Blog', href: '/blog' },
  ];

  const isHome = pathname === '/';

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-50 h-16 w-full transition-colors duration-200',
        scrolled || !isHome
          ? 'bg-[#0B0B0A]/94 border-b border-white/10'
          : 'bg-gradient-to-b from-[#0B0B0A]/80 to-transparent border-b border-transparent'
      )}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-8 lg:px-12">
        {/* Zone 1: Brand Mark + Wordmark (single clean link) */}
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0"
        >
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden border border-white/15 bg-[#0B0B0A] group-hover:border-[var(--accent)] transition-colors">
            <Image
              src="/images/brand-logo.png"
              alt="Vicky's Gym monogram emblem"
              width={36}
              height={36}
              priority
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </span>
          <span className="font-display text-2xl font-extrabold tracking-[0.02em] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
            Vicky&apos;s Gym
          </span>
        </Link>

        {/* Zone 2: 5 Clean Single-Line Navigation Links */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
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
                'inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-sm font-medium transition-colors py-2 cursor-pointer',
                pathname.startsWith('/locations')
                  ? 'text-[var(--text-primary)] underline decoration-[var(--accent)] decoration-2 underline-offset-8'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              )}
            >
              <span>Locations</span>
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
                  aria-label="Northern Mumbai branches"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 top-full pt-2 w-80"
                >
                  <div className="border border-white/15 bg-[#131311] p-2 shadow-2xl">
                    <div className="px-3 py-2 text-xs font-medium text-[var(--text-secondary)] border-b border-white/10">
                      Northern Mumbai Branches
                    </div>
                    <div className="mt-1 space-y-0.5">
                      {LOCATIONS.map((loc) => (
                        <Link
                          key={loc.slug}
                          role="menuitem"
                          href={`/locations/${loc.slug}`}
                          onClick={() => setLocationsOpen(false)}
                          className="flex items-start gap-2.5 px-3 py-2.5 text-sm hover:bg-white/[0.05] transition-colors"
                        >
                          <MapPin
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <div className="font-semibold text-[var(--text-primary)]">
                              {loc.shortName}
                            </div>
                            <div className="text-xs text-[var(--text-secondary)] truncate">
                              {loc.area} · {loc.hoursWeekday.replace('Mon–Sat: ', '')}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-2 border-t border-white/10 pt-2">
                      <Link
                        role="menuitem"
                        href="/locations"
                        onClick={() => setLocationsOpen(false)}
                        className="block px-3 py-2 text-xs font-semibold text-[var(--accent)] hover:bg-white/[0.05] transition-colors"
                      >
                        View all branches &amp; catchment map →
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
                  'whitespace-nowrap shrink-0 text-sm font-medium transition-colors py-2',
                  active
                    ? 'text-[var(--text-primary)] underline decoration-[var(--accent)] decoration-2 underline-offset-8'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA Action (+ Mobile Menu Toggle) */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/free-trial"
            onClick={() => trackEvent('cta_click', { location: 'header_book_trial' })}
            className="inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors"
          >
            Book Free Trial
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[var(--text-primary)] hover:bg-white/[0.06] lg:hidden transition-colors"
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
            className="fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto bg-[#0B0B0A] border-t border-white/10 px-5 py-6 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="space-y-6">
              <div>
                <div className="mb-3 text-xs font-semibold text-[var(--text-secondary)]">
                  Mumbai Branches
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
                    All Locations &amp; Directions →
                  </Link>
                </div>
              </div>

              <div className="space-y-1">
                {[
                  { label: 'Pricing & Plans', href: '/pricing' },
                  { label: 'Certified Trainers', href: '/trainers' },
                  { label: 'Floor & Equipment Gallery', href: '/gallery' },
                  { label: 'Transformations', href: '/transformations' },
                  { label: 'Blog & Fitness Guides', href: '/blog' },
                  { label: 'About Vicky’s Gym', href: '/about' },
                  { label: 'FAQ', href: '/faq' },
                  { label: 'Contact & Branches', href: '/contact' },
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
                  className="flex h-12 w-full items-center justify-center bg-[var(--accent)] text-sm font-semibold text-[var(--accent-fg)]"
                >
                  Book Your Free Trial
                </Link>
                <a
                  href={SITE_CONFIG.primaryPhoneHref}
                  className="flex h-12 w-full items-center justify-center gap-2 border border-white/15 text-sm font-semibold text-[var(--text-primary)] font-mono tabular-nums"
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
