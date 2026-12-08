import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampSkillLevel,
  updateSkillInGroups,
  mergeStoredSkills,
  isValidOptionalHttpUrl,
  updateProjectDetails,
  mergeStoredProjects,
  validateContactForm,
  buildMailtoHref,
  formatContactMessageText,
  isPlaceholderValue,
} from './portfolio-logic';
import {
  DEFAULT_PROJECTS,
  DEFAULT_SKILL_GROUPS,
} from '../data/portfolio';

test('clampSkillLevel bounds values between 0 and 100', () => {
  assert.equal(clampSkillLevel(85.4), 85);
  assert.equal(clampSkillLevel(-10), 0);
  assert.equal(clampSkillLevel(140), 100);
  assert.equal(clampSkillLevel(Number.NaN), 0);
});

test('updateSkillInGroups updates only the targeted skill', () => {
  const updated = updateSkillInGroups(
    DEFAULT_SKILL_GROUPS,
    'programming',
    'Python',
    92
  );
  const prog = updated.find((g) => g.id === 'programming');
  assert.ok(prog);
  assert.equal(prog.skills.find((s) => s.name === 'Python')?.level, 92);
  assert.equal(prog.skills.find((s) => s.name === 'C')?.level, 78);
});

test('mergeStoredSkills safely hydrates valid overrides and ignores malformed input', () => {
  assert.deepEqual(mergeStoredSkills(DEFAULT_SKILL_GROUPS, 'invalid'), DEFAULT_SKILL_GROUPS);

  const hydrated = mergeStoredSkills(DEFAULT_SKILL_GROUPS, [
    { id: 'programming', skills: [{ name: 'Python', level: 95 }] },
  ]);
  const prog = hydrated.find((g) => g.id === 'programming');
  assert.equal(prog?.skills.find((s) => s.name === 'Python')?.level, 95);
  assert.equal(prog?.skills.find((s) => s.name === 'C++')?.level, 76);
});

test('isValidOptionalHttpUrl validates optional http/https URLs', () => {
  assert.equal(isValidOptionalHttpUrl(''), true);
  assert.equal(isValidOptionalHttpUrl('https://github.com/vishwapatil437-hub'), true);
  assert.equal(isValidOptionalHttpUrl('http://localhost:3000'), true);
  assert.equal(isValidOptionalHttpUrl('javascript:alert(1)'), false);
  assert.equal(isValidOptionalHttpUrl('not-a-url'), false);
});

test('updateProjectDetails validates summary length and URLs', () => {
  const invalidSummary = updateProjectDetails(DEFAULT_PROJECTS, 'attendease', {
    summary: 'Too short',
    githubUrl: 'https://github.com/vishwapatil437-hub',
    demoUrl: '',
  });
  assert.ok(invalidSummary.error);

  const invalidDemo = updateProjectDetails(DEFAULT_PROJECTS, 'attendease', {
    summary: 'Updated smart attendance tracking dashboard for students.',
    githubUrl: 'https://github.com/vishwapatil437-hub',
    demoUrl: 'ftp://invalid.example.com',
  });
  assert.ok(invalidDemo.error);

  const valid = updateProjectDetails(DEFAULT_PROJECTS, 'attendease', {
    summary: 'Updated smart attendance tracking dashboard for students.',
    githubUrl: 'https://github.com/vishwapatil437-hub/attendease',
    demoUrl: 'https://attendease.vercel.app',
  });
  assert.equal(valid.error, undefined);
  const updated = valid.projects.find((p) => p.id === 'attendease');
  assert.equal(updated?.demoUrl, 'https://attendease.vercel.app');
});

test('mergeStoredProjects restores valid custom project URLs', () => {
  const merged = mergeStoredProjects(DEFAULT_PROJECTS, [
    {
      id: 'real-estate',
      summary: 'Full-featured property search and favorites application.',
      githubUrl: 'https://github.com/vishwapatil437-hub/real-estate',
      demoUrl: 'https://real-estate-demo.vercel.app',
    },
  ]);
  const item = merged.find((p) => p.id === 'real-estate');
  assert.equal(item?.demoUrl, 'https://real-estate-demo.vercel.app');
});

test('validateContactForm catches missing/invalid fields and accepts valid input', () => {
  const emptyResult = validateContactForm({
    name: '',
    email: 'bad-email',
    subject: 'Hi',
    message: 'Short',
  });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.subject);
  assert.ok(emptyResult.errors.message);

  const validResult = validateContactForm({
    name: 'Ananya Sharma',
    email: 'ananya@example.org',
    subject: 'Project Collaboration',
    message: 'Hi Vishwa, I would love to collaborate on an ML project.',
  });
  assert.equal(validResult.isValid, true);
  assert.deepEqual(validResult.errors, {});
});

test('buildMailtoHref and formatContactMessageText construct clean output', () => {
  const input = {
    name: 'Rohan',
    email: 'rohan@domain.com',
    subject: 'Hello Vishwa',
    message: 'Great portfolio website!',
  };
  const href = buildMailtoHref('vishwa@example.com', input);
  assert.ok(href.startsWith('mailto:vishwa@example.com?subject=Hello%20Vishwa'));
  const text = formatContactMessageText(input);
  assert.ok(text.includes('Name: Rohan'));
  assert.ok(text.includes('Great portfolio website!'));
});

test('isPlaceholderValue detects unconfigured placeholder links', () => {
  assert.equal(isPlaceholderValue('your.email@example.com'), true);
  assert.equal(isPlaceholderValue('https://www.linkedin.com/in/your-linkedin-profile'), true);
  assert.equal(isPlaceholderValue('https://github.com/vishwapatil437-hub'), false);
});
