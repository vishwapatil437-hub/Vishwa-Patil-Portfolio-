'use client';

import React from 'react';
import {
  FileText,
  Download,
  AlertCircle,
  CheckCircle2,
  FolderPlus,
} from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolio';
import { MotionReveal } from './MotionReveal';

export type ResumeStatus = 'idle' | 'checking' | 'available' | 'unavailable';

export function ResumeSection({
  status,
  onDownloadResume,
}: {
  status: ResumeStatus;
  onDownloadResume: () => void;
}) {
  return (
    <section
      id="resume"
      className="border-b border-slate-800/70 bg-[#0B1120] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-cyan-400">Resume</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Academic Summary &amp; Resume
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Review an overview of my academic profile or download my PDF
              resume.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 rounded-2xl border border-slate-800/90 bg-[#111827]/80 p-6 sm:p-8 backdrop-blur-md lg:grid-cols-12">
            {/* Left: Clean Academic Resume Summary */}
            <div className="space-y-6 lg:col-span-7">
              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {PERSONAL_INFO.name}
                </h3>
                <p className="mt-1 text-sm text-cyan-400">
                  {PERSONAL_INFO.role}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 border-t border-slate-800/80 pt-5 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-medium text-slate-400">
                    Education
                  </h4>
                  <p className="mt-1.5 text-sm font-medium text-white">
                    {PERSONAL_INFO.university}
                  </p>
                  <p className="mt-0.5 text-sm text-slate-300">
                    {PERSONAL_INFO.degree} ({PERSONAL_INFO.specialization})
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400 tabular-nums">
                    {PERSONAL_INFO.academicYear}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-medium text-slate-400">
                    Core Technical Stack
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    C · C++ · Python · Java · HTML5 · CSS3 · JavaScript · React ·
                    MySQL · MongoDB · Git · GitHub
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-800/80 pt-5">
                <h4 className="text-xs font-medium text-slate-400">
                  Featured Academic &amp; Personal Projects
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-300">
                  <li>
                    AttendEase – Smart Attendance Management System (HTML, CSS,
                    JavaScript)
                  </li>
                  <li>
                    My First Git Project – Personal Introduction Website (HTML5,
                    CSS3)
                  </li>
                  <li>
                    Real Estate Listing Platform (React, JavaScript, CSS)
                  </li>
                </ul>
              </div>
            </div>

            {/* Right: resume.pdf Action & Graceful Placeholder */}
            <div className="flex flex-col justify-between border-t border-slate-800/80 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-[#111827] text-cyan-400">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-base font-semibold text-white">
                      {PERSONAL_INFO.resumeFileName}
                    </p>
                    <p className="text-xs text-slate-400">
                      Portable Document Format (PDF)
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  This button connects directly to{' '}
                  <code className="rounded bg-slate-800/90 px-1.5 py-0.5 font-mono text-xs text-cyan-300">
                    public/resume.pdf
                  </code>
                  . When your PDF is added, visitors can download it with one
                  click.
                </p>

                {status === 'unavailable' && (
                  <div
                    role="status"
                    className="mt-5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-100"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold text-amber-200">
                          Resume file not uploaded yet
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-amber-100/85">
                          No{' '}
                          <code className="font-mono text-amber-200">
                            resume.pdf
                          </code>{' '}
                          was found in{' '}
                          <code className="font-mono text-amber-200">
                            public/resume.pdf
                          </code>
                          . Add your exported PDF there to enable direct
                          downloads.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {status === 'available' && (
                  <div
                    role="status"
                    className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-100"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold text-emerald-200">
                          Download started
                        </p>
                        <p className="mt-1 text-xs text-emerald-100/85">
                          Your browser is downloading{' '}
                          {PERSONAL_INFO.resumeFileName}.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={onDownloadResume}
                  disabled={status === 'checking'}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-500 disabled:opacity-60 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {status === 'checking'
                    ? 'Checking resume.pdf...'
                    : 'Download Resume'}
                </button>

                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <FolderPlus
                    className="h-3.5 w-3.5 shrink-0 text-slate-500"
                    aria-hidden="true"
                  />
                  <span>
                    Target path:{' '}
                    <code className="font-mono text-slate-300">
                      /public/resume.pdf
                    </code>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
