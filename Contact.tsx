'use client';

import { Quote } from 'lucide-react';
import { testimonials } from '@/lib/data';
import GlassCard from '@/components/ui/GlassCard';
import SectionHeading from '@/components/ui/SectionHeading';

export default function Testimonials() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Testimonials" title="What people say" />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {testimonials.map((t, i) => (
          <GlassCard key={t.name} delay={i * 0.08}>
            <Quote size={22} className="text-accent/60" />
            <p className="mt-3 text-sm italic leading-relaxed text-fg-muted">&ldquo;{t.quote}&rdquo;</p>
            <div className="mt-5">
              <p className="text-sm font-medium text-fg">{t.name}</p>
              <p className="text-xs text-fg-muted">{t.role}</p>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
