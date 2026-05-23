import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Manav Parekh - Full Stack & React Native Developer',
  description:
    'Premium full-stack developer specializing in React Native, Node.js, and modern web applications. Building digital products for ambitious brands.',
  keywords: [
    'React Native',
    'Full Stack Developer',
    'Node.js',
    'Next.js',
    'Web Developer',
    'Mobile Developer',
    'Surat',
    'India',
  ],
  authors: [{ name: 'Manav Parekh' }],
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
