'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';
import { buildWhatsAppUrl } from '@/lib/validations';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

export function FloatingActions() {
  const pathname = usePathname();
  const [scrollY, setScrollY] = useState(0);
  const [inForgeSection, setInForgeSection] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== '/') return;
    const forgeEl = document.getElementById('iron-forge');
    if (!forgeEl || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInForgeSection(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.15 }
    );
    observer.observe(forgeEl);
    return () => observer.disconnect();
  }, [pathname]);

  const isHome = pathname === '/';
  const isForgeActive = isHome && inForgeSection;
  // Hide desktop floating WhatsApp on homepage hero (<420px) and while interacting with the 3D Iron Studio
  const showDesktopWhatsApp = (!isHome || scrollY > 420) && !isForgeActive;
  // Compact mobile sticky bar appears after scrolling 320px (header 64px + bar 52px = 116px <= 13.7% of 844px mobile viewport)
  const showMobileBar = scrollY > 320;

  const whatsappHref = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumber,
    'Hello SYRO Innovative Fitness, I would like to schedule a Private Club Walkthrough.'
  );

  return (
    <>
      {/* Desktop/Tablet Compact Corner WhatsApp Dock (44x44 at rest so it never obscures content) */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="whatsapp-desk-fab"
        onClick={() => trackEvent('whatsapp_click', { location: 'floating_fab' })}
        aria-label="Chat with SYRO Innovative Fitness concierge on WhatsApp"
        className={cn(
          'group fixed bottom-5 right-5 z-40 hidden lg:inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#25D366]/55 bg-[#1E1317] text-[#25D366] shadow-2xl hover:border-[#25D366] hover:bg-[#17261F] transition-all duration-200',
          showDesktopWhatsApp
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-4 opacity-0 pointer-events-none'
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-full mr-2.5 whitespace-nowrap border border-white/15 bg-[#1E1317] px-3 py-1.5 text-xs font-semibold text-[#F4EFE6] opacity-0 translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0"
        >
          WhatsApp Concierge
        </span>
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
      </a>

      {/* Compact Sticky Mobile CTA Bar (52px tall, total sticky <= 13.7% of 844px) */}
      <div
        aria-label="Quick actions"
        className={cn(
          'fixed inset-x-0 bottom-0 z-40 h-[52px] border-t border-white/12 bg-[#150D10]/96 px-3 flex items-center lg:hidden transition-transform duration-200',
          showMobileBar ? 'translate-y-0' : 'translate-y-full pointer-events-none'
        )}
      >
        <div className="mx-auto grid w-full max-w-md grid-cols-2 gap-2.5">
          <a
            href={SITE_CONFIG.primaryPhoneHref}
            onClick={() => trackEvent('call_click', { location: 'sticky_mobile_bar' })}
            className="inline-flex h-9 items-center justify-center gap-2 rounded-full border border-white/15 bg-[#1E1317] text-xs font-semibold text-[var(--text-primary)]"
          >
            <Phone className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>Call Concierge</span>
          </a>
          <Link
            href="/free-trial"
            onClick={() => trackEvent('cta_click', { location: 'sticky_mobile_bar' })}
            className="inline-flex h-9 items-center justify-center rounded-full bg-[#F4EFE6] text-xs font-semibold text-[#150D10]"
          >
            Book Private Tour
          </Link>
        </div>
      </div>
    </>
  );
}
