import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-[var(--surface-950)] px-4 pt-28 pb-20">
      <div className="max-w-lg text-center space-y-6">
        <div className="font-mono text-5xl font-extrabold text-[var(--accent)] tabular-nums">
          404
        </div>
        <h1 className="font-display text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
          This page missed leg day
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          The route you followed doesn&apos;t exist — or has moved. Head back to the flagship home
          page or reserve your free trial directly.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center pt-2">
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center gap-2 border border-white/20 px-6 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/free-trial"
            className="inline-flex h-12 items-center justify-center gap-2 bg-[var(--accent)] px-6 text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors"
          >
            <span>Book Free Trial</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
