'use client';

import { motion } from 'framer-motion';

export default function ArchitectureDiagram({ steps }: { steps: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-2 overflow-x-auto py-1">
      {steps.map((step, i) => (
        <div key={step} className="flex items-center gap-2">
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="whitespace-nowrap rounded-lg border border-hairline bg-primary/5 px-3 py-1.5 text-xs font-medium text-fg"
          >
            {step}
          </motion.span>
          {i < steps.length - 1 && (
            <span className="text-accent" aria-hidden="true">
              &rarr;
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
