'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { useCopy, Icon } from './ui'
import { CONTACT } from '@/lib/content'

export default function Header() {
  const { c } = useCopy()
  const { language, setLanguage } = useLanguage()
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => { setOpen(false) }, [pathname])

  // Scrollspy: the section crossing the upper third of the screen is the active one
  const [active, setActive] = useState('topo')
  useEffect(() => {
    if (pathname !== '/') return
    const ids = ['topo', 'projectos', 'servicos', 'sobre', 'equipa', 'contacto']
    const onScroll = () => {
      const line = window.innerHeight / 3
      let current = 'topo'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Same order as the sections on the home page
  const links = [
    { href: '/#topo', id: 'topo', page: '/', label: c.nav.home },
    { href: '/#projectos', id: 'projectos', page: '/projectos', label: c.nav.work },
    { href: '/#servicos', id: 'servicos', page: '/servicos', label: c.nav.services },
    { href: '/#sobre', id: 'sobre', page: '/sobre', label: c.nav.about },
    { href: '/#equipa', id: 'equipa', page: '/sobre', label: c.nav.team },
    { href: '/#contacto', id: 'contacto', page: '/contacto', label: c.nav.contact },
  ]
  const isActive = (href: string) => {
    const l = links.find((x) => x.href === href)!
    return pathname === '/' ? l.id === active : l.page !== '/' && pathname?.startsWith(l.page)
  }

  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-black">
        {language === 'pt' ? 'Saltar para o conteúdo' : 'Skip to content'}
      </a>

      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <nav className={`mx-auto flex max-w-[1240px] items-center justify-between rounded-full py-2 pl-5 pr-2 transition-all duration-500 ${scrolled ? 'border border-white/10 bg-[#111]/80 shadow-[0_10px_40px_rgba(0,0,0,.5)] backdrop-blur-xl' : 'border border-transparent'}`}>
          <Link href="/" className="flex items-center gap-2.5" aria-label="Z-Systems, início">
            <Image src="/images/logo-clean.webp" alt="" width={34} height={24} className="h-6 w-auto" priority />
            <span className="text-[17px] font-extrabold tracking-tight">Z-Systems</span>
          </Link>

          <ul className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setActive(l.id)} className={`block rounded-full px-4 py-2 text-sm font-medium transition-colors ${isActive(l.href) ? 'bg-white text-black' : 'text-white/60 hover:text-white'}`}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <button onClick={() => setLanguage(language === 'pt' ? 'en' : 'pt')} className="grid h-10 w-10 place-items-center rounded-full text-xs font-bold text-white/60 hover:text-white" aria-label="Mudar idioma / Change language">
              {language === 'pt' ? 'EN' : 'PT'}
            </button>
            <a href={CONTACT.waText(c.cta.msg)} target="_blank" rel="noopener noreferrer" className="hidden items-center gap-2 rounded-full bg-white py-1.5 pl-4 pr-1.5 text-sm font-semibold text-black transition hover:bg-white/85 sm:inline-flex">
              {c.nav.cta}
              <span className="grid h-7 w-7 place-items-center rounded-full bg-black text-white"><Icon name="arrowUR" className="h-3.5 w-3.5" /></span>
            </a>
            <button onClick={() => setOpen(true)} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/[0.04] lg:hidden" aria-label="Abrir menu" aria-expanded={open}>
              <span className="flex flex-col gap-1"><span className="h-px w-4 bg-white" /><span className="h-px w-4 bg-white" /><span className="h-px w-4 bg-white" /></span>
            </button>
          </div>
        </nav>
      </header>

      {/* Drawer */}
      <div className={`fixed inset-0 z-[60] transition-opacity duration-500 ${open ? 'visible opacity-100' : 'invisible opacity-0'}`} aria-hidden={!open}>
        <button className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} aria-label="Fechar menu" tabIndex={-1} />
        <aside className={`absolute right-0 top-0 flex h-full w-full max-w-sm flex-col border-l border-white/10 bg-[#0b0b0b] p-7 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${open ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2.5">
              <Image src="/images/logo-clean.webp" alt="" width={34} height={24} className="h-6 w-auto" />
              <span className="text-lg font-extrabold">Z-Systems</span>
            </span>
            <button onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-lg" aria-label="Fechar menu">×</button>
          </div>
          <ul className="mt-12 space-y-1">
            {links.map((l, i) => (
              <li key={l.href} style={{ transitionDelay: `${open ? 120 + i * 50 : 0}ms` }} className={`transition-all duration-500 ${open ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'}`}>
                <Link href={l.href} className={`flex items-center gap-3 py-2 text-3xl font-bold tracking-tight ${isActive(l.href) ? 'text-white' : 'text-white/55 hover:text-white'}`}>
                  {isActive(l.href) && <span className="h-px w-5 bg-white" />}{l.label}
                </Link>
              </li>
            ))}
          </ul>
          <a href={CONTACT.waText(c.cta.msg)} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex w-fit items-center gap-2 rounded-full bg-white py-1.5 pl-5 pr-1.5 font-semibold text-black">
            {c.nav.cta}<span className="grid h-8 w-8 place-items-center rounded-full bg-black text-white"><Icon name="arrowUR" className="h-4 w-4" /></span>
          </a>
          <div className="mt-auto space-y-2 text-sm text-white/45">
            <p className="flex items-center gap-2"><Icon name="wa" className="h-4 w-4" /> {CONTACT.phone}</p>
            <p className="flex items-center gap-2"><Icon name="mail" className="h-4 w-4" /> {CONTACT.email}</p>
          </div>
        </aside>
      </div>
    </>
  )
}
