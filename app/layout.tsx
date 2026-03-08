import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AetherOps | AI-Powered Operations',
  description:
    'AetherOps delivers intelligent operations for modern teams. AI-powered automation, observability, and reliability for your infrastructure.',
  openGraph: {
    title: 'AetherOps | AI-Powered Operations',
    description:
      'AI-powered operations for modern teams. Automation, observability, and reliability.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
