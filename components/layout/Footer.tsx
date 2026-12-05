'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';
import { LOCATIONS } from '@/lib/config/location-data';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0B0B0A] text-[var(--text-secondary)] pb-24 lg:pb-12">
      <div className="mx-auto max-w-[1440px] px-4 pt-16 pb-10 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Registered Trademark */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="group inline-flex items-center gap-3"
            >
              <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden border border-white/15 bg-[#0B0B0A] group-hover:border-[var(--accent)] transition-colors">
                <Image
                  src="/images/brand-logo.png"
                  alt="Vicky's Gym monogram emblem"
                  width={44}
                  height={44}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="font-display text-3xl font-extrabold tracking-[0.02em] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                Vicky&apos;s Gym
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
              Serious strength training, air-conditioned floors, functional turf conditioning, and
              certified floor coaching across northern Mumbai since 2019.
            </p>
            <div className="border-t border-white/10 pt-4 text-xs space-y-1">
              <div className="flex items-center gap-2 font-medium text-[var(--text-primary)]">
                <ShieldCheck className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>Registered Trademark · Since 2019</span>
              </div>
              <p className="text-[var(--text-secondary)]">
                Proprietor: {SITE_CONFIG.proprietor}
              </p>
              <p className="font-mono text-[11px] text-[var(--text-secondary)] tabular-nums">
                App ID {SITE_CONFIG.trademark.appId} · {SITE_CONFIG.trademark.classNo} · Valid to{' '}
                {SITE_CONFIG.trademark.validUntil}
              </p>
            </div>
          </div>

          {/* Branches */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-5">
              Northern Mumbai Branches
            </h2>
            <ul className="space-y-3.5 text-sm">
              {LOCATIONS.map((loc) => (
                <li key={loc.slug}>
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="group block hover:text-[var(--text-primary)] transition-colors"
                  >
                    <span className="font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                      {loc.shortName}
                    </span>
                    <span className="block text-xs text-[var(--text-secondary)] mt-0.5">
                      {loc.landmark}
                    </span>
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/locations"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline"
                >
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View all Mumbai branches</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-5">Explore</h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Free Trial Booking', href: '/free-trial' },
                { label: 'Membership Pricing', href: '/pricing' },
                { label: 'Certified Trainers', href: '/trainers' },
                { label: 'Equipment Gallery', href: '/gallery' },
                { label: 'Transformations', href: '/transformations' },
                { label: 'Our Story', href: '/about' },
                { label: 'Fitness Guides', href: '/blog' },
                { label: 'FAQ', href: '/faq' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[var(--text-primary)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Front Desk & Direct Trial */}
          <div className="lg:col-span-3 space-y-5">
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">
              Front Desk &amp; Hours
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={SITE_CONFIG.primaryPhoneHref}
                  className="inline-flex items-center gap-2 text-[var(--text-primary)] hover:text-[var(--accent)] font-mono tabular-nums transition-colors"
                >
                  <Phone className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>{SITE_CONFIG.primaryPhoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 hover:text-[var(--text-primary)] break-all transition-colors"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li className="text-xs leading-relaxed pt-1 font-mono tabular-nums text-[var(--text-secondary)]">
                {SITE_CONFIG.hoursSummary}
              </li>
            </ul>

            <Link
              href="/free-trial"
              className="inline-flex h-11 items-center gap-2 border border-white/20 px-5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              <span>Schedule a Free Floor Tour</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy" className="hover:text-[var(--text-primary)] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[var(--text-primary)] transition-colors">
              Terms of Use
            </Link>
            <Link href="/disclaimer" className="hover:text-[var(--text-primary)] transition-colors">
              Health Disclaimer
            </Link>
            <Link href="/contact" className="hover:text-[var(--text-primary)] transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
