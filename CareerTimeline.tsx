'use client';

import { Github, Star, GitFork } from 'lucide-react';
import { githubStats } from '@/lib/data';
import GlassCard from '@/components/ui/GlassCard';
import SectionHeading from '@/components/ui/SectionHeading';

export default function GithubStats() {
  const weeks = 30;
  const days = 7;

  return (
    <section id="github" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="GitHub" title="Open-source activity" />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.4fr]">
        <GlassCard className="flex flex-col justify-between">
          <div className="flex items-center gap-3">
            <div className="glass flex h-11 w-11 items-center justify-center rounded-full border-hairline">
              <Github size={18} className="text-fg" />
            </div>
            <div>
              <p className="font-medium text-fg">@{githubStats.username}</p>
              <p className="text-xs text-fg-muted">Placeholder stats — connect a real profile</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            <div>
              <p className="font-display text-xl font-bold gradient-text">{githubStats.totalRepos}</p>
              <p className="text-xs text-fg-muted">Repos</p>
            </div>
            <div>
              <p className="font-display text-xl font-bold gradient-text">{githubStats.totalStars}</p>
              <p className="text-xs text-fg-muted">Stars</p>
            </div>
            <div>
              <p className="font-display text-xl font-bold gradient-text">{githubStats.followers}</p>
              <p className="text-xs text-fg-muted">Followers</p>
            </div>
          </div>

          {/* Contribution graph placeholder */}
          <div className="mt-6">
            <p className="mb-2 text-xs text-fg-muted">Contribution graph (placeholder)</p>
            <div className="grid grid-flow-col grid-rows-7 gap-1 overflow-hidden">
              {Array.from({ length: weeks * days }).map((_, i) => {
                const intensity = (i * 13) % 5;
                const opacity = [0.06, 0.2, 0.4, 0.65, 0.9][intensity];
                return (
                  <span
                    key={i}
                    className="h-2.5 w-2.5 rounded-sm"
                    style={{ backgroundColor: `rgba(6,182,212,${opacity})` }}
                  />
                );
              })}
            </div>
          </div>
        </GlassCard>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {githubStats.pinned.map((repo, i) => (
            <GlassCard key={repo.name} delay={i * 0.06} hover>
              <div className="flex items-center justify-between">
                <p className="truncate font-medium text-fg">{repo.name}</p>
                <GitFork size={14} className="shrink-0 text-fg-muted" />
              </div>
              <p className="mt-2 text-xs text-fg-muted">{repo.desc}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-fg-muted">
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  {repo.lang}
                </span>
                <span className="flex items-center gap-1">
                  <Star size={12} /> {repo.stars}
                </span>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
