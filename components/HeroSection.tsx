import React from 'react';
import { ArrowRight, Download, Github, Linkedin } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolio';
import { PortraitImage } from './PortfolioImage';

export function HeroSection({
  onRequestResume,
}: {
  onRequestResume: () => void;
}) {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-800/70 bg-[#0B1120]"
    >
      {/* Subtle architectural background depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.14),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(6,182,212,0.08),transparent_50%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium text-cyan-400 tracking-wide">
              {PERSONAL_INFO.university}
              <span className="mx-2 text-slate-600" aria-hidden="true">
                ·
              </span>
              {PERSONAL_INFO.degree} (AI &amp; ML)
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.1] tracking-tight text-white text-balance">
              Hi, I&apos;m {PERSONAL_INFO.name}
            </h1>

            <p className="mt-4 font-display text-lg sm:text-xl font-medium text-slate-200">
              {PERSONAL_INFO.headline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {PERSONAL_INFO.heroIntro}
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
              >
                View My Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onRequestResume}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-700 bg-[#111827]/80 px-6 py-3 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-cyan-400/60 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
              >
                <Download className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                Download Resume
              </button>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex items-center gap-4">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vishwa Patil on GitHub"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-slate-800 bg-[#111827]/60 px-4 py-2 text-sm font-medium text-slate-300 transition-colors duration-150 hover:border-slate-600 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Github className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vishwa Patil on LinkedIn (placeholder link)"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-slate-800 bg-[#111827]/60 px-4 py-2 text-sm font-medium text-slate-300 transition-colors duration-150 hover:border-slate-600 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Linkedin className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Column: Professional Portrait */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[380px] lg:min-h-[480px] w-full overflow-hidden rounded-2xl border border-slate-800/90 bg-[#111827]">
              <PortraitImage alt="Portrait of Vishwa Patil, Computer Science Engineering student" />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Academic Snapshot Strip */}
        <dl className="mt-12 grid grid-cols-2 divide-y divide-slate-800/80 overflow-hidden rounded-xl border border-slate-800/80 bg-[#111827]/70 backdrop-blur-md sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          <div className="p-5">
            <dt className="text-xs font-medium text-slate-400">University</dt>
            <dd className="mt-1 font-display text-base font-semibold text-white">
              {PERSONAL_INFO.university}
            </dd>
          </div>
          <div className="p-5">
            <dt className="text-xs font-medium text-slate-400">Degree</dt>
            <dd className="mt-1 font-display text-base font-semibold text-white">
              B.Tech CSE
            </dd>
          </div>
          <div className="p-5">
            <dt className="text-xs font-medium text-slate-400">Specialization</dt>
            <dd className="mt-1 font-display text-base font-semibold text-white">
              AI &amp; Machine Learning
            </dd>
          </div>
          <div className="p-5">
            <dt className="text-xs font-medium text-slate-400">Academic Year</dt>
            <dd className="mt-1 font-display text-base font-semibold text-cyan-400 tabular-nums">
              {PERSONAL_INFO.academicYear}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
