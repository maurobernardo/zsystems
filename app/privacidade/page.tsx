import LegalPage from '@/components/LegalPage'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('/privacidade', 'Política de Privacidade', 'Como a Z-Systems recolhe, usa e protege os seus dados pessoais.')

export default function Page() {
  return <LegalPage doc="privacidade" />
}
