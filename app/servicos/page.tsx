'use client'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { PageHero, useCopy } from '@/components/ui'
import { Shell, Services, Pains, Receive, Process, FAQ, CTA } from '@/components/sections'

export default function Page() {
  const { c } = useCopy()
  return (
    <>
      <Header />
      <Shell>
        <PageHero title={c.pages.services[0]} sub={c.pages.services[1]} />
        <Services full /><Pains /><Receive /><Process /><FAQ /><CTA />
      </Shell>
      <Footer />
    </>
  )
}
