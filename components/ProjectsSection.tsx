'use client';

import React, { useEffect, useState } from 'react';
import {
  Github,
  ExternalLink,
  Pencil,
  RotateCcw,
  X,
  Eye,
} from 'lucide-react';
import { DEFAULT_PROJECTS, type ProjectItem } from '@/data/portfolio';
import {
  mergeStoredProjects,
  updateProjectDetails,
} from '@/lib/portfolio-logic';
import { useLocalStorageValue } from '@/hooks/use-local-storage-state';
import { ProjectThumbnail } from './PortfolioImage';
import { MotionReveal } from './MotionReveal';

const PROJECTS_STORAGE_KEY = 'vishwa_portfolio_projects_v1';

export function ProjectsSection() {
  const {
    value: projects,
    isCustomized,
    setValue: setProjects,
    resetValue: resetProjects,
  } = useLocalStorageValue<ProjectItem[]>(
    PROJECTS_STORAGE_KEY,
    DEFAULT_PROJECTS,
    mergeStoredProjects
  );

  const [editingProject, setEditingProject] = useState<ProjectItem | null>(
    null
  );
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(
    null
  );

  const [draftSummary, setDraftSummary] = useState('');
  const [draftGithubUrl, setDraftGithubUrl] = useState('');
  const [draftDemoUrl, setDraftDemoUrl] = useState('');
  const [editError, setEditError] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setEditingProject(null);
        setPreviewProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const openEditor = (project: ProjectItem) => {
    setPreviewProject(null);
    setEditingProject(project);
    setDraftSummary(project.summary);
    setDraftGithubUrl(project.githubUrl);
    setDraftDemoUrl(project.demoUrl);
    setEditError(null);
  };

  const handleSaveProject = (event: React.FormEvent) => {
    event.preventDefault();
    if (!editingProject) return;

    const result = updateProjectDetails(projects, editingProject.id, {
      summary: draftSummary,
      githubUrl: draftGithubUrl,
      demoUrl: draftDemoUrl,
    });

    if (result.error) {
      setEditError(result.error);
      return;
    }

    setProjects(result.projects);
    setEditingProject(null);
    setEditError(null);
  };

  return (
    <section
      id="projects"
      className="border-b border-slate-800/70 bg-[#0D1426] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-cyan-400">Projects</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                Selected Software &amp; Web Work
              </h2>
              <p className="mt-3 text-base text-slate-400">
                Practical applications built to strengthen frontend
                engineering, problem solving, and full-stack architecture.
              </p>
            </div>

            {isCustomized && (
              <button
                type="button"
                onClick={resetProjects}
                className="inline-flex min-h-[40px] items-center gap-2 self-start rounded-lg border border-slate-700 bg-[#111827] px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-slate-500 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset Projects
              </button>
            )}
          </div>

          {/* 3-Column Project Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#111827]/85 backdrop-blur-md transition-colors duration-150 hover:border-slate-700"
              >
                {/* 4:3 Preview Media */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-800/80 bg-[#0B1120]">
                  <ProjectThumbnail
                    imageKey={project.imageKey}
                    alt={`${project.shortTitle} preview`}
                    title={project.shortTitle}
                  />
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-bold leading-snug text-white">
                      {project.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() => openEditor(project)}
                      aria-label={`Edit ${project.shortTitle}`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#0B1120] text-slate-400 hover:border-slate-600 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Unboxed Tech Metadata */}
                  <p className="mt-2 text-xs font-medium text-cyan-400">
                    {project.technologies.join(' · ')}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-slate-800/80 pt-4 text-xs leading-relaxed text-slate-400">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>

                  {/* Action Links */}
                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-lg border border-slate-700 bg-[#0B1120] px-4 py-2 text-xs font-semibold text-slate-200 hover:border-slate-500 hover:text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        GitHub
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openEditor(project)}
                        className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-lg border border-slate-800 bg-[#0B1120] px-4 py-2 text-xs font-medium text-slate-400 hover:text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        Add GitHub URL
                      </button>
                    )}

                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      >
                        <ExternalLink
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        Live Demo
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPreviewProject(project)}
                        className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        Live Demo
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </MotionReveal>
      </div>

      {/* Edit Project Modal */}
      {editingProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-[#111827] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="edit-project-title"
                  className="font-display text-lg font-bold text-white"
                >
                  Edit {editingProject.shortTitle}
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Changes save locally in your browser. Update{' '}
                  <code className="font-mono text-slate-300">
                    data/portfolio.ts
                  </code>{' '}
                  for permanent repository updates.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                aria-label="Close edit project dialog"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 text-slate-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSaveProject} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="edit-project-summary"
                  className="block text-xs font-medium text-slate-300"
                >
                  Project Description
                </label>
                <textarea
                  id="edit-project-summary"
                  rows={4}
                  value={draftSummary}
                  onChange={(e) => setDraftSummary(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-project-github"
                  className="block text-xs font-medium text-slate-300"
                >
                  GitHub URL
                </label>
                <input
                  id="edit-project-github"
                  type="url"
                  placeholder="https://github.com/vishwapatil437-hub/repo-name"
                  value={draftGithubUrl}
                  onChange={(e) => setDraftGithubUrl(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-project-demo"
                  className="block text-xs font-medium text-slate-300"
                >
                  Live Demo URL (optional)
                </label>
                <input
                  id="edit-project-demo"
                  type="url"
                  placeholder="https://your-project-demo.vercel.app"
                  value={draftDemoUrl}
                  onChange={(e) => setDraftDemoUrl(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              {editError && (
                <p role="alert" className="text-xs font-medium text-rose-400">
                  {editError}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="min-h-[40px] rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[40px] rounded-lg bg-[#2563EB] px-5 py-2 text-xs font-semibold text-white hover:bg-blue-500"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Project Preview Modal (when live demo URL isn't attached yet) */}
      {previewProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-800 bg-[#111827] shadow-2xl">
            <div className="relative aspect-[16/9] w-full border-b border-slate-800 bg-[#0B1120]">
              <ProjectThumbnail
                imageKey={previewProject.imageKey}
                alt={`${previewProject.shortTitle} preview`}
                title={previewProject.shortTitle}
              />
              <button
                type="button"
                onClick={() => setPreviewProject(null)}
                aria-label="Close project preview"
                className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-[#0B1120]/90 text-slate-200 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6">
              <p className="text-xs font-medium text-cyan-400">
                {previewProject.technologies.join(' · ')}
              </p>
              <h3
                id="preview-project-title"
                className="mt-1 font-display text-xl font-bold text-white"
              >
                {previewProject.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {previewProject.summary}
              </p>

              <ul className="mt-4 space-y-1.5 text-sm text-slate-300">
                {previewProject.highlights.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>

              <div className="mt-5 rounded-xl border border-slate-800 bg-[#0B1120] p-4 text-xs leading-relaxed text-slate-400">
                A hosted Live Demo URL has not been linked for this project yet.
                You can attach your Vercel or GitHub Pages URL anytime using the
                Edit button.
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => openEditor(previewProject)}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-200 hover:border-slate-500 hover:text-white"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  Add Live Demo URL
                </button>
                {previewProject.githubUrl && (
                  <a
                    href={previewProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    View on GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
