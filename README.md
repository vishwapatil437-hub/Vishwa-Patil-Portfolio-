# Vishwa Patil — Personal Portfolio

A modern, responsive developer portfolio built for **Vishwa Patil**, a 2nd-year B.Tech Computer Science Engineering (Artificial Intelligence & Machine Learning) student at **REVA University**.

## Features

- **Hero & Academic Snapshot**: Clean split-screen introduction with portrait, primary actions, GitHub/LinkedIn links, and academic summary.
- **About & Education**: Narrative overview of CS, AI & ML interests alongside structured REVA University academic details.
- **Interactive Technical Skills**: Categorized skills (Programming, Web Development, Database, Tools, AI & ML) with filter tabs and live editable proficiency sliders persisted in `localStorage`.
- **Editable Project Showcase**: Featured projects (*AttendEase*, *My First Git Project*, and *Real Estate Listing Platform*) with live preview modals and inline browser editing for descriptions, GitHub URLs, and Live Demo URLs.
- **Resume Section**: Academic overview paired with a `resume.pdf` download check that gracefully displays a clear placeholder message until `/public/resume.pdf` is uploaded.
- **Validated Contact Section**: Accessible form validation with transparent feedback and working `mailto:` / copy-message actions.

## Tech Stack

- **Framework**: Next.js 15 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Motion (`motion/react`)
- **Icons**: Lucide React (`lucide-react`)

## Project Structure

```text
├── app/
│   ├── globals.css          # Tailwind v4 setup and smooth scrolling
│   ├── layout.tsx           # Typography (Plus Jakarta Sans, DM Sans, JetBrains Mono) & metadata
│   └── page.tsx             # Home page entry
├── components/              # Modular UI sections (Navbar, Hero, About, Education, Skills, Projects, Resume, Contact, Footer)
├── data/
│   └── portfolio.ts         # Central editable portfolio content (personal info, skills, projects)
├── hooks/
│   └── use-local-storage-state.ts
├── lib/
│   ├── portfolio-logic.ts   # Validation, skill/project merging, URL utilities
│   └── portfolio-logic.test.ts
└── public/                  # Place your resume.pdf here (/public/resume.pdf)
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Run the development server**

   ```bash
   npm run dev
   ```

   Open `http://localhost:3000` in your browser.

3. **Run unit tests**

   ```bash
   npx --yes tsx --test lib/portfolio-logic.test.ts
   ```

4. **Build for production**

   ```bash
   npm run build
   ```

## Customization Guide

1. **Personal Links & Email**: Edit `PERSONAL_INFO` in `data/portfolio.ts` to update your LinkedIn URL and email address.
2. **Resume PDF**: Place your exported resume file at `public/resume.pdf`.
3. **Projects & Skills**: Update `DEFAULT_PROJECTS` and `DEFAULT_SKILL_GROUPS` in `data/portfolio.ts` for permanent defaults, or test adjustments directly in the browser UI.

## Deploying to Vercel

1. Push this repository to GitHub (`https://github.com/vishwapatil437-hub`).
2. Import the repository in [Vercel](https://vercel.com).
3. Vercel automatically detects Next.js (`npm run build`). Click **Deploy**.
