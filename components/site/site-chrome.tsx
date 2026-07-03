'use client'

import { Cursor } from '@/components/site/cursor'
import { Spotlight } from '@/components/site/spotlight'
import { ScrollProgress } from '@/components/site/scroll-progress'
import { KonamiBeastMode } from '@/components/site/konami'
import { Ambience } from '@/components/site/ambience'
import { Nav } from '@/components/site/nav'
import { Footer } from '@/components/site/footer'

export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ScrollProgress />
      <Nav />
      {children}
      <Footer />
      <Cursor />
      <Spotlight />
      <KonamiBeastMode />
      <Ambience />
    </>
  )
}
