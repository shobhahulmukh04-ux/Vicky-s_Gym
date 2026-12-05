import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, Calendar, Check, Clock } from 'lucide-react';
import { BLOG_ARTICLES, type BlogArticle } from '@/lib/config/blog-data';
import { StructuredData } from '@/components/seo/StructuredData';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { buildArticleJsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd } from '@/lib/seo';

interface BlogArticleViewProps {
  article: BlogArticle;
}

export function BlogArticleView({ article }: BlogArticleViewProps) {
  const related = BLOG_ARTICLES.filter((a) => a.slug !== article.slug);

  const schemas = [
    buildArticleJsonLd({
      headline: article.title,
      description: article.metaDescription,
      slug: article.slug,
      datePublished: article.publishedDateIso,
      image: article.heroImage,
      authorName: article.author,
    }),
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: article.title, path: `/blog/${article.slug}` },
    ]),
    buildFaqJsonLd(article.faqs),
  ];

  return (
    <>
      <StructuredData data={schemas} />

      <article className="bg-[var(--surface-950)] pt-24 pb-16 lg:pt-28 lg:pb-24">
        <div className="mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]"
          >
            <Link href="/" className="hover:text-[var(--text-primary)]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog" className="hover:text-[var(--text-primary)]">
              Blog
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[var(--accent)]">{article.category}</span>
          </nav>

          <header className="max-w-3xl">
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[var(--accent)]">
              {article.category}
            </div>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.025em] text-[var(--text-primary)] sm:text-5xl leading-[1.1]">
              {article.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--text-secondary)]">
              <span className="font-semibold text-[var(--text-primary)]">{article.author}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-mono">
                <Calendar className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>{article.publishedDate}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-mono">
                <Clock className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>{article.readTime}</span>
              </span>
            </div>
          </header>

          {/* Hero Image */}
          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--surface-700)]">
            <Image
              src={article.heroImage}
              alt={article.heroAlt}
              fill
              priority
              sizes="(max-width: 1040px) 100vw, 1040px"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>

          {/* TL;DR Summary Box */}
          <div className="mt-10 rounded-2xl border border-[var(--accent)]/40 bg-[var(--surface-900)] p-6 sm:p-7">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.1em] text-[var(--accent)]">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>TL;DR — 5 Key Takeaways</span>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-primary)]/90">
              {article.tldr.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Layout with TOC Sidebar on Desktop */}
          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <aside className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start space-y-6">
              <div className="rounded-2xl border border-[var(--surface-700)] bg-[var(--surface-900)] p-5">
                <div className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-[var(--text-primary)] mb-3">
                  Table of Contents
                </div>
                <ol className="space-y-2 text-xs text-[var(--text-secondary)]">
                  {article.sections.map((sec, idx) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="hover:text-[var(--accent)] transition-colors block py-0.5"
                      >
                        {idx + 1}. {sec.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="border border-white/12 bg-[#131311] p-5 space-y-3">
                <div className="text-xs font-semibold text-[var(--accent)]">
                  Train Near You
                </div>
                <p className="font-display text-xl font-bold text-[var(--text-primary)]">
                  Visit {article.nearestBranchName}
                </p>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Tour our AC floor, test the weights, and speak to a coach during a complimentary
                  trial.
                </p>
                <div className="flex flex-col gap-2 pt-1">
                  <Link
                    href="/free-trial"
                    className="inline-flex h-10 items-center justify-center bg-[var(--accent)] text-xs font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors"
                  >
                    Book Free Trial
                  </Link>
                  <Link
                    href={`/locations/${article.nearestBranchSlug}`}
                    className="inline-flex h-10 items-center justify-center border border-white/20 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
                  >
                    View Branch Details
                  </Link>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-8 space-y-10">
              {article.sections.map((sec) => (
                <section key={sec.id} id={sec.id} className="scroll-mt-24 space-y-4">
                  <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx} className="text-base leading-relaxed text-[var(--text-secondary)]">
                      {p}
                    </p>
                  ))}
                  {sec.subheading && (
                    <h3 className="pt-2 font-display text-lg font-bold text-[var(--text-primary)]">
                      {sec.subheading}
                    </h3>
                  )}
                  {sec.bullets && (
                    <ul className="space-y-3 rounded-xl border border-[var(--surface-700)] bg-[var(--surface-900)] p-5 text-sm text-[var(--text-primary)]/90">
                      {sec.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                          <span className="leading-relaxed">{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {/* Article FAQs */}
              <section className="border-t border-[var(--surface-700)] pt-8 space-y-4">
                <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
                  Quick Answers
                </h2>
                <div className="space-y-4">
                  {article.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="rounded-xl border border-[var(--surface-700)] bg-[var(--surface-900)] p-5"
                    >
                      <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                        {faq.question}
                      </h3>
                      <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Author Box */}
              <div className="rounded-2xl border border-[var(--surface-700)] bg-[var(--surface-900)] p-6 text-xs text-[var(--text-secondary)]">
                <div className="font-display text-sm font-bold text-[var(--text-primary)]">
                  About {article.author}
                </div>
                <p className="mt-1.5 leading-relaxed">{article.authorBio}</p>
              </div>
            </div>
          </div>

          {/* Related Articles */}
          <div className="mt-16 border-t border-[var(--surface-700)] pt-12">
            <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)] mb-6">
              Keep reading
            </h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {related.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group rounded-2xl border border-[var(--surface-700)] bg-[var(--surface-900)] p-6 hover:border-[var(--accent)] transition-colors flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="font-mono text-xs text-[var(--accent)]">
                      {post.category} · {post.readTime}
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                      {post.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
                    <span>Read Guide</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <FinalCtaBand />
    </>
  );
}
