'use client';

import { motion } from 'framer-motion';
import { User } from 'lucide-react';
import { profile, stats } from '@/lib/data';
import Counter from '@/components/ui/Counter';
import GlassCard from '@/components/ui/GlassCard';
import SectionHeading from '@/components/ui/SectionHeading';

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="About" title="A quick introduction" />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mx-auto w-full max-w-xs"
        >
          <div className="gradient-border glass-strong relative flex aspect-square items-center justify-center overflow-hidden rounded-3xl">
            <User size={72} className="text-fg-muted" strokeWidth={1} />
          </div>
        </motion.div>

        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="text-base leading-relaxed text-fg-muted sm:text-lg"
          >
            {profile.about}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 flex flex-wrap gap-2"
          >
            {profile.specialties.map((s) => (
              <span
                key={s}
                className="rounded-full border border-hairline px-3 py-1.5 text-xs font-medium text-fg-muted"
              >
                {s}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((s, i) => (
          <GlassCard key={s.label} delay={i * 0.06} className="text-center">
            <div className="font-display text-2xl font-bold gradient-text sm:text-3xl">
              <Counter value={s.value} suffix={s.suffix} decimals={s.value % 1 !== 0 ? 1 : 0} />
            </div>
            <p className="mt-1.5 text-xs text-fg-muted">{s.label}</p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
