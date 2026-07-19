'use client';

import { ArrowUpRight } from 'lucide-react';
import { blogs } from '@/lib/data';
import GlassCard from '@/components/ui/GlassCard';
import SectionHeading from '@/components/ui/SectionHeading';

export default function Blog() {
  return (
    <section id="blog" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Writing"
        title="From the blog"
        description="Notes on the lakehouse, Spark, and interview prep — written up as I learn them."
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {blogs.map((post, i) => (
          <GlassCard key={post.title} delay={i * 0.06} className="group cursor-pointer">
            <div className="flex items-center justify-between">
              <span className="rounded-full border border-hairline px-2.5 py-1 text-xs text-accent">
                {post.tag}
              </span>
              <ArrowUpRight
                size={16}
                className="text-fg-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
              />
            </div>
            <h3 className="mt-4 font-display text-base font-semibold text-fg">{post.title}</h3>
            <p className="mt-2 text-sm text-fg-muted">{post.excerpt}</p>
            <p className="mt-4 text-xs text-fg-muted">{post.readTime} read</p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
