'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { techExplorer, projects } from '@/lib/data';

export default function TechStackExplorer() {
  const [active, setActive] = useState(techExplorer[0].tech);

  const activeEntry = techExplorer.find((t) => t.tech === active)!;
  const matched = projects.filter((p) => activeEntry.projects.includes(p.slug));

  return (
    <div className="glass rounded-2xl border-hairline p-6 sm:p-8">
      <p className="eyebrow text-xs font-semibold uppercase text-accent">Interactive</p>
      <h3 className="mt-2 font-display text-2xl font-semibold text-fg">Tech Stack Explorer</h3>
      <p className="mt-2 text-sm text-fg-muted">
        Pick a technology to see which projects put it to work.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        {techExplorer.map((t) => (
          <button
            key={t.tech}
            onClick={() => setActive(t.tech)}
            className="relative rounded-full px-4 py-2 text-sm font-medium transition-colors"
            style={{
              color: active === t.tech ? '#fff' : undefined,
            }}
          >
            {active === t.tech && (
              <motion.span
                layoutId="tech-pill"
                className="absolute inset-0 rounded-full"
                style={{ background: `linear-gradient(120deg, ${t.color}, #06B6D4)` }}
                transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              />
            )}
            <span
              className={`relative z-10 ${active === t.tech ? 'text-white' : 'text-fg-muted'}`}
            >
              {t.tech}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-6 min-h-[80px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 gap-3 sm:grid-cols-2"
          >
            {matched.length > 0 ? (
              matched.map((p) => (
                <div key={p.slug} className="rounded-xl border border-hairline p-4">
                  <p className="font-medium text-fg">{p.title}</p>
                  <p className="mt-1 text-xs text-fg-muted">{p.description}</p>
                </div>
              ))
            ) : (
              <p className="text-sm text-fg-muted">
                No shipped projects with {active} yet — currently exploring it for upcoming work.
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
