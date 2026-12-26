import { useState } from 'react'
import { CalendarDays, CalendarClock, Clock, UserRound } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router'
import { useMinhasMarcacoes, useReagendar } from '../api/agenda'
import { useMedicos } from '../api/catalogo'
import type { HorarioLivre } from '../api/tipos'
import CabecalhoPagina from '../componentes/CabecalhoPagina'
import { ACarregar, SemResultados } from '../componentes/Estado'
import Passo from '../componentes/Passo'
import PainelResumo, { type LinhaResumo } from '../componentes/PainelResumo'
import SeletorHorario from '../componentes/SeletorHorario'
import { dataLonga, hora } from '../utilitarios/datas'
import { mensagemDeErro } from '../utilitarios/erros'

export default function ReagendarMarcacao() {
  const { id } = useParams()
  const navegar = useNavigate()
  const [horario, setHorario] = useState<HorarioLivre | null>(null)
  const [erro, setErro] = useState<string | null>(null)

  const marcacoes = useMinhasMarcacoes()
  const medicos = useMedicos()
  const reagendar = useReagendar()

  const marcacao = marcacoes.data?.find((m) => m.id === id)
  const medico = medicos.data?.find((m) => m.id === marcacao?.clinicoId)

  if (marcacoes.isLoading || medicos.isLoading) {
    return (
      <div className="mx-3 py-16">
        <ACarregar />
      </div>
    )
  }

  if (!marcacao || marcacao.estado !== 'MARCADA' || !medico) {
    return (
      <div className="mx-3 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <SemResultados texto="Esta marcação não pode ser reagendada." />
          <Link to="/utente" className="mt-4 inline-block font-bold text-primaria underline">
            Voltar às minhas marcações
          </Link>
        </div>
      </div>
    )
  }

  const confirmar = () => {
    if (!horario) return
    setErro(null)
    reagendar.mutate(
      { id: marcacao.id, inicio: horario.inicio, versao: marcacao.versao },
      {
        onSuccess: () =>
          navegar('/utente', {
            replace: true,
            state: { mensagem: 'Consulta reagendada. Enviámos a confirmação para o seu e-mail.' },
          }),
        onError: (e) => {
          setErro(
            mensagemDeErro(
              e,
              'Este horário já não está disponível, ou a marcação foi alterada. Atualize a página e tente novamente.',
            ),
          )
          setHorario(null)
        },
      },
    )
  }

  const linhas: LinhaResumo[] = [
    {
      icone: UserRound,
      rotulo: 'Profissional',
      valor: medico.nome,
      detalhe: medico.especialidades.map((e) => e.nome).join(', '),
    },
    {
      icone: CalendarClock,
      rotulo: 'Horário atual',
      valor: dataLonga(marcacao.inicio),
      detalhe: `${hora(marcacao.inicio)} – ${hora(marcacao.fim)}`,
    },
    {
      icone: CalendarDays,
      rotulo: 'Novo dia',
      valor: horario ? dataLonga(horario.inicio) : null,
    },
    {
      icone: Clock,
      rotulo: 'Nova hora',
      valor: horario ? `${hora(horario.inicio)} – ${hora(horario.fim)}` : null,
    },
  ]

  return (
    <>
      <CabecalhoPagina
        sobretitulo="Área do utente"
        titulo="Reagendar consulta"
        descricao={`Escolha um novo horário com ${medico.nome}.`}
      />

      <div className="mx-3 py-10">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
          <Passo numero={1} titulo="Novo dia e horário">
            <SeletorHorario
              clinicoId={medico.id}
              diasAtendimento={medico.diasAtendimento}
              escolhido={horario?.inicio ?? null}
              aoEscolher={setHorario}
            />
          </Passo>

          <div className="lg:sticky lg:top-24">
            <PainelResumo titulo="Resumo da alteração" linhas={linhas}>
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
                disabled={!horario || reagendar.isPending}
                className="botao-primario w-full rounded-xl px-6 py-3 font-bold disabled:opacity-60"
              >
                {reagendar.isPending ? 'A reagendar…' : 'Confirmar novo horário'}
              </button>
              <Link
                to="/utente"
                className="mt-4 block text-center text-sm font-bold text-primaria underline"
              >
                Voltar sem alterar
              </Link>
            </PainelResumo>
          </div>
        </div>
      </div>
    </>
  )
}