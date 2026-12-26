import { useState } from 'react'
import { CalendarDays, Check, Clock, Mail, Stethoscope, UserRound } from 'lucide-react'
import { useNavigate, useSearchParams } from 'react-router'
import { useMarcar } from '../api/agenda'
import { useEspecialidades, useMedicos } from '../api/catalogo'
import type { HorarioLivre } from '../api/tipos'
import AvatarMedico from '../componentes/AvatarMedico'
import CabecalhoPagina from '../componentes/CabecalhoPagina'
import { ACarregar, ErroAoCarregar, SemResultados } from '../componentes/Estado'
import InfoTile from '../componentes/InfoTile'
import Passo from '../componentes/Passo'
import PainelResumo, { type LinhaResumo } from '../componentes/PainelResumo'
import SeletorHorario from '../componentes/SeletorHorario'
import { dataLonga, hora } from '../utilitarios/datas'
import { abreviaturasDosDias, textoDosDias } from '../utilitarios/dias'
import { mensagemDeErro } from '../utilitarios/erros'

export default function MarcarConsulta() {
  const navegar = useNavigate()
  const [parametros] = useSearchParams()
  const [especialidadeId, setEspecialidadeId] = useState('')
  const [medicoId, setMedicoId] = useState(parametros.get('medico') ?? '')
  const [horario, setHorario] = useState<HorarioLivre | null>(null)
  const [erro, setErro] = useState<string | null>(null)

  const especialidades = useEspecialidades()
  const todos = useMedicos()
  const marcar = useMarcar()

  const lista = (todos.data ?? []).filter(
    (m) => !especialidadeId || m.especialidades.some((e) => e.id === especialidadeId),
  )
  const medico = todos.data?.find((m) => m.id === medicoId)
  const nomesEspecialidades = medico?.especialidades.map((e) => e.nome).join(', ')

  const escolherEspecialidade = (id: string) => {
    setEspecialidadeId(id)
    if (medico && id && !medico.especialidades.some((e) => e.id === id)) {
      setMedicoId('')
      setHorario(null)
    }
  }

  const escolherMedico = (id: string) => {
    setMedicoId(id)
    setHorario(null)
    setErro(null)
  }

  const confirmar = () => {
    if (!medico || !horario) return
    setErro(null)
    marcar.mutate(
      { clinicoId: medico.id, inicio: horario.inicio },
      {
        onSuccess: () =>
          navegar('/utente', {
            replace: true,
            state: { mensagem: 'Consulta marcada. Enviámos a confirmação para o seu e-mail.' },
          }),
        onError: (e) => {
          setErro(mensagemDeErro(e, 'Este horário já não está disponível. Escolha outro.'))
          setHorario(null)
        },
      },
    )
  }

  const minutos = horario
    ? Math.round((new Date(horario.fim).getTime() - new Date(horario.inicio).getTime()) / 60000)
    : 0

  const linhas: LinhaResumo[] = [
    {
      icone: UserRound,
      rotulo: 'Profissional',
      valor: medico?.nome ?? null,
      detalhe: nomesEspecialidades,
    },
    {
      icone: CalendarDays,
      rotulo: 'Data',
      valor: horario ? dataLonga(horario.inicio) : null,
    },
    {
      icone: Clock,
      rotulo: 'Hora',
      valor: horario ? `${hora(horario.inicio)} – ${hora(horario.fim)}` : null,
      detalhe: horario ? `Duração: ${minutos} min` : undefined,
    },
  ]

  return (
    <>
      <CabecalhoPagina
        sobretitulo="Área do utente"
        titulo="Marcar consulta"
        descricao="Escolha o profissional, o dia e o horário que lhe convém."
      />

      <div className="mx-3 py-10">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
          <div className="space-y-6">
            <Passo numero={1} titulo="Especialidade (opcional)">
              <div
                role="group"
                aria-label="Filtrar por especialidade"
                className="flex flex-wrap gap-2"
              >
                {[{ id: '', nome: 'Todas' }, ...(especialidades.data ?? [])].map((e) => (
                  <button
                    key={e.id || 'todas'}
                    type="button"
                    aria-pressed={especialidadeId === e.id}
                    onClick={() => escolherEspecialidade(e.id)}
                    className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
                      especialidadeId === e.id
                        ? 'border-primaria bg-primaria text-white shadow-botao'
                        : 'border-linha bg-white text-tinta-suave hover:border-primaria-viva hover:text-primaria'
                    }`}
                  >
                    {e.nome}
                  </button>
                ))}
              </div>
            </Passo>

            <Passo numero={2} titulo="Profissional">
              {todos.isLoading && <ACarregar />}
              {todos.isError && <ErroAoCarregar aoTentarDeNovo={() => void todos.refetch()} />}
              {todos.data && lista.length === 0 && (
                <SemResultados texto="Não há profissionais para esta especialidade." />
              )}

              {lista.length > 0 && (
                <ul className="grid gap-3 sm:grid-cols-2">
                  {lista.map((m) => {
                    const ativo = m.id === medicoId
                    return (
                      <li key={m.id}>
                        <button
                          type="button"
                          aria-pressed={ativo}
                          onClick={() => escolherMedico(m.id)}
                          className={`relative flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition ${
                            ativo
                              ? 'border-primaria bg-menta-suave ring-2 ring-primaria/30'
                              : 'border-linha bg-white hover:-translate-y-0.5 hover:border-primaria-viva hover:shadow-suave'
                          }`}
                        >
                          <AvatarMedico medico={m} />
                          <span className="min-w-0">
                            <span className="block font-bold text-tinta">{m.nome}</span>
                            <span className="block text-sm text-tinta-suave">
                              {m.especialidades.map((e) => e.nome).join(', ')}
                            </span>
                            <span className="mt-1 block text-xs font-bold text-tinta-fraca">
                              {abreviaturasDosDias(m.diasAtendimento).join(' · ')}
                            </span>
                          </span>
                          {ativo && (
                            <span className="absolute right-3 top-3 grid h-6 w-6 place-items-center rounded-full bg-primaria text-white">
                              <Check size={14} aria-hidden="true" />
                            </span>
                          )}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              )}

              {medico && (
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <InfoTile
                    icone={Stethoscope}
                    rotulo="Especialidade"
                    valor={nomesEspecialidades ?? ''}
                  />
                  <InfoTile
                    icone={CalendarDays}
                    rotulo="Atendimento"
                    valor={textoDosDias(medico.diasAtendimento)}
                  />
                </div>
              )}
            </Passo>

            <Passo numero={3} titulo="Dia e horário">
              {medico ? (
                <SeletorHorario
                  key={medico.id}
                  clinicoId={medico.id}
                  diasAtendimento={medico.diasAtendimento}
                  escolhido={horario?.inicio ?? null}
                  aoEscolher={setHorario}
                />
              ) : (
                <p className="text-sm text-tinta-suave">Escolha primeiro um profissional.</p>
              )}
            </Passo>
          </div>

          <div className="lg:sticky lg:top-24">
            <PainelResumo titulo="Resumo da marcação" linhas={linhas}>
              {erro && (
                <p
                  role="alert"
                  className="mb-4 rounded-xl border border-erro/30 bg-erro-fundo px-4 py-3 text-sm text-erro"
                >
                  {erro}
                </p>
              )}
              <button
                type="button"
                onClick={confirmar}
                disabled={!medico || !horario || marcar.isPending}
                className="botao-primario w-full rounded-xl px-6 py-3 font-bold disabled:opacity-60"
              >
                {marcar.isPending ? 'A marcar…' : 'Confirmar marcação'}
              </button>
              <p className="mt-4 flex items-start gap-2 text-sm text-tinta-suave">
                <Mail size={16} className="mt-0.5 shrink-0 text-primaria" aria-hidden="true" />
                Receberá a confirmação por e-mail. Pode reagendar ou cancelar quando quiser.
              </p>
            </PainelResumo>
          </div>
        </div>
      </div>
    </>
  )
}