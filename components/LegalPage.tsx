'use client'

import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { useLanguage } from '@/contexts/LanguageContext'
import { LEGAL, LEGAL_UI, type LegalKey } from '@/lib/legal'

const KEYS: LegalKey[] = ['privacidade', 'cookies', 'termos']

export default function LegalPage({ doc }: { doc: LegalKey }) {
  const { language } = useLanguage()
  const d = LEGAL[language][doc]
  const ui = LEGAL_UI[language]
  return (
    <>
      <Header />
      <main id="conteudo" className="wrap pb-24 pt-36">
        <div className="grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <span className="kicker">Legal</span>
              <nav className="mt-6 flex flex-wrap gap-2 lg:flex-col">
                {KEYS.map((k) => (
                  <Link key={k} href={`/${k}`} className={`rounded-full px-4 py-2 text-sm font-medium transition ${doc === k ? 'bg-white text-black' : 'border border-white/10 text-white/60 hover:text-white'}`}>{ui.links[k]}</Link>
                ))}
              </nav>
            </div>
          </aside>
          <div className="lg:col-span-9">
            <h1 className="display fade-text pb-2 text-[clamp(2.6rem,7vw,5rem)]">{d.title}</h1>
            <p className="mt-4 text-sm text-white/45">{ui.updated}: {d.updated} · Z-Systems · {ui.place}</p>
            <div className="mt-12 space-y-4">
              {d.sections.map((s) => (
                <section key={s.title} className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8">
                  <h2 className="text-xl font-bold">{s.title}</h2>
                  {s.content && <p className="mt-3 leading-relaxed text-white/60">{s.content}</p>}
                  {s.items && <ul className="mt-3 list-disc space-y-2 pl-5 text-white/60">{s.items.map((it) => <li key={it}>{it}</li>)}</ul>}
                </section>
              ))}
            </div>
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-white p-8 text-black">
              <p className="font-semibold">{ui.question}</p>
              <Link href="/contacto" className="rounded-full bg-black px-6 py-3 text-sm font-semibold text-white">{ui.contact}</Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
