import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Fraunces, Nunito } from 'next/font/google'
import { TripProvider } from '@/lib/trip-store'
import { SiteNav } from '@/components/site-nav'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
})
const nunito = Nunito({ subsets: ['latin'], variable: '--font-nunito' })

export const metadata: Metadata = {
  title: 'Turismo comunitario en Yucatán con Raíces',
  description:
    'Raíces: tu guía digital conversacional para vivir experiencias auténticas en Yucatán con comunidades, artesanos y productores locales.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f7f4ee',
  width: 'device-width',
  initialScale: 1,
}

import { LanguageProvider } from '@/lib/i18n/context'
import { VisitorTracker } from '@/components/visitor-tracker'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es-MX" className={`bg-background ${fraunces.variable} ${nunito.variable}`}>
      <body className="min-h-dvh antialiased">
        <LanguageProvider>
          <TripProvider>
            <VisitorTracker />
            <SiteNav />
            <div className="pb-24 md:pb-0">{children}</div>
          </TripProvider>
        </LanguageProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
