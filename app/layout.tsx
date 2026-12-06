import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Geist } from 'next/font/google'
import './globals.css'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
})

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
})

export const metadata: Metadata = {
  title: 'Baterdene Ochirbal (babiga)',
  description:
    'Portfolio of Baterdene Ochirbal (babiga), a full-stack product engineer from Ulaanbaatar, Mongolia, building web and mobile products using modern technologies.',
  keywords: [
    'babiga',
    'Baterdene Ochirbal',
    'full-stack developer',
    'product engineer',
    'Ulaanbaatar',
    'Next.js',
    'React',
    'Flutter',
  ],
  manifest:"/site.webmanifest"
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${geist.variable} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
