'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Reveal, Arrow, useCopy } from '@/components/ui'
import { Shell, CTA } from '@/components/sections'
import { getProjects } from '@/lib/content'

export default function ProjectPage() {
  const { id } = useParams<{ id: string }>()
  const { c, lang } = useCopy()
  const projects = getProjects(lang)
  const idx = projects.findIndex((p) => p.id === id)
  const p = projects[idx]
  const [zoom, setZoom] = useState<string | null>(null)

  if (!p) {
    return (
      <>
        <Header />
        <main className="wrap grid min-h-[70vh] place-items-center pt-32 text-center">
          <div>
            <h1 className="display text-5xl">404</h1>
            <Link href="/projectos" className="btn-ghost mt-8">{c.back}</Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  const images = p.gallery ? Array.from({ length: p.count }, (_, i) => `${p.gallery}/${i + 1}.webp`) : [p.image]
  const next = projects[(idx + 1) % projects.length]

  return (
    <>
      <Header />
      <Shell>
        <section className="pb-16 pt-40">
          <div className="wrap">
            <Reveal><Link href="/projectos" className="text-sm text-white/50 hover:text-white">← {c.nav.work}</Link></Reveal>
            <Reveal delay={80}><p className="kicker mt-10">{p.category}</p></Reveal>
            <Reveal delay={140}><h1 className="display fade-text mt-5 pb-2 text-[clamp(2.8rem,8vw,7rem)]">{p.title}</h1></Reveal>
            <div className="mt-10 grid gap-10 md:grid-cols-12">
              <Reveal delay={200} className="md:col-span-7"><p className="text-xl leading-relaxed text-white/65">{p.description}</p></Reveal>
              <Reveal delay={260} className="flex flex-col gap-6 md:col-span-5 md:items-end">
                <div className="flex flex-wrap gap-2 md:justify-end">{p.technologies.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn-light">{c.work.visit} <Arrow /></a>}
              </Reveal>
            </div>
          </div>
        </section>

        <section className="pb-24">
          <div className="wrap grid gap-4 md:grid-cols-2">
            {images.map((src, i) => (
              <Reveal key={src} delay={(i % 2) * 80} className={i === 0 ? 'md:col-span-2' : ''}>
                <button onClick={() => setZoom(src)} className="relative block aspect-[16/10] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#111]">
                  <Image src={src} alt={`${p.title} ${i + 1}`} fill sizes="(min-width:768px) 60vw, 100vw" className="object-cover object-top transition-transform duration-700 hover:scale-[1.03]" />
                </button>
              </Reveal>
            ))}
          </div>
        </section>

        <Link href={`/projects/${next.id}`} className="group block border-y border-white/10 py-16">
          <div className="wrap flex items-center justify-between gap-6">
            <div>
              <p className="kicker">{c.work.view}</p>
              <p className="display mt-4 text-4xl transition-transform duration-500 group-hover:translate-x-3 md:text-7xl">{next.title}</p>
            </div>
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full border border-white/20 transition-colors group-hover:bg-white group-hover:text-black"><Arrow className="h-6 w-6" /></span>
          </div>
        </Link>
        <CTA />
      </Shell>
      <Footer />

      {zoom && (
        <button onClick={() => setZoom(null)} className="fixed inset-0 z-[60] grid place-items-center bg-black/95 p-4" aria-label="Fechar">
          <div className="relative h-full w-full max-w-6xl"><Image src={zoom} alt="" fill sizes="100vw" className="object-contain" /></div>
        </button>
      )}
    </>
  )
}
