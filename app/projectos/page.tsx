'use client'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { PageHero, useCopy } from '@/components/ui'
import { Shell, Work, Testimonials, CTA } from '@/components/sections'

export default function Page() {
  const { c } = useCopy()
  return (
    <>
      <Header />
      <Shell>
        <PageHero title={c.pages.work[0]} sub={c.pages.work[1]} image="/Projectos/Bio/1.webp" />
        <Work /><Testimonials /><CTA />
      </Shell>
      <Footer />
    </>
  )
}
