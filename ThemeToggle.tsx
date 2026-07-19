'use client';

import { motion } from 'framer-motion';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className={`mb-12 ${align === 'center' ? 'mx-auto max-w-2xl text-center' : ''}`}
    >
      <span className="eyebrow text-xs font-semibold uppercase text-accent">{eyebrow}</span>
      <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl">
        {title}
      </h2>
      {description && <p className="mt-3 text-fg-muted">{description}</p>}
    </motion.div>
  );
}
