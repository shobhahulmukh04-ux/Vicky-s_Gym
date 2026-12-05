import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock } from 'lucide-react';
import { BLOG_ARTICLES } from '@/lib/config/blog-data';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Fitness Guides & Local Mumbai Blog',
  description:
    'Practical strength, fat-loss, beginner gym checklists, and Dahisar East fitness guides written by the certified coaching team at Vicky’s Gym.',
  path: '/blog',
});

export default function BlogHubPage() {
  return (
    <>
      <StructuredData
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
        ])}
      />

      <section className="bg-[var(--surface-950)] pt-24 pb-16 lg:pt-28 lg:pb-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
              TRAINING NOTES &amp; LOCAL GUIDES
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.025em] text-[var(--text-primary)] sm:text-5xl">
              Practical fitness advice — zero hype
            </h1>
            <p className="mt-4 text-base text-[var(--text-secondary)]">
              Honest guides on choosing a gym in Dahisar East, balancing weights with cardio, and
              walking into Day 1 with complete confidence.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {BLOG_ARTICLES.map((post) => (
              <article
                key={post.slug}
                className="group overflow-hidden rounded-2xl border border-[var(--surface-700)] bg-[var(--surface-900)] flex flex-col justify-between"
              >
                <div>
                  <Link href={`/blog/${post.slug}`} className="block relative aspect-[16/10] w-full">
                    <Image
                      src={post.heroImage}
                      alt={post.heroAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      referrerPolicy="no-referrer"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                  <div className="p-6">
                    <div className="flex items-center justify-between text-xs font-mono text-[var(--accent)]">
                      <span>{post.category}</span>
                      <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{post.readTime}</span>
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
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
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)] hover:underline"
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
