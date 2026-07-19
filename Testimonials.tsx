'use client';

import { skillGroups } from '@/lib/data';
import ProgressBar from '@/components/ui/ProgressBar';
import GlassCard from '@/components/ui/GlassCard';
import SectionHeading from '@/components/ui/SectionHeading';

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Skills"
        title="Tools I reach for"
        description="Grouped the way I actually use them — daily languages, big-data engines, cloud services, and the tools around the edges."
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <GlassCard key={group.category} delay={i * 0.08}>
            <h3 className="font-display text-lg font-semibold text-fg">{group.category}</h3>
            <div className="mt-5 space-y-4">
              {group.skills.map((skill) => (
                <ProgressBar key={skill.name} level={skill.level} label={skill.name} />
              ))}
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
