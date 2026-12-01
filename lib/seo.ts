import type { Metadata } from 'next'

export const SITE_URL = 'https://zsystems.online'
export const SITE_NAME = 'Z-Systems'

/** Per-page metadata: title, description, canonical and social cards in one place. */
export function pageMeta(path: string, title: string, description: string, image?: string): Metadata {
  const url = `${SITE_URL}${path}`
  const images = image ? [{ url: image, width: 1200, height: 630, alt: title }] : undefined
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', locale: 'pt_MZ', url, siteName: SITE_NAME, title: `${title} | ${SITE_NAME}`, description, ...(images && { images }) },
    twitter: { card: 'summary_large_image', title: `${title} | ${SITE_NAME}`, description, ...(images && { images: images.map((i) => i.url) }) },
  }
}
