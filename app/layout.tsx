import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import './globals.css';

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  weight: ['400', '500', '700', '800'],
  display: 'swap',
});

const description =
  'Thomas McClean: Technology Manager at Just Eat Takeaway, software engineer, and maker of liveworkspace, real-time apps for working together.';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.tommcclean.me'),
  title: 'Thomas McClean: Manager. Engineer. Maker.',
  description,
  openGraph: {
    title: 'Thomas McClean: Manager. Engineer. Maker.',
    description,
    url: 'https://www.tommcclean.me',
    siteName: 'tommcclean.me',
    images: [{ url: '/images/avatar.jpg', width: 800, height: 800, alt: 'Thomas McClean' }],
    type: 'profile',
  },
  twitter: { card: 'summary', title: 'Thomas McClean', description },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
};

export const viewport: Viewport = {
  themeColor: '#0c0f0c',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={mono.variable}>
      <body className="font-mono antialiased">
        <div className="backdrop" aria-hidden />
        {children}
      </body>
    </html>
  );
}
