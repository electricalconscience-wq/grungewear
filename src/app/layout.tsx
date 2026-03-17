import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GrungeWear.net — Dress Like a 90s Icon',
  description: 'Grunge fashion archive. Kurt Cobain, Layne Staley, Eddie Vedder, Chris Cornell — their actual clothes, all buyable. Band tees, flannels, Doc Martens, and more.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  );
}
