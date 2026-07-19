'use client';

import { AlertTriangle, ArrowRight, Wrench, TrendingUp } from 'lucide-react';
import { caseStudies } from '@/lib/data';
import GlassCard from '@/components/ui/GlassCard';
import SectionHeading from '@/components/ui/SectionHeading';

export default function CaseStudies() {
  return (
    <section id="case-studies" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Case Studies"
        title="Problem, solution, result"
        description="A few specific problems I've debugged and the fixes that stuck."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {caseStudies.map((cs, i) => (
          <GlassCard key={cs.problem} delay={i * 0.1} className="flex flex-col">
            <div className="flex items-center gap-2 text-sm font-medium text-fg-muted">
              <AlertTriangle size={15} className="text-primary" />
              Problem
            </div>
            <p className="mt-1 font-display text-lg font-semibold text-fg">{cs.problem}</p>

            <div className="mt-5 flex items-center gap-2 text-sm font-medium text-fg-muted">
              <Wrench size={15} className="text-accent" />
              Solution
            </div>
            <ul className="mt-2 space-y-1.5">
              {cs.solution.map((s) => (
                <li key={s} className="flex items-center gap-2 text-sm text-fg-muted">
                  <ArrowRight size={12} className="text-accent" />
                  {s}
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-5">
              <div className="flex items-center gap-2 rounded-xl border border-hairline bg-accent/5 p-3">
                <TrendingUp size={16} className="text-accent" />
                <span className="text-sm font-semibold gradient-text">{cs.result}</span>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
