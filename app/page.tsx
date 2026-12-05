import { HomeBento } from '@/components/portfolio/home-bento'
import { SiteFooter } from '@/components/portfolio/site-footer'
import { SiteHeader } from '@/components/portfolio/site-header'

export default function Page() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col gap-12 px-4 py-10 sm:px-6 lg:py-16">
      <SiteHeader />
      <HomeBento />
      <SiteFooter />
    </main>
  )
}
