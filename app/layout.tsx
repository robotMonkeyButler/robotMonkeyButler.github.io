import type { Metadata } from 'next';
import './globals.css';
import { analytics, profile } from './content';

const goatcounterCode = analytics.goatcounterCode.trim();

export const metadata: Metadata = {
  title: `${profile.name} — Academic Homepage`,
  description: `Academic homepage of ${profile.name}. Research, publications, and education.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/SourceSerif4Variable-Roman.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/InterVariable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        {goatcounterCode && <script data-goatcounter={`https://${goatcounterCode}.goatcounter.com/count`} async src="//gc.zgo.at/count.js" />}
      </head>
      <body>{children}</body>
    </html>
  );
}
