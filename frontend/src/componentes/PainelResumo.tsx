import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

export interface LinhaResumo {
  icone: LucideIcon
  rotulo: string
  valor: string | null
  detalhe?: string
}

interface Props {
  titulo: string
  linhas: LinhaResumo[]
  vazio?: string
  children?: ReactNode
}

export default function PainelResumo({ titulo, linhas, vazio = 'Por escolher', children }: Props) {
  return (
    <aside
      aria-label={titulo}
      className="rounded-2xl border border-t-4 border-linha border-t-primaria bg-white p-6 shadow-media"
    >
      <h2 className="text-lg font-bold text-tinta">{titulo}</h2>

      <dl className="mt-5 space-y-4">
        {linhas.map((l) => {
          const Icone = l.icone
          return (
            <div key={l.rotulo} className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-menta text-primaria">
                <Icone size={18} aria-hidden="true" />
              </span>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-tinta-fraca">
                  {l.rotulo}
                </dt>
                <dd className={l.valor ? 'font-bold text-tinta' : 'text-tinta-fraca'}>
                  {l.valor ?? vazio}
                </dd>
                {l.detalhe && <dd className="text-sm text-tinta-suave">{l.detalhe}</dd>}
              </div>
            </div>
          )
        })}
      </dl>

      {children && <div className="mt-6 border-t border-linha pt-5">{children}</div>}
    </aside>
  )
}