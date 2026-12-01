import LegalPage from '@/components/LegalPage'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('/termos', 'Termos de Serviço', 'Termos e condições de utilização do website e dos serviços da Z-Systems.')

export default function Page() {
  return <LegalPage doc="termos" />
}
