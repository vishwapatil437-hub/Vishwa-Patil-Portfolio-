'use client';

import React, { useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { Code2, Layout, Building2, User } from 'lucide-react';
import type { ProjectImageKey } from '@/data/portfolio';
import attendeaseImg from '@/src/assets/images/project_attendease_1796754256927.jpg';
import firstGitImg from '@/src/assets/images/project_first_git_1796754257173.jpg';
import realestateImg from '@/src/assets/images/project_realestate_1796754255872.jpg';

const PROJECT_IMAGES: Record<ProjectImageKey, StaticImageData> = {
  attendease: attendeaseImg,
  'first-git': firstGitImg,
  realestate: realestateImg,
};

const PROJECT_FALLBACK_ICONS: Record<ProjectImageKey, React.ReactNode> = {
  attendease: <Layout className="w-8 h-8 text-cyan-400" aria-hidden="true" />,
  'first-git': <Code2 className="w-8 h-8 text-blue-400" aria-hidden="true" />,
  realestate: <Building2 className="w-8 h-8 text-cyan-400" aria-hidden="true" />,
};

export function PortraitImage({ alt }: { alt: string }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-full h-full min-h-[380px] flex flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#111827] to-[#0B1120] p-8 text-center">
        <div className="w-16 h-16 rounded-full border border-slate-700 bg-slate-800/80 flex items-center justify-center mb-4">
          <User className="w-8 h-8 text-cyan-400" aria-hidden="true" />
        </div>
        <p className="font-display text-lg font-semibold text-white">Vishwa Patil</p>
        <p className="text-sm text-slate-400 mt-1">B.Tech CSE (AI &amp; ML)</p>
      </div>
    );
  }

  return (
    <Image
      src="/assets/aistudio/image_b1c8639a.png"
      alt={alt}
      fill
      priority
      sizes="(max-width: 1024px) 100vw, 40vw"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className="object-cover object-[50%_68%]"
    />
  );
}

export function ProjectThumbnail({
  imageKey,
  alt,
  title,
}: {
  imageKey: ProjectImageKey;
  alt: string;
  title: string;
}) {
  const [hasError, setHasError] = useState(false);
  const src = PROJECT_IMAGES[imageKey];

  if (hasError || !src) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#111827] to-[#0B1120] p-6 text-center">
        {PROJECT_FALLBACK_ICONS[imageKey]}
        <span className="mt-3 text-sm font-medium text-slate-300">{title}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
    />
  );
}
