import type { ReactNode } from 'react'

interface Props {
  numero: number
  titulo: string
  children: ReactNode
}

export default function Passo({ numero, titulo, children }: Props) {
  return (
    <section className="rounded-2xl border border-linha bg-white p-6 shadow-suave">
      <h2 className="flex items-center gap-3 text-lg font-bold text-tinta">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-menta text-sm text-primaria-escura">
          {numero}
        </span>
        {titulo}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  )
}