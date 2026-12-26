import { useState } from 'react'
import { useHorariosLivres } from '../api/agenda'
import type { HorarioLivre } from '../api/tipos'
import {
  hojeIso,
  hora,
  horaDoDia,
  JANELA_DIAS,
  partesDoDia,
  proximosDiasDeAtendimento,
  rotuloDoDia,
  somarDias,
} from '../utilitarios/datas'
import { textoDosDias } from '../utilitarios/dias'
import Campo from './Campo'
import { ACarregar } from './Estado'

const PERIODOS = [
  { nome: 'Manhã', contem: (h: number) => h < 12 },
  { nome: 'Tarde', contem: (h: number) => h >= 12 && h < 18 },
  { nome: 'Noite', contem: (h: number) => h >= 18 },
]

interface Props {
  clinicoId: string
  diasAtendimento: number[]
  escolhido: string | null
  aoEscolher: (horario: HorarioLivre | null) => void
}

export default function SeletorHorario({
  clinicoId,
  diasAtendimento,
  escolhido,
  aoEscolher,
}: Props) {
  const hoje = hojeIso()
  const sugestoes = proximosDiasDeAtendimento(diasAtendimento, 6, hoje)
  const [dia, setDia] = useState(sugestoes[0] ?? hoje)
  const horarios = useHorariosLivres(clinicoId, dia)
  const livres = horarios.data ?? []

  const mudarDia = (novo: string) => {
    setDia(novo)
    aoEscolher(null)
  }

  return (
    <div>
      {sugestoes.length > 0 && (
        <div>
          <p className="text-sm font-bold text-tinta">Próximos dias de atendimento</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {sugestoes.map((d) => {
              const p = partesDoDia(d)
              const ativo = d === dia
              return (
                <button
                  key={d}
                  type="button"
                  aria-pressed={ativo}
                  aria-label={rotuloDoDia(d)}
                  onClick={() => mudarDia(d)}
                  className={`flex w-16 flex-col items-center rounded-xl border px-2 py-2 transition ${
                    ativo
                      ? 'border-primaria bg-primaria text-white shadow-botao'
                      : 'border-linha bg-white text-tinta hover:-translate-y-0.5 hover:border-primaria-viva hover:shadow-suave'
                  }`}
                >
                  <span className="text-xs font-bold uppercase">{p.semana}</span>
                  <span className="text-xl font-bold leading-tight">{p.dia}</span>
                  <span className="text-xs">{p.mes}</span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      <div className="mt-5 max-w-xs">
        <Campo
          rotulo="Ou escolha outro dia"
          type="date"
          value={dia}
          min={hoje}
          max={somarDias(hoje, JANELA_DIAS)}
          onChange={(e) => {
            if (e.target.value) mudarDia(e.target.value)
          }}
        />
      </div>

      <div className="mt-6" aria-live="polite">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-bold text-tinta">Horários livres</p>
          {livres.length > 0 && (
            <span className="rounded-full bg-menta px-3 py-0.5 text-xs font-bold text-primaria-escura">
              {livres.length} {livres.length === 1 ? 'livre' : 'livres'}
            </span>
          )}
        </div>

        {horarios.isLoading && <ACarregar />}
        {horarios.isError && (
          <p role="alert" className="mt-2 text-sm text-erro">
            Não foi possível obter os horários deste dia. Tente novamente.
          </p>
        )}
        {horarios.data && livres.length === 0 && (
          <p className="mt-2 text-sm text-tinta-suave">
            Sem horários livres neste dia.
            {diasAtendimento.length > 0 &&
              ` Este profissional atende ${textoDosDias(diasAtendimento).toLowerCase()}.`}
          </p>
        )}

        {livres.length > 0 && (
          <div className="mt-3 space-y-5">
            {PERIODOS.map((periodo) => {
              const lista = livres.filter((h) => periodo.contem(horaDoDia(h.inicio)))
              if (lista.length === 0) return null
              return (
                <div key={periodo.nome}>
                  <p className="text-xs font-bold uppercase tracking-wide text-tinta-fraca">
                    {periodo.nome}
                  </p>
                  <ul className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5">
                    {lista.map((h) => {
                      const ativo = h.inicio === escolhido
                      return (
                        <li key={h.inicio}>
                          <button
                            type="button"
                            aria-pressed={ativo}
                            onClick={() => aoEscolher(h)}
                            className={`w-full rounded-xl border px-3 py-2 text-sm font-bold transition ${
                              ativo
                                ? 'border-primaria bg-primaria text-white shadow-botao'
                                : 'border-linha bg-white text-tinta hover:border-primaria-viva hover:text-primaria'
                            }`}
                          >
                            {hora(h.inicio)}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}