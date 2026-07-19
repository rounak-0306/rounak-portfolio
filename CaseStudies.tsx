'use client';

import { motion } from 'framer-motion';
import { Database, Table2, Workflow, ShieldCheck } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Counter from '@/components/ui/Counter';
import GlassCard from '@/components/ui/GlassCard';

const kpis = [
  { icon: Database, label: 'Data Migrated', value: 600, suffix: ' TB+', bar: 85 },
  { icon: Table2, label: 'Tables Migrated', value: 6400, suffix: '+', bar: 95 },
  { icon: Workflow, label: 'Jobs Migrated', value: 1000, suffix: '+', bar: 70 },
  { icon: ShieldCheck, label: 'Pipeline Success', value: 99.9, suffix: '%', bar: 99 },
];

export default function MetricsDashboard() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Interactive"
        title="Project Metrics Dashboard"
        description="The scale of the Unity Catalog migration, at a glance."
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi, i) => (
          <GlassCard key={kpi.label} delay={i * 0.08}>
            <kpi.icon size={20} className="text-accent" />
            <p className="mt-4 font-display text-2xl font-bold gradient-text">
              <Counter value={kpi.value} suffix={kpi.suffix} decimals={kpi.value % 1 !== 0 ? 1 : 0} />
            </p>
            <p className="mt-1 text-xs text-fg-muted">{kpi.label}</p>
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full border border-hairline bg-fg/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                initial={{ width: 0 }}
                whileInView={{ width: `${kpi.bar}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 }}
              />
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
