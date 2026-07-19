'use client';

import { motion } from 'framer-motion';
import { timeline } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';

export default function CareerTimeline() {
  return (
    <section className="relative mx-auto max-w-4xl px-6 py-28">
      <SectionHeading eyebrow="Timeline" title="Career at a glance" />

      <div className="relative pl-6">
        <div className="absolute left-[7px] top-1 bottom-1 w-px bg-gradient-to-b from-primary via-accent to-transparent" />
        <div className="space-y-8">
          {timeline.map((item, i) => (
            <motion.div
              key={`${item.year}-${item.label}`}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative"
            >
              <span className="absolute -left-6 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-accent bg-surface" />
              <p className="text-xs font-semibold uppercase tracking-wide text-accent">{item.year}</p>
              <p className="mt-0.5 font-medium text-fg">{item.label}</p>
              <p className="text-sm text-fg-muted">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
