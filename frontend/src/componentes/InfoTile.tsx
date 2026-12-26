import type { LucideIcon } from 'lucide-react'

interface Props {
  icone: LucideIcon
  rotulo: string
  valor: string
}

export default function InfoTile({ icone: Icone, rotulo, valor }: Props) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-linha bg-white p-4">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-menta text-primaria">
        <Icone size={20} aria-hidden="true" />
      </span>
      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-tinta-fraca">{rotulo}</p>
        <p className="font-bold text-tinta">{valor}</p>
      </div>
    </div>
  )
}