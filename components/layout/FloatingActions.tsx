'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';
import { useConcierge } from '@/components/providers/ConciergeProvider';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

export function FloatingActions() {
  const pathname = usePathname();
  const { openConcierge } = useConcierge();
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
      { threshold: 0.05 }
    );
    observer.observe(forgeEl);
    return () => observer.disconnect();
  }, [pathname]);

  const isHome = pathname === '/';
  const isForgeActive = isHome && inForgeSection;
  // Hide desktop floating Concierge on homepage hero (<520px) and while interacting with the 3D Iron Studio
  const showDesktopConcierge = (!isHome || scrollY > 520) && !isForgeActive;
  // Compact mobile sticky bar appears after scrolling 360px (header 76px + bar 50px = 126px <= 14.9% of 844px mobile viewport)
  const showMobileBar = scrollY > 360;

  return (
    <>
      {/* Desktop/Tablet Architectural Concierge Dock (Smoked Oxblood + Champagne Silk) */}
      <button
        type="button"
        data-testid="whatsapp-desk-fab"
        onClick={() => {
          trackEvent('cta_click', { location: 'floating_concierge_fab' });
          openConcierge({ source: 'floating_fab' });
        }}
        aria-label="Open SYRO Private Concierge & WhatsApp booking"
        className={cn(
          'group fixed bottom-6 right-6 z-40 hidden lg:inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5CBB8]/40 bg-[#150D10]/94 text-[#E5CBB8] shadow-[0_14px_38px_rgba(10,4,6,0.55)] hover:border-[#F4EFE6] hover:bg-[#F4EFE6] hover:text-[#150D10] transition-all duration-200 cursor-pointer',
          showDesktopConcierge
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-4 opacity-0 pointer-events-none'
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-full mr-3 whitespace-nowrap border border-[#E5CBB8]/25 bg-[#150D10]/96 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F4EFE6] opacity-0 translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0"
        >
          Private Concierge
        </span>
        <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
      </button>

      {/* Compact Sticky Mobile CTA Bar (50px tall, total sticky <= 14.9% of 844px viewport) */}
      <div
        aria-label="Quick actions"
        className={cn(
          'fixed inset-x-0 bottom-0 z-40 h-[50px] border-t border-white/12 bg-[#150D10]/96 px-3 flex items-center lg:hidden transition-transform duration-200',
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
          <button
            type="button"
            onClick={() => {
              trackEvent('cta_click', { location: 'sticky_mobile_bar' });
              openConcierge({ source: 'sticky_mobile_bar' });
            }}
            className="inline-flex h-9 items-center justify-center rounded-full bg-[#F4EFE6] text-xs font-semibold text-[#150D10] cursor-pointer"
          >
            Book Private Tour
          </button>
        </div>
      </div>
    </>
  );
}
