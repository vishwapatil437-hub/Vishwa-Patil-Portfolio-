import React from 'react';
import { GraduationCap } from 'lucide-react';
import { EDUCATION_ITEMS } from '@/data/portfolio';
import { MotionReveal } from './MotionReveal';

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-slate-800/70 bg-[#0D1426] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-cyan-400">Education</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Academic Foundation
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Formal undergraduate training in computer science, algorithms, and
              artificial intelligence.
            </p>
          </div>

          <div className="mt-10 space-y-6">
            {EDUCATION_ITEMS.map((item) => (
              <article
                key={item.id}
                className="relative rounded-2xl border border-slate-800/90 bg-[#111827]/80 p-6 sm:p-8 backdrop-blur-md"
              >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-[#0B1120] text-cyan-400">
                      <GraduationCap className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-400">
                        <span className="text-cyan-400">{item.status}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{item.academicYear}</span>
                      </div>
                      <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                        {item.university}
                      </h3>
                      <p className="mt-1 text-base font-medium text-slate-200">
                        {item.degree} — {item.department}
                      </p>
                      <p className="mt-1 text-sm text-blue-400 font-medium">
                        Specialization: {item.specialization}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-5 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-300">
                  {item.description}
                </p>

                <div className="mt-6 border-t border-slate-800/80 pt-5">
                  <p className="text-xs font-medium text-slate-400">
                    Core Focus Areas
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.coursework.join(' · ')}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
