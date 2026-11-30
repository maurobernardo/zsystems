import type { Metadata } from 'next'
import LegalPage from '@/components/LegalPage'

export const metadata: Metadata = { title: 'Política de Cookies' }

export default function Page() {
  return <LegalPage doc="cookies" />
}
