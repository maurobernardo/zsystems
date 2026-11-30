'use client'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import {
  Shell, Hero, Blink, WordReveal, Work, Pains, Pieces, Impact, Receive, Services,
  About, Process, Team, Testimonials, FAQ, CTA, Contact,
} from '@/components/sections'
import { useCopy } from '@/components/ui'

export default function Home() {
  const { c } = useCopy()
  return (
    <>
      <Header />
      <Shell>
        <Hero />
        <Blink />
        <WordReveal text={c.blink.body} />
        <Work limit={4} />
        <Pains />
        <Pieces />
        <Impact />
        <Receive />
        <Services />
        <About />
        <Process />
        <Team />
        <Testimonials />
        <FAQ />
        <CTA />
        <Contact />
      </Shell>
      <Footer />
    </>
  )
}
