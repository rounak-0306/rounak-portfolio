'use client';

import { motion } from 'framer-motion';

export default function ProgressBar({ level, label }: { level: number; label?: string }) {
  return (
    <div className="w-full">
      {label && (
        <div className="mb-1.5 flex items-center justify-between text-xs text-fg-muted">
          <span>{label}</span>
          <span className="mono-nums">{level}%</span>
        </div>
      )}
      <div className="h-1.5 w-full overflow-hidden rounded-full border border-hairline bg-fg/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
