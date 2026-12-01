'use client'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { PageHero, useCopy } from '@/components/ui'
import { Shell, About, Process, Team, Testimonials, CTA } from '@/components/sections'

export default function Page() {
  const { c } = useCopy()
  return (
    <>
      <Header />
      <Shell>
        <PageHero title={c.pages.about[0]} sub={c.pages.about[1]} image="/images/stock/hero-team.webp" />
        <About full /><Process /><Team /><Testimonials /><CTA />
      </Shell>
      <Footer />
    </>
  )
}
