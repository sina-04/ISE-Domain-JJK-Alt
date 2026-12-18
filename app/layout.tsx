import type { Metadata } from 'next';
import { Barlow_Condensed, Manrope } from 'next/font/google';
import './globals.css';
import './editorial.css';
import './domain-trees.css';
import './themes.css';
import './student-guide.css';
import './curriculum-timeline.css';
import { appearanceBootstrap } from '@/lib/style-preferences';
const display = Barlow_Condensed({
  weight: ['500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-latin-display',
});
const body = Manrope({ subsets: ['latin'], variable: '--font-latin-body' });
const publicBasePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const persianFontUrl = `${publicBasePath}/fonts/Dastkhat-Variable.woff2?v=1.220`;
const persianFontFaces = `
@font-face{font-family:'Dastkhat';src:url('${persianFontUrl}') format('woff2');font-weight:100 900;font-style:normal;font-display:swap}
`;
export const metadata: Metadata = {
  icons: { icon: `${publicBasePath}/favicon.svg` },
  title: {
    default: 'ISE Domain — Industrial & Systems Engineering',
    template: '%s | ISE Domain',
  },
  description:
    'Explore Industrial and Systems Engineering: courses, graduate pathways, tools and resources. In English and Persian.',
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="preload"
          href={persianFontUrl}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <style dangerouslySetInnerHTML={{ __html: persianFontFaces }} />
        <script
          dangerouslySetInnerHTML={{
            __html: appearanceBootstrap,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
