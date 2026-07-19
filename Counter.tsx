'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

export default function GlassCard({
  children,
  className = '',
  hover = true,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      whileHover={hover ? { y: -6, transition: { duration: 0.25 } } : undefined}
      className={`glass rounded-2xl border-hairline p-6 transition-shadow duration-300 hover:shadow-glow ${className}`}
    >
      {children}
    </motion.div>
  );
}
