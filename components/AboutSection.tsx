import React from 'react';
import { ABOUT_DATA } from '@/data/portfolio';
import { MotionReveal } from './MotionReveal';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-slate-800/70 bg-[#0B1120] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Heading & Lead */}
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-cyan-400">About Me</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                Learning with curiosity, building with clarity
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-300">
                {ABOUT_DATA.lead}
              </p>
            </div>

            {/* Right Column: Narrative & Core Focus Pillars */}
            <div className="lg:col-span-7">
              <div className="space-y-4 text-base leading-relaxed text-slate-300">
                {ABOUT_DATA.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {ABOUT_DATA.focusAreas.map((area) => (
                  <div
                    key={area.title}
                    className="rounded-xl border border-slate-800/80 bg-[#111827]/70 p-5 transition-colors duration-150 hover:border-slate-700"
                  >
                    <h3 className="font-display text-base font-semibold text-white">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {area.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
