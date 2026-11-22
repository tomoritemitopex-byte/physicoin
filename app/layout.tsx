import type { Metadata } from 'next';
import { Archivo_Black, Space_Grotesk, Space_Mono } from 'next/font/google';
import './globals.css';

const display = Archivo_Black({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-display',
});
const ui = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-ui',
});
const mono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://physicoin.vercel.app'),
  title: 'PHYSI — Live Timetable, Built by Students',
  description: 'Student-powered real-time timetable. Share what you hear, confirm what you see. Advisory, not official.',
  keywords: 'timetable, student, events, live, verify, campus, medical',
  openGraph: {
    title: 'PHYSI — Live Timetable',
    description: 'Student-powered real-time timetable. Share what you hear, confirm what you see.',
    images: [{ url: '/icon-512.png', width: 512, height: 512, alt: 'PHYSI' }],
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#c6f135',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${ui.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="icon" href="/icon-192.png" sizes="192x192" type="image/png" />
        <link rel="apple-touch-icon" href="/icon-512.png" sizes="512x512" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#c6f135" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-title" content="PHYSI" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body
        className="min-h-screen bg-sky-3 text-ink antialiased"
        style={{
          backgroundColor: 'var(--physi-bg)',
          color: 'var(--physi-text)',
          fontFamily: 'var(--font-ui), system-ui, sans-serif',
        }}
      >
        <noscript>
          <div
            style={{
              background: '#ffd23f',
              color: '#0b0b0b',
              padding: '12px',
              textAlign: 'center',
              fontFamily: 'monospace',
              fontWeight: 700,
            }}
          >
            PHYSI needs JavaScript to verify events. The timetable HTML still loads — enable JS for full
            interactivity.
          </div>
        </noscript>
        {children}
      </body>
    </html>
  );
}
