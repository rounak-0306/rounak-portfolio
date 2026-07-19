'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Download, Send, CheckCircle2 } from 'lucide-react';
import { profile } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Wire this up to an email service (e.g. Formspree, Resend) before deploying.
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative mx-auto max-w-5xl px-6 py-28">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something reliable"
        description="Open to Data Engineer roles and interesting pipeline problems."
        align="center"
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.3fr]">
        <div className="glass flex flex-col justify-between rounded-2xl border-hairline p-6">
          <div>
            <p className="font-display text-lg font-semibold text-fg">Get in touch</p>
            <p className="mt-2 text-sm text-fg-muted">
              Reach out directly, or use the form — either works.
            </p>

            <div className="mt-6 space-y-3">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 rounded-xl border border-hairline p-3 text-sm text-fg transition-colors hover:border-accent/40"
              >
                <Mail size={16} className="text-accent" /> {profile.email}
              </a>
              <a
                href={profile.linkedin}
                className="flex items-center gap-3 rounded-xl border border-hairline p-3 text-sm text-fg transition-colors hover:border-accent/40"
              >
                <Linkedin size={16} className="text-accent" /> LinkedIn
              </a>
              <a
                href={profile.github}
                className="flex items-center gap-3 rounded-xl border border-hairline p-3 text-sm text-fg transition-colors hover:border-accent/40"
              >
                <Github size={16} className="text-accent" /> GitHub
              </a>
            </div>
          </div>

          <a
            href="/resume-placeholder.pdf"
            download
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-hairline px-5 py-3 text-sm font-medium text-fg transition-colors hover:text-accent"
          >
            <Download size={16} /> Download Resume
          </a>
        </div>

        <div className="glass rounded-2xl border-hairline p-6">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex h-full flex-col items-center justify-center py-12 text-center"
            >
              <CheckCircle2 size={40} className="text-accent" />
              <p className="mt-4 font-display text-lg font-semibold text-fg">Message sent</p>
              <p className="mt-1 text-sm text-fg-muted">Thanks for reaching out — I&apos;ll reply soon.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-fg-muted">
                  Name
                </label>
                <input
                  id="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-hairline bg-transparent px-4 py-2.5 text-sm text-fg outline-none transition-colors focus:border-accent/50"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-fg-muted">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-hairline bg-transparent px-4 py-2.5 text-sm text-fg outline-none transition-colors focus:border-accent/50"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-fg-muted">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full resize-none rounded-xl border border-hairline bg-transparent px-4 py-2.5 text-sm text-fg outline-none transition-colors focus:border-accent/50"
                  placeholder="What are you looking to build?"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-5 py-3 text-sm font-medium text-white shadow-glow transition-transform hover:scale-[1.02]"
              >
                <Send size={16} /> Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
