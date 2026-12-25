import { ArrowRight, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router'

interface Props {
  para: string
  icone: LucideIcon
  titulo: string
  texto?: string | null
  acao?: string
}

export default function Mosaico({ para, icone: Icone, titulo, texto, acao = 'Explorar' }: Props) {
  return (
    <Link
      to={para}
      className="group flex h-full flex-col rounded-2xl border border-linha bg-white p-6 shadow-suave transition duration-300 hover:-translate-y-1 hover:border-primaria-viva hover:shadow-media"
    >
      <span className="grid h-12 w-12 place-items-center rounded-xl bg-menta text-primaria">
        <Icone size={24} aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-lg font-bold text-tinta">{titulo}</h3>
      {texto && <p className="mt-1 text-sm text-tinta-suave">{texto}</p>}
      <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-bold text-primaria">
        {acao}
        <ArrowRight
          size={16}
          className="transition group-hover:translate-x-1"
          aria-hidden="true"
        />
      </span>
    </Link>
  )
}