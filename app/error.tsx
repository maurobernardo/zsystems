'use client'

import Link from 'next/link'
import { useEffect } from 'react'

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error) }, [error])
  return (
    <main className="grid min-h-[100svh] place-items-center px-4 text-center">
      <div>
        <p className="kicker justify-center">Erro</p>
        <h1 className="display fade-text mt-5 pb-2 text-[clamp(2.6rem,8vw,6rem)]">Algo correu mal.</h1>
        <p className="mt-3 text-white/55">Tente novamente. Se persistir, fale connosco.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <button onClick={reset} className="btn-light">Tentar novamente</button>
          <Link href="/" className="btn-ghost">Voltar ao início</Link>
        </div>
      </div>
    </main>
  )
}
