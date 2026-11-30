import type { MetadataRoute } from 'next'

const BASE = 'https://zsystems.online'
const NOW = new Date().toISOString()

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [['', 1], ['/sobre', 0.8], ['/servicos', 0.9], ['/projectos', 0.85], ['/contacto', 0.9], ['/privacidade', 0.3], ['/cookies', 0.3], ['/termos', 0.3]]
  return [
    ...pages.map(([p, priority]) => ({ url: `${BASE}${p}`, lastModified: NOW, changeFrequency: 'monthly' as const, priority })),
    ...['agro', 'bioclean', 'ucm', 'deyril', 'samson', 'feg'].map((id) => ({
      url: `${BASE}/projects/${id}`, lastModified: NOW, changeFrequency: 'monthly' as const, priority: 0.75,
    })),
  ]
}
