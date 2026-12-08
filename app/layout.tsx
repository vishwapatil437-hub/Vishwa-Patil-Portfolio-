
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'Vishwa Patil — Portfolio',
  description:
    'Personal portfolio of Vishwa Patil, Computer Science Engineering (AI & ML) student at REVA University and aspiring software developer.',

  openGraph: {
    title: 'Vishwa Patil — Portfolio',
    description:
      'Personal portfolio of Vishwa Patil, Computer Science Engineering (AI & ML) student at REVA University and aspiring software developer.',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Vishwa Patil — Portfolio',
    description:
      'Personal portfolio of Vishwa Patil, Computer Science Engineering (AI & ML) student at REVA University and aspiring software developer.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        suppressHydrationWarning
        className="bg-[#0B1120] text-[#F8FAFC] font-sans antialiased selection:bg-[#2563EB]/30 selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
