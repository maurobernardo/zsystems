'use client'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { PageHero, useCopy } from '@/components/ui'
import { Shell, Contact, FAQ } from '@/components/sections'

export default function Page() {
  const { c } = useCopy()
  return (
    <>
      <Header />
      <Shell>
        <PageHero title={c.pages.contact[0]} sub={c.pages.contact[1]} image="/images/stock/handshake.webp" />
        <Contact /><FAQ />
      </Shell>
      <Footer />
    </>
  )
}
