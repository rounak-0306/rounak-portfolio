'use client';

import { Award, Clock } from 'lucide-react';
import { certifications } from '@/lib/data';
import GlassCard from '@/components/ui/GlassCard';
import SectionHeading from '@/components/ui/SectionHeading';

export default function Certifications() {
  return (
    <section id="certifications" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Certifications" title="Credentials" />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, i) => (
          <GlassCard key={cert.name} delay={i * 0.08} className="flex items-start gap-4">
            <div className="glass flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-hairline">
              {cert.upcoming ? (
                <Clock size={18} className="text-fg-muted" />
              ) : (
                <Award size={18} className="text-accent" />
              )}
            </div>
            <div>
              <p className="font-medium leading-snug text-fg">{cert.name}</p>
              <p className="mt-1 text-xs text-fg-muted">
                {cert.issuer} · {cert.year}
              </p>
            </div>
          </GlassCard>
        ))}

        <GlassCard delay={0.24} className="flex flex-col items-center justify-center border-dashed text-center">
          <p className="text-sm text-fg-muted">Future certifications</p>
          <p className="mt-1 font-display text-lg font-semibold gradient-text">In Progress</p>
        </GlassCard>
      </div>
    </section>
  );
}
