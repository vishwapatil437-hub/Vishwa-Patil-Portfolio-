import type { ProjectItem, SkillGroup } from '../data/portfolio';

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: ContactValidationErrors;
}

export function clampSkillLevel(level: number): number {
  if (!Number.isFinite(level)) return 0;
  return Math.max(0, Math.min(100, Math.round(level)));
}

export function updateSkillInGroups(
  groups: SkillGroup[],
  categoryId: string,
  skillName: string,
  level: number
): SkillGroup[] {
  const nextLevel = clampSkillLevel(level);
  return groups.map((group) => {
    if (group.id !== categoryId) return group;
    return {
      ...group,
      skills: group.skills.map((skill) =>
        skill.name === skillName ? { ...skill, level: nextLevel } : skill
      ),
    };
  });
}

export function mergeStoredSkills(
  defaults: SkillGroup[],
  stored: unknown
): SkillGroup[] {
  if (!Array.isArray(stored)) return defaults;

  const storedMap = new Map<string, Map<string, number>>();
  for (const group of stored) {
    if (
      group &&
      typeof group === 'object' &&
      'id' in group &&
      typeof group.id === 'string' &&
      'skills' in group &&
      Array.isArray(group.skills)
    ) {
      const skillMap = new Map<string, number>();
      for (const s of group.skills) {
        if (
          s &&
          typeof s === 'object' &&
          'name' in s &&
          typeof s.name === 'string' &&
          'level' in s &&
          typeof s.level === 'number'
        ) {
          skillMap.set(s.name, clampSkillLevel(s.level));
        }
      }
      storedMap.set(group.id, skillMap);
    }
  }

  return defaults.map((group) => {
    const savedGroup = storedMap.get(group.id);
    if (!savedGroup) return group;
    return {
      ...group,
      skills: group.skills.map((skill) => ({
        ...skill,
        level: savedGroup.has(skill.name)
          ? savedGroup.get(skill.name)!
          : skill.level,
      })),
    };
  });
}

export function isValidOptionalHttpUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function updateProjectDetails(
  projects: ProjectItem[],
  id: string,
  patch: { summary: string; githubUrl: string; demoUrl: string }
): { projects: ProjectItem[]; error?: string } {
  const summary = patch.summary.trim();
  const githubUrl = patch.githubUrl.trim();
  const demoUrl = patch.demoUrl.trim();

  if (summary.length < 15) {
    return {
      projects,
      error: 'Please enter a project description of at least 15 characters.',
    };
  }

  if (!isValidOptionalHttpUrl(githubUrl)) {
    return {
      projects,
      error: 'GitHub URL must start with http:// or https://.',
    };
  }

  if (!isValidOptionalHttpUrl(demoUrl)) {
    return {
      projects,
      error: 'Live Demo URL must start with http:// or https://.',
    };
  }

  return {
    projects: projects.map((project) =>
      project.id === id
        ? {
            ...project,
            summary,
            githubUrl,
            demoUrl,
          }
        : project
    ),
  };
}

export function mergeStoredProjects(
  defaults: ProjectItem[],
  stored: unknown
): ProjectItem[] {
  if (!Array.isArray(stored)) return defaults;

  const savedById = new Map<
    string,
    { summary?: string; githubUrl?: string; demoUrl?: string }
  >();

  for (const item of stored) {
    if (
      item &&
      typeof item === 'object' &&
      'id' in item &&
      typeof item.id === 'string'
    ) {
      const record = item as Record<string, unknown>;
      savedById.set(item.id, {
        summary: typeof record.summary === 'string' ? record.summary : undefined,
        githubUrl:
          typeof record.githubUrl === 'string' ? record.githubUrl : undefined,
        demoUrl: typeof record.demoUrl === 'string' ? record.demoUrl : undefined,
      });
    }
  }

  return defaults.map((project) => {
    const saved = savedById.get(project.id);
    if (!saved) return project;
    return {
      ...project,
      summary:
        saved.summary && saved.summary.trim().length >= 15
          ? saved.summary.trim()
          : project.summary,
      githubUrl:
        typeof saved.githubUrl === 'string' &&
        isValidOptionalHttpUrl(saved.githubUrl)
          ? saved.githubUrl.trim()
          : project.githubUrl,
      demoUrl:
        typeof saved.demoUrl === 'string' && isValidOptionalHttpUrl(saved.demoUrl)
          ? saved.demoUrl.trim()
          : project.demoUrl,
    };
  });
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(
  input: ContactFormInput
): ContactValidationResult {
  const errors: ContactValidationErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const subject = input.subject.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (subject.length < 3) {
    errors.subject = 'Please enter a subject (at least 3 characters).';
  }

  if (message.length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoHref(
  recipientEmail: string,
  input: ContactFormInput
): string {
  const subject = encodeURIComponent(input.subject.trim());
  const body = encodeURIComponent(
    `Hi Vishwa,\n\n${input.message.trim()}\n\n—\nFrom: ${input.name.trim()} (${input.email.trim()})`
  );
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}

export function formatContactMessageText(input: ContactFormInput): string {
  return [
    `Name: ${input.name.trim()}`,
    `Email: ${input.email.trim()}`,
    `Subject: ${input.subject.trim()}`,
    '',
    input.message.trim(),
  ].join('\n');
}

export function isPlaceholderValue(value: string): boolean {
  const lower = value.toLowerCase();
  return (
    !value.trim() ||
    lower.includes('example.com') ||
    lower.includes('your-linkedin-profile') ||
    lower.includes('placeholder')
  );
}
