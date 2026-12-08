import React from 'react';
import { Github, Linkedin } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '@/data/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#080D1A] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <a
              href="#home"
              className="font-display text-lg font-bold tracking-tight text-white hover:text-cyan-400 transition-colors"
            >
              {PERSONAL_INFO.name}
            </a>
            <p className="mt-1 text-sm text-slate-400">
              {PERSONAL_INFO.role}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-400 hover:text-white transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="text-sm text-slate-400 hover:text-white transition-colors whitespace-nowrap"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#111827] text-slate-300 hover:border-slate-600 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#111827] text-slate-300 hover:border-slate-600 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-slate-800/70 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">
            &copy; {currentYear} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <p>Designed and Developed by {PERSONAL_INFO.name}</p>
        </div>
      </div>
    </footer>
  );
}
