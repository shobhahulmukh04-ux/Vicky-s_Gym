import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock } from 'lucide-react';
import { BLOG_ARTICLES } from '@/lib/config/blog-data';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Performance & Longevity Journal — Mumbai',
  description:
    'Evidence-based strength, contrast recovery, Mindspace & Thakur Village luxury club guides, and Day-1 checklists authored by the coaching faculty at SYRO Innovative Fitness.',
  path: '/blog',
});

export default function BlogHubPage() {
  return (
    <>
      <StructuredData
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Journal', path: '/blog' },
        ])}
      />

      <section className="bg-[var(--surface-950)] pt-28 pb-20 lg:pt-32 lg:pb-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-12 border-b border-white/10 pb-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
              SYRO Journal · Performance &amp; Longevity
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[0.98] tracking-[-0.015em] text-[var(--text-primary)] sm:text-6xl">
              Evidence-based training notes —{' '}
              <em className="italic font-normal text-[var(--accent)]">zero hype</em>.
            </h1>
            <p className="mt-4 max-w-2xl text-base text-[var(--text-secondary)]">
              Guides on choosing a luxury wellness club in Mindspace Malad West, balancing strength
              with indoor track conditioning and contrast recovery, and starting Day 1 with poise.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {BLOG_ARTICLES.map((post, idx) => (
              <article
                key={post.slug}
                className="group overflow-hidden border border-white/12 bg-[#1E1317] flex flex-col justify-between"
              >
                <div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="liquid-glass-card block relative aspect-[16/10] w-full overflow-hidden bg-[var(--surface-950)]"
                  >
                    <Image
                      src={post.heroImage}
                      alt={post.heroAlt}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      referrerPolicy="no-referrer"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                  <div className="p-6">
                    <div className="flex items-center justify-between text-xs font-mono text-[var(--accent)]">
                      <span>{post.category}</span>
                      <span className="inline-flex items-center gap-1 text-[var(--text-secondary)] tabular-nums">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{post.readTime}</span>
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-2xl font-semibold leading-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {post.metaDescription}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </>
  );
}
