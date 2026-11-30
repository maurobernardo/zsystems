import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="grain relative grid min-h-[100svh] place-items-center overflow-hidden px-4 text-center">
      <div>
        <p className="display fade-text text-[clamp(7rem,30vw,18rem)] leading-none">404</p>
        <h1 className="mt-4 text-2xl font-bold">Página não encontrada</h1>
        <p className="mt-2 text-white/55">A página que procura não existe ou foi movida.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-light">Voltar ao início</Link>
          <Link href="/contacto" className="btn-ghost">Contacto</Link>
        </div>
      </div>
    </main>
  )
}
