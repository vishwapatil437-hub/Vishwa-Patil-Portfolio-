import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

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
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#0B1120] text-[#F8FAFC] font-sans antialiased selection:bg-[#2563EB]/30 selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
