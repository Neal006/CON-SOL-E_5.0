import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'CON-SOL-E 5.0 | Nirma University Automation Team',
  description:
    'Portfolio of CON-SOL-E 5.0, the automation team from Nirma University that represented the institution at the 6th Mitsubishi Electric Cup National Level and secured 4th position.',
  keywords: [
    'CON-SOL-E 5.0',
    'Nirma University',
    'Mitsubishi Electric Cup',
    'Industrial Automation',
    'National Level',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
