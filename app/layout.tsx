import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Farcaster Social Token Launchpad',
  description: 'Launch, manage, and grow your Farcaster community tokens on Base with advanced tokenomics.',
  openGraph: {
    title: 'Farcaster Social Token Launchpad',
    description: 'Launch, manage, and grow your Farcaster community tokens on Base',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
