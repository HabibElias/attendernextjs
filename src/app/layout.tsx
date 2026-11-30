import type { Metadata, Viewport } from 'next';
import { AppToaster } from '@/components/ui/app-toaster';
import { inter, playfair, poppins, SITE_METADATA } from '@/lib/layout-config';
import { THEME_INIT_SCRIPT } from '@/lib/theme';
import './globals.css';

export const metadata: Metadata = SITE_METADATA;

export const viewport: Viewport = {
  themeColor: '#0F76B0',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="antialiased">
        {children}
        <AppToaster />
      </body>
    </html>
  );
}
