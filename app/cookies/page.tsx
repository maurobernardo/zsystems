import LegalPage from '@/components/LegalPage'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('/cookies', 'Política de Cookies', 'Que cookies a Z-Systems usa no seu website e como os pode gerir.')

export default function Page() {
  return <LegalPage doc="cookies" />
}
