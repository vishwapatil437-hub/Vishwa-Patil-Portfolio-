'use client';

import React, { useState } from 'react';
import {
  Code2,
  Globe,
  Database,
  Wrench,
  BrainCircuit,
  SlidersHorizontal,
  RotateCcw,
  Check,
} from 'lucide-react';
import { DEFAULT_SKILL_GROUPS, type SkillGroup } from '@/data/portfolio';
import { mergeStoredSkills, updateSkillInGroups } from '@/lib/portfolio-logic';
import { useLocalStorageValue } from '@/hooks/use-local-storage-state';
import { MotionReveal } from './MotionReveal';

const SKILLS_STORAGE_KEY = 'vishwa_portfolio_skills_v1';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  programming: <Code2 className="h-5 w-5 text-cyan-400" aria-hidden="true" />,
  web: <Globe className="h-5 w-5 text-blue-400" aria-hidden="true" />,
  database: <Database className="h-5 w-5 text-cyan-400" aria-hidden="true" />,
  tools: <Wrench className="h-5 w-5 text-blue-400" aria-hidden="true" />,
  aiml: <BrainCircuit className="h-5 w-5 text-cyan-400" aria-hidden="true" />,
};

export function SkillsSection() {
  const {
    value: skillGroups,
    isCustomized,
    setValue: setSkillGroups,
    resetValue: resetSkillGroups,
  } = useLocalStorageValue<SkillGroup[]>(
    SKILLS_STORAGE_KEY,
    DEFAULT_SKILL_GROUPS,
    mergeStoredSkills
  );

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [isEditing, setIsEditing] = useState<boolean>(false);

  const visibleGroups =
    activeCategory === 'all'
      ? skillGroups
      : skillGroups.filter((g) => g.id === activeCategory);

  const handleLevelChange = (
    categoryId: string,
    skillName: string,
    nextLevel: number
  ) => {
    setSkillGroups(
      updateSkillInGroups(skillGroups, categoryId, skillName, nextLevel)
    );
  };

  return (
    <section
      id="skills"
      className="border-b border-slate-800/70 bg-[#0B1120] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-cyan-400">
                Technical Skills
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                Languages, Frameworks &amp; Tools
              </h2>
              <p className="mt-3 text-base text-slate-400">
                Core technologies I work with across programming, web
                development, databases, and AI &amp; ML fundamentals.
              </p>
            </div>

            {/* Editable Skill Levels Controls */}
            <div className="flex flex-wrap items-center gap-3">
              {isCustomized && (
                <button
                  type="button"
                  onClick={resetSkillGroups}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700 bg-[#111827] px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-slate-500 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset Defaults
                </button>
              )}

              <button
                type="button"
                onClick={() => setIsEditing((prev) => !prev)}
                aria-pressed={isEditing}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isEditing
                    ? 'bg-[#2563EB] text-white hover:bg-blue-500'
                    : 'border border-slate-700 bg-[#111827] text-slate-200 hover:border-cyan-400/60 hover:text-white'
                }`}
              >
                {isEditing ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Done Editing
                  </>
                ) : (
                  <>
                    <SlidersHorizontal
                      className="h-3.5 w-3.5 text-cyan-400"
                      aria-hidden="true"
                    />
                    Edit Skill Levels
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="mt-8 flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-800/80 bg-[#111827]/70 p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                activeCategory === 'all'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              All Categories
            </button>
            {skillGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === group.id}
                onClick={() => setActiveCategory(group.id)}
                className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  activeCategory === group.id
                    ? 'bg-[#2563EB] text-white'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {group.category}
              </button>
            ))}
          </div>

          {/* Skill Category Cards */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleGroups.map((group) => (
              <article
                key={group.id}
                className="flex flex-col rounded-2xl border border-slate-800/90 bg-[#111827]/80 p-6 backdrop-blur-md transition-colors duration-150 hover:border-slate-700"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-[#0B1120]">
                    {CATEGORY_ICONS[group.id]}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {group.category}
                    </h3>
                  </div>
                </div>

                <p className="mt-3 text-sm text-slate-400">{group.summary}</p>

                <div className="mt-6 space-y-5">
                  {group.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between gap-2 text-sm">
                        <span className="font-medium text-slate-200">
                          {skill.name}
                        </span>
                        <span className="font-mono text-xs text-cyan-400 tabular-nums">
                          {skill.level}%
                        </span>
                      </div>

                      {isEditing ? (
                        <div className="mt-2">
                          <input
                            type="range"
                            min={0}
                            max={100}
                            step={1}
                            value={skill.level}
                            aria-label={`${skill.name} proficiency percentage`}
                            onChange={(event) =>
                              handleLevelChange(
                                group.id,
                                skill.name,
                                Number(event.target.value)
                              )
                            }
                            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-[#06B6D4]"
                          />
                        </div>
                      ) : (
                        <div
                          className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800/90"
                          role="progressbar"
                          aria-label={`${skill.name} proficiency`}
                          aria-valuenow={skill.level}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        >
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] transition-[width] duration-300 ease-out"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
