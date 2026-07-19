'use client';

import { Github, ExternalLink } from 'lucide-react';
import { projects } from '@/lib/data';
import GlassCard from '@/components/ui/GlassCard';
import SectionHeading from '@/components/ui/SectionHeading';
import ArchitectureDiagram from '@/components/ui/ArchitectureDiagram';
import TechStackExplorer from '@/components/sections/TechStackExplorer';

export default function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Projects"
        title="Selected work"
        description="Pipelines and platforms I've designed and shipped, mostly inside the insurance domain."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {projects.map((project, i) => (
          <GlassCard key={project.slug} delay={i * 0.08} className="flex flex-col">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-xl font-semibold text-fg">{project.title}</h3>
              <div className="flex shrink-0 gap-2">
                <a
                  href="#"
                  aria-label={`${project.title} GitHub repository`}
                  className="glass flex h-8 w-8 items-center justify-center rounded-full border-hairline text-fg-muted transition-colors hover:text-accent"
                >
                  <Github size={14} />
                </a>
                <a
                  href="#"
                  aria-label={`${project.title} live demo`}
                  className="glass flex h-8 w-8 items-center justify-center rounded-full border-hairline text-fg-muted transition-colors hover:text-accent"
                >
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

            <p className="mt-2 text-sm text-fg-muted">{project.description}</p>

            {/* Animated screenshot placeholder */}
            <div className="relative mt-4 flex h-32 items-center justify-center overflow-hidden rounded-xl border border-hairline bg-gradient-to-br from-primary/10 to-accent/10">
              <span className="animate-pulse-slow text-xs uppercase tracking-widest text-fg-muted">
                Screenshot Preview
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span key={s} className="rounded-full border border-hairline px-2.5 py-1 text-xs text-fg-muted">
                  {s}
                </span>
              ))}
            </div>

            <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-1.5">
              {project.features.map((f) => (
                <li key={f} className="text-xs text-fg-muted before:mr-1.5 before:text-accent before:content-['—']">
                  {f}
                </li>
              ))}
            </ul>

            {project.stats && (
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {project.stats.map((s) => (
                  <div key={s.label} className="rounded-lg border border-hairline p-2 text-center">
                    <p className="font-display text-sm font-bold gradient-text">{s.value}</p>
                    <p className="text-[10px] text-fg-muted">{s.label}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-5 border-t border-hairline pt-4">
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-fg-muted">
                Architecture
              </p>
              <ArchitectureDiagram steps={project.architecture} />
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="mt-16">
        <TechStackExplorer />
      </div>
    </section>
  );
}
