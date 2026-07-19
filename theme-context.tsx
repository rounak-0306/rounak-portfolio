'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download, FolderGit2, Mail } from 'lucide-react';
import { profile } from '@/lib/data';

const roles = [
  'Data Engineer',
  'Azure Databricks Specialist',
  'PySpark Developer',
  'Cloud Data Platform Builder',
];

function useTypewriter(words: string[], speed = 65, pause = 1500) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), speed);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), speed / 1.6);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, speed, pause]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(roles);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      {/* Grid background */}
      <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_top,black_10%,transparent_70%)]" />

      {/* Floating blobs */}
      <div className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-primary/30 blur-[100px] animate-blob" />
      <div className="absolute right-0 top-56 h-96 w-96 rounded-full bg-accent/25 blur-[100px] animate-blob [animation-delay:6s]" />
      <div className="absolute left-1/3 bottom-0 h-72 w-72 rounded-full bg-primary/20 blur-[100px] animate-blob [animation-delay:3s]" />

      {/* Particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {Array.from({ length: 28 }).map((_, i) => (
          <span
            key={i}
            className="absolute block h-1 w-1 rounded-full bg-accent/50 animate-float"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              animationDelay: `${(i % 6) * 0.9}s`,
              animationDuration: `${5 + (i % 5)}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow mb-5 inline-flex items-center gap-2 rounded-full border border-hairline px-3 py-1 text-xs uppercase text-accent"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-slow" />
            Available for new opportunities
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-fg sm:text-6xl lg:text-7xl"
          >
            {profile.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 h-9 font-display text-xl font-semibold sm:text-2xl"
          >
            <span className="gradient-text">{typed}</span>
            <span className="ml-0.5 inline-block h-6 w-[2px] translate-y-1 animate-pulse bg-accent" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-2 text-sm text-fg-muted sm:text-base"
          >
            {profile.stackLine}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-fg-muted"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="/resume-placeholder.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-5 py-3 text-sm font-medium text-white shadow-glow transition-transform hover:scale-105"
            >
              <Download size={16} /> Download Resume
            </a>
            <a
              href="#projects"
              className="glass inline-flex items-center gap-2 rounded-full border-hairline px-5 py-3 text-sm font-medium text-fg transition-colors hover:text-accent"
            >
              <FolderGit2 size={16} /> View Projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-3 text-sm font-medium text-fg-muted transition-colors hover:text-fg"
            >
              <Mail size={16} /> Contact Me
            </a>
          </motion.div>
        </div>

        {/* Illustration: data engineering motif */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative mx-auto hidden aspect-square w-full max-w-md items-center justify-center lg:flex"
        >
          <div className="gradient-border glass-strong relative flex h-full w-full items-center justify-center rounded-3xl p-8">
            <PipelineIllustration />
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-fg-muted"
      >
        <ArrowDown size={20} />
      </motion.a>
    </section>
  );
}

function PipelineIllustration() {
  const nodes = ['Source', 'ADF', 'Bronze', 'Silver', 'Gold', 'BI'];
  return (
    <svg viewBox="0 0 320 320" className="h-full w-full" role="img" aria-label="Data pipeline diagram">
      <defs>
        <linearGradient id="pipe" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      {nodes.map((node, i) => {
        const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
        const x = 160 + Math.cos(angle) * 110;
        const y = 160 + Math.sin(angle) * 110;
        const next = nodes[(i + 1) % nodes.length];
        const nextAngle = ((i + 1) / nodes.length) * Math.PI * 2 - Math.PI / 2;
        const nx = 160 + Math.cos(nextAngle) * 110;
        const ny = 160 + Math.sin(nextAngle) * 110;
        return (
          <g key={node}>
            <line x1={x} y1={y} x2={nx} y2={ny} stroke="url(#pipe)" strokeWidth="1.5" strokeOpacity="0.5" />
          </g>
        );
      })}
      {nodes.map((node, i) => {
        const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
        const x = 160 + Math.cos(angle) * 110;
        const y = 160 + Math.sin(angle) * 110;
        return (
          <g key={node}>
            <circle cx={x} cy={y} r="26" fill="url(#pipe)" fillOpacity="0.15" stroke="url(#pipe)" strokeWidth="1.5" />
            <text x={x} y={y + 4} textAnchor="middle" fontSize="10" fill="currentColor" className="text-fg">
              {node}
            </text>
          </g>
        );
      })}
      <circle cx="160" cy="160" r="34" fill="url(#pipe)" fillOpacity="0.2" />
      <text x="160" y="156" textAnchor="middle" fontSize="11" fill="currentColor" className="text-fg" fontWeight="600">
        Lakehouse
      </text>
      <text x="160" y="171" textAnchor="middle" fontSize="9" fill="currentColor" className="text-fg-muted">
        Medallion
      </text>
    </svg>
  );
}
