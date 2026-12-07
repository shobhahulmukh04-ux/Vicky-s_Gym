import React from 'react';
import { notFound } from 'next/navigation';
import { BlogArticleView } from '@/components/sections/BlogArticleView';
import { getBlogBySlug } from '@/lib/config/blog-data';
import { buildPageMetadata } from '@/lib/seo';

const article = getBlogBySlug('luxury-gym-mindspace-malad-west-guide')!;

export const metadata = buildPageMetadata({
  title: article.metaTitle,
  description: article.metaDescription,
  path: `/blog/${article.slug}`,
  image: article.heroImage,
  type: 'article',
  publishedTime: article.publishedDateIso,
});

export default function LuxuryGymMindspaceGuidePage() {
  if (!article) notFound();
  return <BlogArticleView article={article} />;
}
