'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle } from 'lucide-react';
import { sqlSnippets } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';

export default function SqlPlayground() {
  const [index, setIndex] = useState(0);
  const snippet = sqlSnippets[index];

  return (
    <section className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Interactive"
        title="SQL Playground"
        description="A few real optimization examples — click through to compare the naive version against the tuned one."
      />

      <div className="glass rounded-2xl border-hairline p-6 sm:p-8">
        <div className="flex flex-wrap gap-2">
          {sqlSnippets.map((s, i) => (
            <button
              key={s.title}
              onClick={() => setIndex(i)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                i === index
                  ? 'border-transparent bg-gradient-to-r from-primary to-accent text-white'
                  : 'border-hairline text-fg-muted hover:text-fg'
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={snippet.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="mt-6"
          >
            <div className="flex items-center gap-2 text-sm font-medium">
              {snippet.bad ? (
                <>
                  <XCircle size={16} className="text-red-400" />
                  <span className="text-red-400">Before optimization</span>
                </>
              ) : (
                <>
                  <CheckCircle2 size={16} className="text-emerald-400" />
                  <span className="text-emerald-400">After optimization</span>
                </>
              )}
            </div>

            <pre className="mt-3 overflow-x-auto rounded-xl border border-hairline bg-black/30 p-4 text-xs leading-relaxed text-slate-200 sm:text-sm">
              <code>{snippet.code}</code>
            </pre>

            <p className="mt-3 text-sm text-fg-muted">{snippet.note}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
