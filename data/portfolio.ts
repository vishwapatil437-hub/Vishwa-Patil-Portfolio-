export type ProjectImageKey = 'attendease' | 'first-git' | 'realestate';

export interface SkillItem {
  name: string;
  level: number;
}

export interface SkillGroup {
  id: string;
  category: string;
  summary: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  technologies: string[];
  highlights: string[];
  githubUrl: string;
  demoUrl: string;
  imageKey: ProjectImageKey;
}

export interface EducationEntry {
  id: string;
  university: string;
  degree: string;
  department: string;
  specialization: string;
  academicYear: string;
  status: string;
  description: string;
  coursework: string[];
}

/**
 * Central Portfolio Configuration
 * ------------------------------------------------------------
 * Update your personal links, email, education, skills, and
 * project URLs here for permanent changes before deployment.
 */
export const PERSONAL_INFO = {
  name: 'Vishwa Patil',
  role: 'Computer Science Engineering Student | Aspiring Software Developer',
  headline: 'Aspiring Software Developer | AI & ML Enthusiast',
  heroIntro:
    'Second-year Computer Science Engineering student at REVA University specializing in Artificial Intelligence and Machine Learning. Passionate about building reliable software, exploring intelligent systems, and crafting clean web applications.',
  university: 'REVA University',
  degree: 'B.Tech in Computer Science Engineering',
  specialization: 'Artificial Intelligence and Machine Learning',
  academicYear: '2nd Year',
  githubUrl: 'https://github.com/vishwapatil437-hub',
  // Replace with your live LinkedIn profile URL when ready
  linkedinUrl: 'https://www.linkedin.com/in/your-linkedin-profile',
  // Replace with your preferred contact email address when ready
  email: 'your.email@example.com',
  // Place your PDF resume at /public/resume.pdf
  resumeFileName: 'resume.pdf',
  resumePath: '/resume.pdf',
};

export const ABOUT_DATA = {
  lead:
    'I am a 2nd-year B.Tech student in Computer Science Engineering (Artificial Intelligence & Machine Learning) at REVA University, driven by curiosity about how software and intelligent systems solve everyday problems.',
  paragraphs: [
    'My academic journey centers on building a strong foundation in programming languages such as C, C++, Python, and Java alongside modern web technologies including HTML, CSS, JavaScript, and React. I enjoy translating theoretical computer science concepts into structured, maintainable code.',
    'Beyond coursework, I explore how artificial intelligence and machine learning fundamentals connect with practical software products—from responsive student-facing dashboards to database-backed web platforms. Every project is an opportunity to refine my engineering discipline, learn new tools, and collaborate effectively with Git and GitHub.',
  ],
  focusAreas: [
    {
      title: 'Artificial Intelligence & ML',
      detail:
        'Studying foundational machine learning algorithms, data modeling concepts, and Python-based workflows.',
    },
    {
      title: 'Web Application Engineering',
      detail:
        'Designing responsive, accessible user interfaces with React, JavaScript, semantic HTML5, and modern CSS3.',
    },
    {
      title: 'Core Programming & Logic',
      detail:
        'Strengthening problem-solving skills across C, C++, Java, and Python with structured algorithms.',
    },
    {
      title: 'Data & Developer Tooling',
      detail:
        'Working with relational and document databases (MySQL, MongoDB) alongside Git, GitHub, and VS Code.',
    },
  ],
};

export const EDUCATION_ITEMS: EducationEntry[] = [
  {
    id: 'reva-btech',
    university: 'REVA University',
    degree: 'Bachelor of Technology (B.Tech)',
    department: 'Computer Science Engineering',
    specialization: 'Artificial Intelligence and Machine Learning',
    academicYear: '2nd Year',
    status: 'Currently Pursuing',
    description:
      'Pursuing an undergraduate engineering degree focused on computer science fundamentals, software development practices, and applied artificial intelligence and machine learning.',
    coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Artificial Intelligence Fundamentals',
      'Machine Learning Fundamentals',
      'Web Technologies',
    ],
  },
];

export const DEFAULT_SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    category: 'Programming',
    summary: 'Core languages for problem-solving, systems, and application logic.',
    skills: [
      { name: 'C', level: 78 },
      { name: 'C++', level: 76 },
      { name: 'Python', level: 84 },
      { name: 'Java', level: 72 },
    ],
  },
  {
    id: 'web',
    category: 'Web Development',
    summary: 'Frontend structure, responsive styling, and interactive interfaces.',
    skills: [
      { name: 'HTML', level: 88 },
      { name: 'CSS', level: 84 },
      { name: 'JavaScript', level: 80 },
      { name: 'React', level: 74 },
    ],
  },
  {
    id: 'database',
    category: 'Database',
    summary: 'Structured relational schemas and flexible document storage.',
    skills: [
      { name: 'MySQL', level: 76 },
      { name: 'MongoDB', level: 70 },
    ],
  },
  {
    id: 'tools',
    category: 'Tools',
    summary: 'Version control, collaborative workflows, and daily development.',
    skills: [
      { name: 'Git', level: 82 },
      { name: 'GitHub', level: 85 },
      { name: 'VS Code', level: 90 },
    ],
  },
  {
    id: 'aiml',
    category: 'AI & ML',
    summary: 'Foundational concepts in intelligent systems and predictive modeling.',
    skills: [
      { name: 'Machine Learning Fundamentals', level: 72 },
      { name: 'Artificial Intelligence Fundamentals', level: 74 },
    ],
  },
];

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'attendease',
    title: 'AttendEase – Smart Attendance Management System',
    shortTitle: 'AttendEase',
    summary:
      'A smart attendance management platform designed with a student-friendly dashboard to simplify daily attendance tracking, percentage calculation, and academic record management.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    highlights: [
      'Student-friendly dashboard for tracking subject-wise attendance',
      'Automated attendance percentage calculation and status clarity',
      'Clean responsive layout built with vanilla HTML, CSS, and JavaScript',
    ],
    githubUrl: 'https://github.com/vishwapatil437-hub',
    demoUrl: '',
    imageKey: 'attendease',
  },
  {
    id: 'first-git',
    title: 'My First Git Project – Personal Introduction Website',
    shortTitle: 'Personal Introduction Website',
    summary:
      'A responsive personal introduction website built with semantic HTML5 and modern CSS3, establishing clean layout structure and version-controlled publishing through Git and GitHub.',
    technologies: ['HTML5', 'CSS3'],
    highlights: [
      'Semantic HTML5 document structure for readability and accessibility',
      'Responsive CSS3 layout adapting smoothly across desktop and mobile',
      'Version-controlled repository workflow with Git and GitHub',
    ],
    githubUrl: 'https://github.com/vishwapatil437-hub',
    demoUrl: '',
    imageKey: 'first-git',
  },
  {
    id: 'real-estate',
    title: 'Real Estate Listing Platform',
    shortTitle: 'Real Estate Listing Platform',
    summary:
      'A modern property listing web application where users can search properties, apply multi-criteria filters, and save favorite listings, built with modular backend and database placeholders.',
    technologies: ['React', 'JavaScript', 'CSS', 'Backend & DB Placeholders'],
    highlights: [
      'Interactive property search and filter controls by location and budget',
      'Save and manage favorite properties in a persistent shortlist',
      'Component-based React architecture ready for backend API integration',
    ],
    githubUrl: 'https://github.com/vishwapatil437-hub',
    demoUrl: '',
    imageKey: 'realestate',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Resume', href: '#resume' },
] as const;
