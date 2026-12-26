import { Clock } from 'lucide-react'
import { Link } from 'react-router'
import type { Marcacao } from '../api/tipos'
import {
  dataLonga,
  diaDoMes,
  hora,
  mesAbreviado,
  textoRelativo,
} from '../utilitarios/datas'

const ESTADOS = {
  MARCADA: { texto: 'Marcada', chip: 'bg-menta text-primaria-escura', barra: 'border-l-primaria' },
  CANCELADA: { texto: 'Cancelada', chip: 'bg-ambar-suave text-ambar-texto', barra: 'border-l-ambar' },
  REALIZADA: { texto: 'Realizada', chip: 'bg-fundo-alt text-tinta-suave', barra: 'border-l-borda' },
} as const

interface Props {
  marcacao: Marcacao
  nome: string
  especialidades?: string
  alteravel: boolean
  aConfirmar: boolean
  aCancelar: boolean
  aoPedirCancelamento: () => void
  aoDesistir: () => void
  aoConfirmarCancelamento: () => void
}

export default function CartaoMarcacao({
  marcacao: m,
  nome,
  especialidades,
  alteravel,
  aConfirmar,
  aCancelar,
  aoPedirCancelamento,
  aoDesistir,
  aoConfirmarCancelamento,
}: Props) {
  const estado = ESTADOS[m.estado]

  return (
    <li
      className={`flex flex-col gap-4 rounded-2xl border border-l-4 border-linha bg-white p-5 shadow-suave transition hover:shadow-media sm:flex-row sm:items-center ${estado.barra}`}
    >
      <div
        aria-hidden="true"
        className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-menta text-center leading-tight text-primaria-escura"
      >
        <span>
          <span className="block text-xl font-bold">{diaDoMes(m.inicio)}</span>
          <span className="block text-xs font-bold uppercase">{mesAbreviado(m.inicio)}</span>
        </span>
      </div>

      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-bold text-tinta">{nome}</h3>
          <span className={`rounded-full px-3 py-0.5 text-xs font-bold ${estado.chip}`}>
            {estado.texto}
          </span>
          {alteravel && (
            <span className="text-xs font-bold text-primaria">{textoRelativo(m.inicio)}</span>
          )}
        </div>
        {especialidades && <p className="text-sm text-tinta-suave">{especialidades}</p>}
        <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-bold text-tinta">
          <span>{dataLonga(m.inicio)}</span>
          <span className="inline-flex items-center gap-1 text-tinta-suave">
            <Clock size={14} aria-hidden="true" /> {hora(m.inicio)} – {hora(m.fim)}
          </span>
        </p>
      </div>

      {alteravel && (
        <div className="flex flex-wrap items-center gap-2">
          {aConfirmar ? (
            <>
              <span className="text-sm font-bold text-tinta">Cancelar esta consulta?</span>
              <button
                type="button"
                onClick={aoConfirmarCancelamento}
                disabled={aCancelar}
                className="rounded-xl bg-erro px-4 py-2 text-sm font-bold text-white disabled:opacity-60"
              >
                {aCancelar ? 'A cancelar…' : 'Sim, cancelar'}
              </button>
              <button
                type="button"
                onClick={aoDesistir}
                className="rounded-xl border border-borda px-4 py-2 text-sm font-bold text-tinta"
              >
                Voltar
              </button>
            </>
          ) : (
            <>
              <Link
                to={`/utente/marcacoes/${m.id}/reagendar`}
                className="rounded-xl border border-primaria px-4 py-2 text-sm font-bold text-primaria hover:bg-menta"
              >
                Reagendar
              </Link>
              <button
                type="button"
                onClick={aoPedirCancelamento}
                className="rounded-xl border border-borda px-4 py-2 text-sm font-bold text-tinta hover:border-erro hover:text-erro"
              >
                Cancelar
              </button>
            </>
          )}
        </div>
      )}
    </li>
  )
}