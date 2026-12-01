'use client'

import { useEffect, useRef, useState, type ReactNode, type ElementType } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { COPY, CONTACT } from '@/lib/content'

export const useCopy = () => {
  const { language } = useLanguage()
  return { c: COPY[language], lang: language }
}

/* ── Icons (stroke, 24px grid) ─────────────────────────────────────────── */
const P: Record<string, ReactNode> = {
  eye: <><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
  bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />,
  phone: <><rect x="6" y="2" width="12" height="20" rx="3" /><path d="M11 18h2" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
  globe: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" /></>,
  check: <><circle cx="12" cy="12" r="10" /><path d="m8 12 3 3 5-6" /></>,
  rocket: <><path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2" /><path d="M9 15 7 13c1-4 4-9 12-10-1 8-6 11-10 12Z" /><circle cx="14.5" cy="9.5" r="1.5" /></>,
  chat: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />,
  code: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  bulb: <><path d="M9 18h6M10 22h4" /><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2Z" /></>,
  alert: <><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4M12 17h.01" /></>,
  users: <><circle cx="9" cy="8" r="4" /><path d="M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3" /></>,
  help: <><circle cx="12" cy="12" r="10" /><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01" /></>,
  star: <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2L5.8 21 7 14.2 2 9.3l6.9-1L12 2Z" />,
  layers: <><path d="m12 2 10 5-10 5L2 7l10-5Z" /><path d="m2 17 10 5 10-5M2 12l10 5 10-5" /></>,
  server: <><rect x="3" y="3" width="18" height="7" rx="2" /><rect x="3" y="14" width="18" height="7" rx="2" /><path d="M7 6.5h.01M7 17.5h.01" /></>,
  palette: <><circle cx="13.5" cy="6.5" r="1" /><circle cx="17.5" cy="10.5" r="1" /><circle cx="8.5" cy="7.5" r="1" /><circle cx="6.5" cy="12.5" r="1" /><path d="M12 2a10 10 0 0 0 0 20c1 0 1.5-.8 1.5-1.5 0-.4-.2-.7-.4-1a1.6 1.6 0 0 1 1.2-2.7H16a6 6 0 0 0 6-6C22 6 17.5 2 12 2Z" /></>,
  chart: <path d="M3 3v18h18M7 15l4-4 3 3 6-6" />,
  shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />,
  lock: <><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>,
  headset: <><path d="M3 14v-2a9 9 0 0 1 18 0v2" /><path d="M21 15a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2v2ZM3 15a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2v2Z" /></>,
  translate: <><path d="M4 5h8M8 3v2M5 9c1.5 3 4 5 7 6M11 5c-1 4-3.5 7-7 9" /><path d="m13 21 4-9 4 9M14.5 18h5" /></>,
  mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m2 6 10 7 10-7" /></>,
  map: <><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z" /><circle cx="12" cy="10" r="2.5" /></>,
  clock: <><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>,
  wa: <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm4.8 13.6c-.2.6-1.2 1.1-1.7 1.2-.5.1-1 .1-3.2-.8-2.7-1.2-4.4-4-4.5-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.1.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 2 1.1 1 2 1.3 2.3 1.4.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.4.2.5.3.1.2.1.8-.2 1.3Z" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowUR: <path d="M7 17 17 7M8 7h9v9" />,
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 0 0 0-7.8Z" />,
  linkedin: <><rect x="2" y="2" width="20" height="20" rx="3" /><path d="M7 10v7M7 7h.01M11 17v-4a2 2 0 0 1 4 0v4M11 10v7" /></>,
  facebook: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V8.5a.5.5 0 0 1 .5-.5Z" />,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
  tiktok: <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.8 2.4 4.5 5 4.7" />,
  github: <path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5a3 3 0 0 0-.9-2.4c3-.3 6-1.5 6-6.6a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.1-.3-3.7 1.4a12.8 12.8 0 0 0-6.6 0C5.7.9 4.6 1.3 4.6 1.3a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 3 8.5c0 5.1 3 6.3 6 6.6a3 3 0 0 0-.9 2.3V21" />,
  youtube: <><rect x="2" y="5" width="20" height="14" rx="4" /><path d="m10 9 5 3-5 3V9Z" /></>,
  portfolio: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" /></>,
  cursor: <path d="m4 4 7 17 2.5-7.5L21 11 4 4Z" />,
  wifiOff: <path d="M2 2l20 20M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5.2-2.8M19 13a10 10 0 0 0-2-1.4M2 8.8a15 15 0 0 1 4.2-2.7M22 8.8A15 15 0 0 0 10.7 5M12 20h.01" />,
}

export type IconName = keyof typeof P

export function Icon({ name, className = 'h-5 w-5', fill = false }: { name: string; className?: string; fill?: boolean }) {
  const solid = fill || name === 'wa'
  return (
    <svg className={className} viewBox="0 0 24 24" fill={solid ? 'currentColor' : 'none'} stroke={solid ? 'none' : 'currentColor'} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {P[name] ?? null}
    </svg>
  )
}

export function MemberSocials({ links, className = '' }: { links: { name: string; href: string }[]; className?: string }) {
  if (!links.length) return null
  const label: Record<string, string> = { github: 'GitHub', linkedin: 'LinkedIn', instagram: 'Instagram', youtube: 'YouTube', portfolio: 'Portfólio' }
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {links.map((s) => (
        <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={label[s.name]} title={label[s.name]}
          className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black">
          <Icon name={s.name} className="h-4 w-4" />
        </a>
      ))}
    </div>
  )
}

export function Socials({ size = 'md', className = '' }: { size?: 'sm' | 'md'; className?: string }) {
  const box = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11'
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {CONTACT.social.map((s) => (
        <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name}
          className={`grid ${box} place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black`}>
          <Icon name={s.name.toLowerCase()} className="h-4 w-4" />
        </a>
      ))}
    </div>
  )
}

export const Arrow = ({ className = 'h-4 w-4' }: { className?: string }) => <Icon name="arrow" className={className} />
export const WaIcon = ({ className = 'h-4 w-4' }: { className?: string }) => <Icon name="wa" className={className} />

/** Icon tile used inline between words in titles */
export const InlineIcon = ({ name, light = false }: { name: string; light?: boolean }) => (
  <span className={`mx-[0.12em] inline-grid h-[0.92em] w-[0.92em] translate-y-[0.08em] place-items-center rounded-[0.22em] align-baseline shadow-lg ${light ? 'bg-black text-white' : 'bg-white text-black'}`}>
    <Icon name={name} className="h-[0.52em] w-[0.52em]" />
  </span>
)

/** Parses "texto {icon} texto" into text + inline icon tiles */
export function Rich({ text, light = false }: { text: string; light?: boolean }) {
  return (
    <>
      {text.split(/(\{\w+\})/g).map((part, i) => {
        const m = part.match(/^\{(\w+)\}$/)
        return m ? <InlineIcon key={i} name={m[1]} light={light} /> : <span key={i}>{part}</span>
      })}
    </>
  )
}

export const stripIcons = (t: string) => t.replace(/\{\w+\}\s?/g, '')

/* ── Scroll helpers ────────────────────────────────────────────────────── */
export function useInView<T extends HTMLElement>(threshold = 0.12) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect() }
    }, { threshold, rootMargin: '0px 0px -40px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return { ref, inView }
}

/** 0 → 1 progress of an element travelling through the viewport (sticky scenes) */
export function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [p, setP] = useState(0)
  useEffect(() => {
    let raf = 0
    const calc = () => {
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const total = r.height - window.innerHeight
      setP(total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : r.top < 0 ? 1 : 0)
    }
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(calc) }
    calc()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf) }
  }, [])
  return { ref, p }
}

export function Reveal({
  children, delay = 0, className = '', as: Tag = 'div',
}: { children: ReactNode; delay?: number; className?: string; as?: ElementType }) {
  const { ref, inView } = useInView<HTMLElement>()
  return (
    <Tag ref={ref} className={`reveal ${inView ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  )
}

/** Section label inside a small card */
export function Kicker({ children, icon = 'star', light = false }: { children: ReactNode; icon?: string; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide ${light ? 'border-black/10 bg-black/[0.04] text-black/70' : 'border-white/[0.12] bg-white/[0.06] text-white/80 backdrop-blur'}`}>
      <span className={`grid h-5 w-5 place-items-center rounded-full ${light ? 'bg-black text-white' : 'bg-white text-black'}`}>
        <Icon name={icon} className="h-3 w-3" />
      </span>
      {children}
    </span>
  )
}

export function SectionHead({ kicker, icon, title, sub, center = false, light = false }: { kicker: string; icon?: string; title: string; sub?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={`mb-12 md:mb-16 ${center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}>
      <Reveal><Kicker icon={icon} light={light}>{kicker}</Kicker></Reveal>
      <Reveal delay={80}><h2 className={`h2 mt-5 pb-1 ${light ? 'text-black' : ''}`}><Rich text={title} light={light} /></h2></Reveal>
      {sub && <Reveal delay={160}><p className={`mt-5 text-lg leading-relaxed ${light ? 'text-black/55' : 'text-white/55'}`}>{sub}</p></Reveal>}
    </div>
  )
}

/** Small hero used by inner pages */
export function PageHero({ title, sub, image = '/images/stock/devs.webp' }: { title: string; sub: string; image?: string }) {
  return (
    <section className="relative overflow-hidden pb-16 pt-40 md:pb-24 md:pt-48">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black" />
      <div className="wrap relative">
        <Reveal><h1 className="display fade-text pb-2 text-[clamp(3rem,10vw,8rem)]">{title}</h1></Reveal>
        <Reveal delay={120}><p className="mt-5 max-w-xl text-lg text-white/65">{sub}</p></Reveal>
      </div>
    </section>
  )
}
