'use client';

import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2, Sparkles } from 'lucide-react';
import { experience } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';

export default function Experience() {
  return (
    <section id="experience" className="relative mx-auto max-w-4xl px-6 py-28">
      <SectionHeading eyebrow="Experience" title="Where I've worked" />

      <div className="relative">
        <div className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-primary via-accent to-transparent sm:left-6" />

        {experience.map((job, i) => (
          <motion.div
            key={job.company}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="relative mb-10 pl-14 sm:pl-16"
          >
            <div className="glass absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border-hairline sm:h-12 sm:w-12">
              <Briefcase size={18} className="text-accent" />
            </div>

            <div className="glass rounded-2xl border-hairline p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-fg">{job.role}</h3>
                <span className="text-xs text-fg-muted">{job.duration}</span>
              </div>
              <p className="mt-0.5 text-sm font-medium text-accent">{job.company}</p>

              <ul className="mt-4 space-y-2">
                {job.responsibilities.map((r) => (
                  <li key={r} className="flex gap-2 text-sm text-fg-muted">
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-primary" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-2">
                {job.technologies.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-hairline px-2.5 py-1 text-xs text-fg-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-xl border border-hairline bg-primary/5 p-3 text-sm text-fg-muted">
                <Sparkles size={15} className="mt-0.5 shrink-0 text-accent" />
                <span>{job.achievement}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
