'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { Reveal, SectionHead, Kicker, Arrow, WaIcon, Icon, Rich, Socials, MemberSocials, useCopy, useScrollProgress } from './ui'
import { CONTACT, getProjects, team, TESTIMONIALS } from '@/lib/content'
import { translations } from '@/lib/translations'

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const range = (p: number, start: number, end: number) => clamp((p - start) / (end - start))

/* Design-tool selection: frame + handles + size label + named cursor */
function Sel({ children, label, color, delay }: { children: React.ReactNode; label: string; color: string; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [size, setSize] = useState('')
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setSize(`${Math.round(e.contentRect.width)} × ${Math.round(e.contentRect.height)}`))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const d = { ['--d' as string]: `${delay}s` } as React.CSSProperties
  return (
    <span ref={ref} className="relative inline-block" style={d}>
      {children}
      <span className="sel pointer-events-none absolute max-md:!hidden -inset-1.5 rounded-md border" style={{ borderColor: color, background: `${color}14` }} aria-hidden="true">
        {['-left-1 -top-1', '-right-1 -top-1', '-left-1 -bottom-1', '-right-1 -bottom-1'].map((p) => (
          <span key={p} className={`absolute h-2 w-2 border bg-black ${p}`} style={{ borderColor: color }} />
        ))}
        <span className="absolute -bottom-7 left-1/2 hidden -translate-x-1/2 rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold leading-normal tracking-normal text-black sm:block" style={{ background: color }}>{size}</span>
      </span>
      <span className="sel-cur pointer-events-none absolute max-md:!hidden -bottom-3 -right-3 z-10 flex items-start" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" className="drop-shadow-[0_3px_8px_rgba(0,0,0,.6)]"><path d="M4 2.5 20 11l-7 1.8L9.5 20 4 2.5Z" fill={color} stroke="#000" strokeWidth="1.2" strokeLinejoin="round" /></svg>
        <span className="mt-4 -ml-1 whitespace-nowrap rounded-full rounded-tl-none px-2.5 py-1 font-sans text-[11px] font-bold leading-normal tracking-normal text-black shadow-lg" style={{ background: color }}>{label}</span>
      </span>
    </span>
  )
}

/* ── HERO ─────────────────────────────────────────────────────────────── */
export function Hero() {
  const { c, lang } = useCopy()
  const [y, setY] = useState(0)
  useEffect(() => {
    const on = () => setY(window.scrollY)
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <section id="topo" className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 pb-40 pt-32 text-center">
      <div className="absolute inset-0" style={{ transform: `translateY(${y * 0.3}px) scale(1.1)` }}>
        <Image src="/images/stock/hero-team.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-40" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black" />
      <div className="horizon" aria-hidden="true" />

      <div className="relative mx-auto max-w-5xl" style={{ opacity: 1 - clamp(y / 600), transform: `translateY(${y * -0.12}px)` }}>
        <Reveal><Kicker icon="map">{c.hero.kicker}</Kicker></Reveal>
        <h1 className="display mt-7 text-[clamp(2.9rem,9vw,7.5rem)]">
          <Reveal as="span" delay={100} className="block"><Sel label="Design" color="#a78bfa" delay={1.4}><span className="block px-2">{c.hero.title[0]}<br />{c.hero.title[1]}</span></Sel></Reveal>
          <Reveal as="span" delay={250} className="mt-1 block">
            <Sel label={lang === 'pt' ? 'Tipografia' : 'Typography'} color="#fb923c" delay={1.9}><span className="mark"><span>{c.hero.title[2]}</span></span></Sel>
          </Reveal>
        </h1>
        <Reveal delay={400} className="mt-8">
          <Sel label="Copy" color="#34d399" delay={2.2}><p className="mx-auto max-w-2xl px-1 py-2 text-base leading-relaxed text-white/65 sm:text-lg md:px-3 md:text-xl">{c.hero.sub}</p></Sel>
        </Reveal>

        <Reveal delay={520} className="mt-10 flex flex-col items-center justify-center gap-8 sm:flex-row">
          <Sel label="WhatsApp" color="#facc15" delay={3}>
          <a href={CONTACT.waText(c.cta.msg)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-full bg-white py-2 pl-6 pr-2 font-semibold text-black shadow-[0_0_40px_rgba(255,255,255,.25)] transition hover:shadow-[0_0_60px_rgba(255,255,255,.4)]">
            {c.hero.primary}
            <span className="grid h-9 w-9 place-items-center rounded-full bg-black text-white"><Icon name="arrowUR" className="h-4 w-4" /></span>
          </a>
          </Sel>
          <Sel label={lang === 'pt' ? 'Prova social' : 'Social proof'} color="#60a5fa" delay={3.8}>
          <div className="flex items-center gap-3 p-1.5 text-left">
            <div className="flex -space-x-3">
              {TESTIMONIALS.pt.map((t) => (
                <Image key={t.name} src={t.image} alt="" width={40} height={40} className="h-10 w-10 rounded-full border-2 border-black object-cover" />
              ))}
            </div>
            <div>
              <div className="flex gap-0.5 text-white">{[0, 1, 2, 3, 4].map((i) => <Icon key={i} name="star" fill className="h-3.5 w-3.5" />)}</div>
              <p className="mt-1 max-w-[200px] text-xs leading-snug text-white/55">{lang === 'pt' ? 'Clientes satisfeitos em Moçambique e fora' : 'Happy clients in Mozambique and abroad'}</p>
            </div>
          </div>
          </Sel>
        </Reveal>
      </div>

      <div className="absolute inset-x-0 bottom-8 z-10">
        <Ticker words={c.ticker} />
      </div>
    </section>
  )
}

/* ── TICKER ───────────────────────────────────────────────────────────── */
export function Ticker({ words }: { words: string[] }) {
  const row = [...words, ...words]
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]" aria-hidden="true">
      <div className="marquee">
        {row.map((w, i) => (
          <span key={i} className="flex shrink-0 items-center whitespace-nowrap px-6 text-sm font-medium text-white/45 md:px-8">
            <span className="mr-6 h-1 w-1 rounded-full bg-white/30 md:mr-8" />{w}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ── BLINK (photo + giant title, parallax) ────────────────────────────── */
export function Blink() {
  const { c } = useCopy()
  const { ref, p } = useScrollProgress<HTMLDivElement>()
  return (
    <section ref={ref} className="relative h-[160vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0" style={{ transform: `scale(${1.25 - p * 0.25})` }}>
          <Image src="/images/stock/blink.webp" alt="" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black" />
        <div className="relative flex h-full items-start justify-center pt-[16vh] text-center">
          <h2 className="display text-[clamp(3.4rem,13vw,11rem)] drop-shadow-[0_10px_40px_rgba(0,0,0,.4)]" style={{ transform: `translateY(${p * -60}px)`, opacity: 1 - range(p, 0.75, 1) }}>
            {c.blink.title[0]}<br />{c.blink.title[1]}
          </h2>
        </div>
      </div>
    </section>
  )
}

/* ── WORD REVEAL (text writes itself as you scroll) ───────────────────── */
export function WordReveal({ text }: { text: string }) {
  const { ref, p } = useScrollProgress<HTMLDivElement>()
  const words = text.split(' ')
  const lit = p * 1.15 * words.length
  return (
    <section ref={ref} className="relative h-[220vh]">
      <div className="sticky top-0 flex h-[100svh] items-center">
        <p className="wrap display text-[clamp(1.9rem,4.6vw,4rem)] leading-[1.12] tracking-[-0.03em]">
          {words.map((w, i) => (
            <span key={i} className="transition-colors duration-300" style={{ color: i < lit ? '#fff' : 'rgba(255,255,255,.16)' }}>{w} </span>
          ))}
        </p>
      </div>
    </section>
  )
}

/* ── PAINS (with mini illustrations) ──────────────────────────────────── */
function PainArt({ i, pt }: { i: number; pt: boolean }) {
  if (i === 0) return (
    <div className="w-full overflow-hidden rounded-xl bg-white p-3 text-[10px] text-black/70 shadow-xl">
      <div className="flex items-center gap-2 rounded-md bg-black/5 px-2 py-1"><Icon name="lock" className="h-3 w-3 text-red-600" /><span className="font-semibold text-red-600">{pt ? 'Não seguro' : 'Not secure'}</span><span className="truncate text-black/40">http://empresa-2019.co.mz</span></div>
      <div className="mt-3 h-16 rounded bg-gradient-to-r from-sky-300 to-yellow-200 [transform:scaleX(1.25)]" />
      <p className="mt-2 font-serif text-sm font-bold text-blue-800 underline">{pt ? 'BEM-VINDO AO NOSSO SITE!!!' : 'WELCOME TO OUR WEBSITE!!!'}</p>
      <p className="mt-1 text-black/40">{pt ? '© 2019 · actualizado há 6 anos' : '© 2019 · updated 6 years ago'}</p>
    </div>
  )
  if (i === 1) return (
    <div className="mx-auto h-40 w-24 rounded-[18px] border-4 border-white/80 bg-white p-1.5 shadow-xl">
      <div className="h-full overflow-hidden rounded-[10px] bg-neutral-100 text-[7px] text-black">
        <div className="w-[160%] bg-neutral-800 p-1 text-white">{pt ? 'MENU HOME SOBRE SERVIÇOS CONTACTO' : 'MENU HOME ABOUT SERVICES CONTACT'}</div>
        <div className="m-1 h-10 w-[150%] bg-neutral-300" />
        <p className="m-1 w-[140%] leading-tight">{pt ? 'Texto minúsculo que sai do ecrã e obriga a fazer zoom…' : 'Tiny text that runs off screen and forces you to zoom…'}</p>
        <div className="m-1 w-[130%] rounded bg-blue-600 p-1 text-white">{pt ? 'Botão cortado' : 'Cut-off button'}</div>
      </div>
    </div>
  )
  if (i === 2) return (
    <div className="w-full rounded-xl bg-white p-6 text-center shadow-xl">
      <span className="mx-auto block h-8 w-8 rounded-full border-[3px] border-black/10 border-t-black/60 [animation:spin_1s_linear_infinite]" />
      <div className="mx-auto mt-5 h-1.5 w-full overflow-hidden rounded bg-black/10"><div className="h-full bg-black/50 [animation:load_6s_ease-out_infinite]" /></div>
      <p className="mt-3 text-xs text-black/50">{pt ? 'A carregar…' : 'Loading…'}</p>
    </div>
  )
  return (
    <svg viewBox="0 0 200 120" className="h-32 w-full text-white/70" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 5" aria-hidden="true">
      <circle cx="20" cy="95" r="4" fill="currentColor" stroke="none" />
      <path d="M20 95C60 95 50 30 90 40s20 60 50 40 10-60 40-50" />
      <path d="M150 20l12 12M162 20l-12 12" strokeDasharray="0" strokeWidth="2.5" />
    </svg>
  )
}

export function Pains() {
  const { c, lang } = useCopy()
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead kicker={c.pains.kicker} icon="alert" title={c.pains.title} />
      </div>
      <div className="wrap">
        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
          {c.pains.items.map(([t, d], i) => (
            <Reveal key={t} delay={i * 90} className="w-[82%] shrink-0 snap-center sm:w-[60%] md:w-auto">
              <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-5">
                <div className="grid h-52 place-items-center rounded-2xl bg-white/[0.04] p-4">
                  <PainArt i={i} pt={lang === 'pt'} />
                </div>
                <h3 className="mt-6 text-2xl font-bold tracking-tight">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{d}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── EVERY PIECE HAS ITS PLACE (tiles scatter, then land inside text) ─── */
const TILES = ['eye', 'bolt', 'phone', 'search', 'wa']
const SCATTER = [[-34, -26, -18], [-22, 18, 14], [6, -34, 9], [28, 10, -12], [36, -22, 20]]

export function Pieces() {
  const { c } = useCopy()
  const { ref, p } = useScrollProgress<HTMLDivElement>()
  const titleOut = range(p, 0.08, 0.2)
  const scatter = range(p, 0.18, 0.45)
  const gather = range(p, 0.5, 0.65)
  const textIn = range(p, 0.55, 0.75)
  return (
    <section ref={ref} className="relative h-[380vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <Image src="/images/stock/laptop-dark.webp" alt="" fill sizes="100vw" className="object-cover opacity-40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent,rgba(0,0,0,.85))]" />

        <div className="absolute inset-0 grid place-items-center px-4 text-center" style={{ opacity: 1 - titleOut, transform: `translateY(${titleOut * -40}px)` }}>
          <h2 className="display text-[clamp(2.8rem,8vw,6.5rem)]">{c.pieces.title[0]}<br /><span className="fade-text">{c.pieces.title[1]}</span></h2>
        </div>

        <div className="absolute inset-0 grid place-items-center" style={{ opacity: titleOut * (1 - gather) }}>
          <div className="flex gap-2 md:gap-3">
            {TILES.map((n, i) => {
              const [x, y, r] = SCATTER[i]
              return (
                <span key={n} className="grid h-14 w-14 place-items-center rounded-xl bg-white text-black shadow-2xl md:h-20 md:w-20"
                  style={{ transform: `translate(${x * scatter}vw, ${y * scatter}vh) rotate(${r * scatter}deg) scale(${1 - scatter * 0.3})` }}>
                  <Icon name={n} className="h-6 w-6 md:h-8 md:w-8" />
                </span>
              )
            })}
          </div>
        </div>

        <div className="absolute inset-0 grid place-items-center px-4" style={{ opacity: textIn, transform: `translateY(${(1 - textIn) * 30}px)` }}>
          <p className="display mx-auto max-w-5xl text-center text-[clamp(1.8rem,4.6vw,4rem)] leading-[1.25] tracking-[-0.03em]">
            <Rich text={c.pieces.text} />
          </p>
        </div>
      </div>
    </section>
  )
}

export function Impact() {
  const { c } = useCopy()
  return (
    <section className="relative overflow-hidden">
      <Image src="/Projectos/Agro/1.webp" alt="" fill sizes="100vw" className="object-cover object-top opacity-35" />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/40 to-black" />
      <div className="wrap relative grid min-h-[80vh] place-items-center py-24 text-center">
        <div>
          <Reveal><h2 className="display text-[clamp(3rem,9vw,7.5rem)]">{c.pieces.impact}</h2></Reveal>
          <Reveal delay={120}><p className="mx-auto mt-6 max-w-xl text-xl text-white/75 md:text-2xl">{c.pieces.impactSub}</p></Reveal>
        </div>
      </div>
    </section>
  )
}

/* ── ABOUT ────────────────────────────────────────────────────────────── */
const VALUE_ICONS = ['bulb', 'shield', 'chat', 'headset']
export function About({ full = false }: { full?: boolean }) {
  const { c } = useCopy()
  return (
    <section id="sobre" className="section scroll-mt-20">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-center">
        <Reveal className="relative lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
            <Image src="/images/stock/devs.webp" alt="Equipa a desenvolver software" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1.5s] hover:scale-105" />
          </div>
          <div className="float absolute -bottom-6 right-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-black/80 p-4 backdrop-blur-xl md:-right-6">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-black"><Icon name="map" /></span>
            <div><p className="font-bold">{c.contact.kicker === 'Contact' ? 'Beira, Mozambique' : 'Beira, Moçambique'}</p><p className="text-xs text-white/50">Ponta-Gea</p></div>
          </div>
        </Reveal>
        <div className="lg:col-span-6">
          <Reveal><Kicker icon="users">{c.about.kicker}</Kicker></Reveal>
          <Reveal delay={80}><h2 className="h2 mt-5 pb-1"><Rich text={c.about.title} /></h2></Reveal>
          <Reveal delay={160}><p className="mt-6 text-lg leading-relaxed text-white/60">{c.about.body}</p></Reveal>
          <Reveal delay={220}><p className="mt-4 border-l-2 border-white pl-4 text-lg leading-relaxed text-white">{c.about.mission}</p></Reveal>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {c.about.values.map(([t, d], i) => (
              <Reveal key={t} delay={260 + i * 60} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-white/25">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-black"><Icon name={VALUE_ICONS[i]} /></span>
                <div><p className="font-semibold">{t}</p><p className="mt-1 text-sm text-white/50">{d}</p></div>
              </Reveal>
            ))}
          </div>
          {!full && <Reveal delay={500} className="mt-10"><Link href="/sobre" className="btn-ghost">{c.about.more} <Arrow /></Link></Reveal>}
        </div>
      </div>
    </section>
  )
}

/* ── SERVICES ─────────────────────────────────────────────────────────── */
const SERVICE_ICONS = ['globe', 'layers', 'phone', 'palette', 'server', 'chart']
export function Services({ full = false }: { full?: boolean }) {
  const { c } = useCopy()
  return (
    <section id="servicos" className="section scroll-mt-20">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHead kicker={c.services.kicker} icon="code" title={c.services.title} sub={c.services.sub} />
          {!full && <Reveal className="mb-12 md:mb-16"><Link href="/servicos" className="btn-ghost shrink-0">{c.services.more} <Arrow /></Link></Reveal>}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.services.items.map(([title, items], i) => (
            <Reveal key={title} delay={(i % 3) * 80}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:p-7 transition-all duration-500 hover:-translate-y-1 hover:border-white/30 hover:bg-white hover:text-black">
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-black transition-colors duration-500 group-hover:bg-black group-hover:text-white md:h-14 md:w-14">
                    <Icon name={SERVICE_ICONS[i]} className="h-6 w-6" />
                  </span>
                  <span className="font-mono text-xs opacity-40">0{i + 1}</span>
                </div>
                <h3 className="mt-5 text-xl font-bold tracking-tight md:mt-10 md:text-2xl">{title}</h3>
                <ul className="mt-4 space-y-2">
                  {items.map((it) => (
                    <li key={it} className="flex items-center gap-2 text-sm opacity-65"><Icon name="check" className="h-4 w-4 shrink-0" />{it}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── WHAT YOU GET (light) ─────────────────────────────────────────────── */
const RECEIVE_ICONS = ['palette', 'phone', 'search', 'wa', 'translate', 'headset']
export function Receive() {
  const { c } = useCopy()
  return (
    <section className="section bg-gradient-to-b from-[#f4f4f4] to-[#e6e6e6] text-black">
      <div className="wrap">
        <SectionHead kicker={c.receive.kicker} icon="check" title={c.receive.title} light />
        <div className="border-t border-black/10">
          {c.receive.items.map(([t, d], i) => (
            <Reveal key={t} delay={i * 50}>
              <div className="group grid gap-3 border-b border-black/10 py-7 md:grid-cols-12 md:items-center md:gap-8">
                <div className="flex items-center gap-4 md:col-span-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-black text-white transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110"><Icon name={RECEIVE_ICONS[i]} /></span>
                  <h3 className="text-2xl font-bold tracking-tight md:text-3xl">{t}</h3>
                </div>
                <p className="text-black/60 md:col-span-7 md:text-lg">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── WORK ─────────────────────────────────────────────────────────────── */
function Browser({ src, title, url }: { src: string; title: string; url: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#161616] shadow-[0_30px_80px_rgba(0,0,0,.6)]">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <span className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" /></span>
        <span className="mx-auto flex max-w-[70%] items-center gap-1.5 truncate rounded-md bg-white/[0.06] px-3 py-1 text-[11px] text-white/50"><Icon name="lock" className="h-3 w-3" />{url}</span>
      </div>
      <div className="relative aspect-[1906/913] overflow-hidden bg-black">
        <Image src={src} alt={title} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-contain transition-transform duration-[1.2s] group-hover:scale-[1.03]" />
      </div>
    </div>
  )
}

export function Work({ limit }: { limit?: number }) {
  const { c, lang } = useCopy()
  const projects = getProjects(lang).slice(0, limit)
  return (
    <section id="projectos" className="section scroll-mt-20 relative overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-white/[0.05] blur-3xl" />
      <div className="wrap relative">
        <SectionHead kicker={c.work.kicker} icon="rocket" title={c.work.title} sub={c.work.sub} />
        <div className="space-y-6">
          {projects.map((p, i) => {
            const url = p.link ? p.link.replace(/^https?:\/\//, '').replace(/\/.*$/, '') : 'zsystems.online'
            return (
              <Reveal key={p.id}>
                <div className="gborder group transition-transform duration-500 hover:-translate-y-1">
                  <div className="gin grid items-center gap-6 p-3 sm:p-4 md:p-6 lg:grid-cols-12 lg:gap-10 lg:p-8">
                    <Link href={`/projects/${p.id}`} className={`block lg:col-span-7 ${i % 2 ? 'lg:order-2' : ''}`} aria-label={p.title}>
                      <Browser src={p.image} title={p.title} url={url} />
                    </Link>
                    <div className={`px-2 pb-4 lg:col-span-5 lg:px-0 lg:pb-0 ${i % 2 ? 'lg:order-1' : ''}`}>
                      <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-black">{p.category}</span>
                      <h3 className="display mt-4 text-[1.75rem] leading-tight md:mt-5 md:text-5xl">{p.title}</h3>
                      <div className="mt-4 flex flex-wrap gap-2 md:mt-6">{p.technologies.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                      <div className="mt-6 flex flex-wrap gap-2 md:mt-8 md:gap-3">
                        <Link href={`/projects/${p.id}`} className="inline-flex items-center gap-3 rounded-full bg-white py-1.5 pl-5 pr-1.5 text-sm font-semibold text-black transition hover:bg-white/85">
                          {c.work.view}<span className="grid h-8 w-8 place-items-center rounded-full bg-black text-white"><Icon name="arrowUR" className="h-4 w-4" /></span>
                        </Link>
                        {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-2.5"><Icon name="globe" className="h-4 w-4" /> {c.work.visit}</a>}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
        <Reveal className="mt-16 flex flex-col items-center gap-6 text-center">
          <p className="display text-3xl md:text-5xl">{c.work.next}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={CONTACT.waText(c.cta.msg)} target="_blank" rel="noopener noreferrer" className="btn-light"><WaIcon /> {c.hero.primary}</a>
            {limit && <Link href="/projectos" className="btn-ghost">{c.work.all} <Arrow /></Link>}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ── PROCESS ──────────────────────────────────────────────────────────── */
const STEP_ICONS = ['chat', 'palette', 'code', 'rocket']
export function Process() {
  const { c, lang } = useCopy()
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead kicker={c.process.kicker} icon="clock" title={c.process.title} />
        <div className="relative grid gap-2 md:grid-cols-4 md:gap-4">
          <div className="absolute left-0 right-0 top-[44px] hidden h-px bg-gradient-to-r from-transparent via-white/25 to-transparent md:block" />
          {c.process.steps.map(([t, d], i) => (
            <Reveal key={t} delay={i * 110} className="relative flex gap-5 md:block">
              {i < 3 && <span className="absolute bottom-[-1rem] left-[31px] top-16 w-px bg-white/15 md:hidden" />}
              <span className="relative z-10 grid h-16 w-16 shrink-0 place-items-center rounded-full border border-white/15 bg-black md:h-[88px] md:w-[88px]">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-black md:h-14 md:w-14"><Icon name={STEP_ICONS[i]} className="h-5 w-5 md:h-6 md:w-6" /></span>
              </span>
              <div className="pb-6 md:pb-0">
              <p className="mt-1 font-mono text-xs text-white/40 md:mt-6">{lang === 'pt' ? 'PASSO' : 'STEP'} 0{i + 1}</p>
              <h3 className="mt-2 text-xl font-bold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── TEAM (CEO featured) ──────────────────────────────────────────────── */
export function Team() {
  const { c, lang } = useCopy()
  const t = translations[lang].team
  const [ceo, ...others] = team
  const ceoData = t[ceo.key]
  const coo = others.find((m) => m.key === 'developer1')!
  const cooData = t[coo.key]
  const rest = others.filter((m) => m !== coo)
  return (
    <section id="equipa" className="section scroll-mt-24">
      <div className="wrap">
        <SectionHead kicker={c.team.kicker} icon="users" title={c.team.title} sub={t.subtitle} />

        <Reveal>
          <article className="gborder">
            <div className="gin relative grid md:grid-cols-12">
              <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-white/[0.06] blur-3xl" />
              <div className="relative p-3 md:col-span-5 md:p-4">
                <div className="relative aspect-[453/550] overflow-hidden rounded-[1.6rem] bg-[radial-gradient(ellipse_at_50%_35%,#3a3a3a,#141414_70%)]">
                  <Image src={ceo.image} alt={ceoData.name} fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover object-top" />
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
                  <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-3 py-1.5 text-xs font-semibold backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" /> {lang === 'pt' ? 'Beira, Moçambique' : 'Beira, Mozambique'}
                  </span>
                </div>
              </div>
              <div className="relative flex flex-col justify-center px-6 pb-10 pt-4 md:col-span-7 md:px-12 md:py-12">
                <Kicker icon="star">{ceoData.role}</Kicker>
                <h3 className="display mt-6 text-5xl md:text-7xl">{ceoData.name}</h3>
                <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/60">{ceoData.bio}</p>
                <figure className="relative mt-9 rounded-2xl border border-white/10 bg-white/[0.03] p-6 pt-7">
                  <span className="absolute -top-4 left-6 grid h-8 w-8 place-items-center rounded-full bg-white text-xl font-extrabold leading-none text-black">“</span>
                  <blockquote className="text-lg font-medium leading-relaxed text-white/90 md:text-xl">{c.team.quote}</blockquote>
                </figure>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={CONTACT.waText(c.cta.msg)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-full bg-white py-1.5 pl-5 pr-1.5 text-sm font-semibold text-black transition hover:bg-white/85">
                    {lang === 'pt' ? 'Falar comigo' : 'Talk to me'}<span className="grid h-8 w-8 place-items-center rounded-full bg-black text-white"><WaIcon /></span>
                  </a>
                </div>
                <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/40">{lang === 'pt' ? 'Siga' : 'Follow'}</span>
                  <MemberSocials links={ceo.socials} />
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        <Reveal>
          <article className="gborder mt-4">
            <div className="gin relative grid md:grid-cols-12">
              <div className="relative p-3 md:col-span-4 md:p-4">
                <div className="relative aspect-square overflow-hidden rounded-[1.4rem] bg-[radial-gradient(ellipse_at_50%_35%,#3a3a3a,#141414_70%)]">
                  <Image src={coo.image} alt={cooData.name} fill sizes="(min-width:768px) 33vw, 100vw" className="object-contain object-bottom" />
                </div>
              </div>
              <div className="relative flex flex-col justify-center px-6 pb-8 pt-2 md:col-span-8 md:px-10 md:py-10">
                <Kicker icon="bolt">{cooData.role}</Kicker>
                <h3 className="display mt-5 text-4xl md:text-5xl">{cooData.name}</h3>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-white/60 md:text-lg">{cooData.bio}</p>
                <div className="mt-7 flex items-center gap-4 border-t border-white/10 pt-5">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/40">{lang === 'pt' ? 'Siga' : 'Follow'}</span>
                  <MemberSocials links={coo.socials} />
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        <div className="mb-6 mt-14 flex items-center gap-4">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/45">{c.team.rest}</p>
          <span className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {rest.map((m, i) => {
            const p = t[m.key]
            return (
              <Reveal key={m.key} delay={i * 80} className="h-full">
                <article className="gborder gborder-sm group h-full transition-transform duration-500 hover:-translate-y-1.5">
                  <div className="gin flex flex-col p-2.5">
                    <div tabIndex={0} className="relative aspect-square overflow-hidden rounded-[1.1rem] bg-[radial-gradient(ellipse_at_50%_35%,#3a3a3a,#141414_70%)] outline-none">
                      <Image src={m.image} alt={p.name} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-contain object-bottom transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/95 via-black/70 to-black/10 p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100">
                        <p className="translate-y-3 text-left text-sm leading-relaxed text-white/90 transition-transform duration-500 group-hover:translate-y-0 group-focus-within:translate-y-0">{p.bio}</p>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col items-center p-3.5 pb-2 text-center">
                      <p className="text-lg font-bold leading-tight">{p.name}</p>
                      <span className="mt-2 w-fit rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 text-xs font-medium text-white/70">{p.role}</span>
                      <MemberSocials links={m.socials} className="mt-auto justify-center pt-5" />
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ── TESTIMONIALS ─────────────────────────────────────────────────────── */
export function Testimonials() {
  const { c, lang } = useCopy()
  const items = TESTIMONIALS[lang]
  return (
    <section className="section overflow-hidden">
      <div className="wrap"><SectionHead kicker={c.testimonials.kicker} icon="heart" title={c.testimonials.title} /></div>
      <div className="[mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee marquee-slow gap-4 hover:[animation-play-state:paused]">
          {[...items, ...items].map((t, i) => (
            <figure key={i} className="flex w-[340px] shrink-0 flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.04] p-7 md:w-[420px]">
              <div className="flex gap-0.5">{[0, 1, 2, 3, 4].map((k) => <Icon key={k} name="star" fill className="h-4 w-4" />)}</div>
              <blockquote className="mt-5 text-lg leading-relaxed text-white/85">“{t.quote}”</blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <Image src={t.image} alt="" width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
                <div><p className="font-semibold">{t.name}</p><p className="text-sm text-white/50">{t.role}</p></div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── FAQ ──────────────────────────────────────────────────────────────── */
export function FAQ() {
  const { c } = useCopy()
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="duvidas" className="section">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal><Kicker icon="help">{c.faq.kicker}</Kicker></Reveal>
          <Reveal delay={80}><h2 className="display mt-5 pb-1 text-[clamp(2.2rem,8vw,3.6rem)] lg:text-[clamp(2.4rem,3.6vw,3.6rem)]"><Rich text={c.faq.title} /></h2></Reveal>
          <Reveal delay={160} className="mt-8">
            <a href={CONTACT.waText(c.cta.msg)} target="_blank" rel="noopener noreferrer" className="btn-ghost"><WaIcon /> {c.faq.more}</a>
          </Reveal>
        </div>
        <div className="space-y-3 lg:col-span-7">
          {c.faq.items.map(([q, a], i) => {
            const isOpen = open === i
            return (
              <Reveal key={q} delay={i * 40} className={`rounded-2xl border transition-colors ${isOpen ? 'border-white/25 bg-white/[0.06]' : 'border-white/10 bg-white/[0.02]'}`}>
                <button onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-6 p-5 text-left md:p-6">
                  <span className="text-base font-semibold md:text-lg">{q}</span>
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/20 text-lg transition-all duration-300 ${isOpen ? 'rotate-45 bg-white text-black' : ''}`}>+</span>
                </button>
                <div className={`grid transition-all duration-500 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                  <div className="overflow-hidden"><p className="px-5 pb-6 leading-relaxed text-white/60 md:px-6">{a}</p></div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ── CTA BAND ─────────────────────────────────────────────────────────── */
export function CTA() {
  const { c } = useCopy()
  return (
    <section className="px-3 py-10 sm:px-5">
      <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[2rem]">
        <Image src="/images/stock/handshake.webp" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative px-6 py-20 text-center md:py-28">
          <Reveal>
            <h2 className="display text-[clamp(2.4rem,7vw,6rem)]">{c.cta.title[0]}<br /><span className="mark"><span>{c.cta.title[1]}</span></span></h2>
          </Reveal>
          <Reveal delay={150} className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={CONTACT.waText(c.cta.msg)} target="_blank" rel="noopener noreferrer" className="btn-light !px-8 !py-4 text-base"><WaIcon className="h-5 w-5" /> {c.cta.button}</a>
            <a href={CONTACT.tel} className="btn-ghost !px-8 !py-4 text-base"><Icon name="phone" className="h-5 w-5" /> {CONTACT.phone}</a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ── CONTACT ──────────────────────────────────────────────────────────── */
export function Contact() {
  const { c, lang } = useCopy()
  const f = c.contact.form
  const [data, setData] = useState({ name: '', email: '', phone: '', company: '', message: '' })
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus(null)
    if (!data.name.trim() || !/^\S+@\S+\.\S+$/.test(data.email) || !data.message.trim()) { setStatus({ ok: false, msg: c.contact.required }); return }
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
    if (!serviceId || !templateId || !publicKey) { setStatus({ ok: false, msg: c.contact.notConfigured }); return }
    try {
      setSending(true)
      await emailjs.send(serviceId, templateId, {
        title: lang === 'pt' ? 'Novo contacto - Website' : 'New contact - Website',
        name: data.name, from_name: data.name, email: data.email, from_email: data.email,
        phone: data.phone, company: data.company, message: data.message, language: lang,
      }, { publicKey })
      setStatus({ ok: true, msg: c.contact.ok })
      setData({ name: '', email: '', phone: '', company: '', message: '' })
    } catch { setStatus({ ok: false, msg: c.contact.err }) } finally { setSending(false) }
  }

  const set = (k: keyof typeof data) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setData({ ...data, [k]: e.target.value })
  const input = 'mt-2 w-full rounded-xl border border-black/10 bg-black/[0.03] px-4 py-3.5 text-black placeholder-black/35 outline-none transition focus:border-black focus:bg-white'
  const Field = ({ k, label, type = 'text', req = false, ac }: { k: keyof typeof data; label: string; type?: string; req?: boolean; ac?: string }) => (
    <label className="block text-sm font-semibold text-black/75">{label}{req && ' *'}
      <input type={type} value={data[k]} onChange={set(k)} autoComplete={ac} required={req} className={input} />
    </label>
  )

  const info = [
    { icon: 'wa', k: 'WhatsApp', v: CONTACT.phone, href: CONTACT.wa },
    { icon: 'mail', k: 'Email', v: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: 'map', k: lang === 'pt' ? 'Morada' : 'Address', v: CONTACT.address, href: CONTACT.maps },
    { icon: 'clock', k: lang === 'pt' ? 'Horário' : 'Hours', v: c.contact.hours, href: null },
  ]

  return (
    <section id="contacto" className="section scroll-mt-20">
      <div className="wrap">
        <SectionHead kicker={c.contact.kicker} icon="mail" title={c.contact.title} sub={c.contact.sub} />
        <div className="grid gap-4 lg:grid-cols-12">
          <Reveal className="relative overflow-hidden rounded-[2rem] border border-white/10 lg:col-span-5">
            <Image src="/images/stock/handshake.webp" alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover opacity-30" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/95" />
            <div className="relative flex h-full flex-col p-7 md:p-9">
              <p className="text-2xl font-bold">{lang === 'pt' ? 'Fale directamente connosco' : 'Talk to us directly'}</p>
              <ul className="mt-8 space-y-3">
                {info.map((it) => {
                  const inner = (
                    <>
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-black"><Icon name={it.icon} /></span>
                      <span className="min-w-0"><span className="block text-xs uppercase tracking-[0.15em] text-white/45">{it.k}</span><span className="block break-words font-medium">{it.v}</span></span>
                    </>
                  )
                  return (
                    <li key={it.k}>
                      {it.href
                        ? <a href={it.href} target={it.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/40 p-3 backdrop-blur transition hover:border-white/40">{inner}</a>
                        : <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/40 p-3 backdrop-blur">{inner}</div>}
                    </li>
                  )
                })}
              </ul>
              <div className="mt-8 flex gap-2 pt-4 lg:mt-auto">
                <Socials />
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <form onSubmit={submit} noValidate className="h-full rounded-[2rem] bg-white p-5 text-black sm:p-7 md:p-10">
              <p className="text-2xl font-bold">{lang === 'pt' ? 'Peça o seu orçamento' : 'Request your quote'}</p>
              <p className="mt-1 text-sm text-black/50">{lang === 'pt' ? 'Gratuito e sem compromisso.' : 'Free, no commitment.'}</p>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {Field({ k: 'name', label: f.name, req: true, ac: 'name' })}
                {Field({ k: 'email', label: f.email, type: 'email', req: true, ac: 'email' })}
                {Field({ k: 'phone', label: f.phone, type: 'tel', ac: 'tel' })}
                {Field({ k: 'company', label: f.company, ac: 'organization' })}
              </div>
              <label className="mt-5 block text-sm font-semibold text-black/75">{f.message} *
                <textarea rows={5} value={data.message} onChange={set('message')} required className={`${input} resize-none`} placeholder={lang === 'pt' ? 'Conte-nos sobre o seu projecto…' : 'Tell us about your project…'} />
              </label>
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <p role="status" className={`text-sm ${status?.ok ? 'text-green-700' : 'text-black/60'}`}>{status?.msg}</p>
                <button type="submit" disabled={sending} className="inline-flex items-center gap-3 rounded-full bg-black py-2 pl-6 pr-2 font-semibold text-white transition hover:bg-black/85 disabled:opacity-50">
                  {sending ? f.sending : f.send}
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-black"><Icon name="arrowUR" className="h-4 w-4" /></span>
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ── FLOATING WHATSAPP + COOKIE ───────────────────────────────────────── */
export function FloatingWa() {
  const { c } = useCopy()
  return (
    <a href={CONTACT.waText(c.cta.msg)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-white text-black shadow-[0_10px_40px_rgba(0,0,0,.6)] transition-transform hover:scale-110">
      <WaIcon className="h-6 w-6" />
    </a>
  )
}

export function Cookies() {
  const { lang } = useCopy()
  const [show, setShow] = useState(false)
  useEffect(() => { try { if (!localStorage.getItem('zs-cookies')) setShow(true) } catch { /* ignore */ } }, [])
  const decide = (v: string) => { try { localStorage.setItem('zs-cookies', v) } catch { /* ignore */ } setShow(false) }
  if (!show) return null
  return (
    <div className="fixed inset-x-4 bottom-24 z-40 mx-auto max-w-md rounded-2xl border border-white/15 bg-black/90 p-5 text-center text-sm backdrop-blur-xl sm:bottom-6">
      <p className="text-white/70">
        {lang === 'pt' ? 'Usamos cookies essenciais e de análise para melhorar o site.' : 'We use essential and analytics cookies to improve the site.'}{' '}
        <Link href="/cookies" className="underline">{lang === 'pt' ? 'Saber mais' : 'Learn more'}</Link>
      </p>
      <div className="mt-4 flex justify-center gap-2">
        <button onClick={() => decide('all')} className="btn-light !px-4 !py-2 text-xs">{lang === 'pt' ? 'Aceitar' : 'Accept'}</button>
        <button onClick={() => decide('essential')} className="btn-ghost !px-4 !py-2 text-xs">{lang === 'pt' ? 'Só essenciais' : 'Essential only'}</button>
      </div>
    </div>
  )
}

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main id="conteudo">{children}</main>
      <FloatingWa />
      <Cookies />
    </>
  )
}
