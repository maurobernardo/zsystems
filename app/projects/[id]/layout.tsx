import type { Metadata } from 'next'
import { getProjects } from '@/lib/content'
import { pageMeta } from '@/lib/seo'

export function generateStaticParams() {
  return getProjects('pt').map((p) => ({ id: p.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const p = getProjects('pt').find((x) => x.id === id)
  if (!p) return { title: 'Projecto não encontrado', robots: { index: false } }
  return pageMeta(`/projects/${p.id}`, p.title, `${p.category}: ${p.description}`, p.image)
}

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
  return children
}
