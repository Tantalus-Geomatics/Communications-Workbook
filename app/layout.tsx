import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Communication Mastery & Deliberate Practice Workbook',
  description:
    'A deliberate practice workbook for 8 unified communication skills, daily somatic & phone-use tracking, progressive practice tiers, and 5-minute weekly analytics reviews.',
  openGraph: {
    title: 'Communication Mastery & Deliberate Practice Workbook',
    description:
      'A deliberate practice workbook for 8 unified communication skills, daily somatic & phone-use tracking, progressive practice tiers, and 5-minute weekly analytics reviews.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Communication Mastery & Deliberate Practice Workbook',
    description:
      'A deliberate practice workbook for 8 unified communication skills, daily somatic & phone-use tracking, progressive practice tiers, and 5-minute weekly analytics reviews.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className="bg-[#F1F5F9] text-[#0F172A] font-sans antialiased selection:bg-[#1D5C59]/15 selection:text-[#0F172A]"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
