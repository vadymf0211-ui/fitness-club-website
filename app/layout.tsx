import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Oswald, Inter } from 'next/font/google'
import { SiteChrome } from '@/components/site/site-chrome'
import './globals.css'

const oswald = Oswald({
  weight: ['500', '600', '700'],
  subsets: ['latin', 'cyrillic'],
  variable: '--font-anton',
})

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-archivo',
})

export const metadata: Metadata = {
  title: 'IRON DISTRICT — Тренируйся так, будто это важно',
  description:
    'IRON DISTRICT — премиальный клуб силовой и функциональной подготовки. Элитные тренеры, жёсткие программы, ноль оправданий. Вступай в квартал.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#1a1a1a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ru"
      className={`bg-background ${oswald.variable} ${inter.variable}`}
    >
      <body className="antialiased font-sans grain">
        <SiteChrome>{children}</SiteChrome>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
