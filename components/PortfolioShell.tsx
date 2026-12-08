'use client';

import React, { useState } from 'react';
import { PERSONAL_INFO } from '@/data/portfolio';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { AboutSection } from './AboutSection';
import { EducationSection } from './EducationSection';
import { SkillsSection } from './SkillsSection';
import { ProjectsSection } from './ProjectsSection';
import { ResumeSection, type ResumeStatus } from './ResumeSection';
import { ContactSection } from './ContactSection';
import { Footer } from './Footer';

export function PortfolioShell() {
  const [resumeStatus, setResumeStatus] = useState<ResumeStatus>('idle');

  const handleDownloadResume = async (scrollToResumeIfMissing = false) => {
    setResumeStatus('checking');
    try {
      const response = await fetch('/api/resume-status', {
        method: 'GET',
        cache: 'no-store',
      });
      const data = (await response.json()) as { available?: boolean };

      if (response.ok && data.available) {
        setResumeStatus('available');
        const link = document.createElement('a');
        link.href = PERSONAL_INFO.resumePath;
        link.download = PERSONAL_INFO.resumeFileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        setResumeStatus('unavailable');
        if (scrollToResumeIfMissing) {
          document
            .getElementById('resume')
            ?.scrollIntoView({ behavior: 'smooth' });
        }
      }
    } catch {
      setResumeStatus('unavailable');
      if (scrollToResumeIfMissing) {
        document
          .getElementById('resume')
          ?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B1120] text-[#F8FAFC]">
      <Navbar />
      <main className="flex-1">
        <HeroSection
          onRequestResume={() => {
            void handleDownloadResume(true);
          }}
        />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <ResumeSection
          status={resumeStatus}
          onDownloadResume={() => {
            void handleDownloadResume(false);
          }}
        />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
