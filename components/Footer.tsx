'use client'

import Link from 'next/link'
import { useCopy, Icon, Socials } from './ui'
import { CONTACT } from '@/lib/content'

export default function Footer() {
  const { c, lang } = useCopy()
  const pages = [
    { href: '/', label: c.nav.home },
    { href: '/sobre', label: c.nav.about },
    { href: '/servicos', label: c.nav.services },
    { href: '/projectos', label: c.nav.work },
    { href: '/contacto', label: c.nav.contact },
  ]
  const legal = [
    { href: '/privacidade', label: c.footer.privacy },
    { href: '/cookies', label: 'Cookies' },
    { href: '/termos', label: c.footer.terms },
  ]
  const reach = [
    { icon: 'wa', label: CONTACT.phone, href: CONTACT.wa },
    { icon: 'mail', label: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: 'map', label: CONTACT.address, href: CONTACT.maps },
  ]
  const head = 'mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-white/40'

  return (
    <footer className="px-3 pb-3 pt-10 sm:px-5 sm:pb-5">
      <div className="gborder mx-auto max-w-[1240px]">
        <div className="gin px-6 py-10 md:px-12 md:py-14">
          <div className="flex flex-col gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="flex items-center gap-3 text-2xl font-extrabold tracking-tight">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/logo-clean.webp" alt="" className="h-7 w-auto" />Z-Systems
              </p>
              <p className="mt-4 max-w-md text-white/55">{c.footer.tagline}</p>
            </div>
            <a href={CONTACT.waText(c.cta.msg)} target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-3 rounded-full bg-white py-2 pl-6 pr-2 font-semibold text-black transition hover:bg-white/85">
              {c.nav.cta}<span className="grid h-9 w-9 place-items-center rounded-full bg-black text-white"><Icon name="arrowUR" className="h-4 w-4" /></span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 pt-10 md:grid-cols-12">
            <div className="md:col-span-3">
              <p className={head}>{c.footer.pages}</p>
              <ul className="space-y-3 text-sm">
                {pages.map((l) => <li key={l.href}><Link href={l.href} className="text-white/65 hover:text-white">{l.label}</Link></li>)}
              </ul>
            </div>
            <div className="md:col-span-2">
              <p className={head}>Legal</p>
              <ul className="space-y-3 text-sm">
                {legal.map((l) => <li key={l.href}><Link href={l.href} className="text-white/65 hover:text-white">{l.label}</Link></li>)}
              </ul>
            </div>
            <div className="col-span-2 md:col-span-4">
              <p className={head}>{c.footer.reach}</p>
              <ul className="space-y-3 text-sm">
                {reach.map((r) => (
                  <li key={r.icon}>
                    <a href={r.href} target={r.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="flex items-center gap-3 text-white/65 hover:text-white">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/[0.06]"><Icon name={r.icon} className="h-4 w-4" /></span>{r.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 md:col-span-3">
              <p className={head}>{c.footer.follow}</p>
              <Socials />
              <p className="mt-5 text-sm text-white/45">{lang === 'pt' ? 'Seg a Sex, 9:00 às 18:00' : 'Mon to Fri, 9:00 to 18:00'}</p>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Z-Systems. {c.footer.rights}</p>
            <p>{lang === 'pt' ? 'Beira, Moçambique' : 'Beira, Mozambique'}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
