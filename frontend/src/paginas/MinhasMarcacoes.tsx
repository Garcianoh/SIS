import { useState } from 'react'
import {
  CalendarCheck,
  CalendarClock,
  CalendarDays,
  CalendarPlus,
  CalendarX,
  CircleCheck,
  Clock,
  UserRound,
} from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { useCancelar, useMinhasMarcacoes } from '../api/agenda'
import { useMedicos } from '../api/catalogo'
import CabecalhoPagina from '../componentes/CabecalhoPagina'
import CartaoMarcacao from '../componentes/CartaoMarcacao'
import { ACarregar, ErroAoCarregar } from '../componentes/Estado'
import InfoTile from '../componentes/InfoTile'
import PainelResumo from '../componentes/PainelResumo'
import { dataLonga, hora, textoRelativo } from '../utilitarios/datas'
import { mensagemDeErro } from '../utilitarios/erros'
import SubmenuUtente from '../componentes/SubmenuUtente'

export default function MinhasMarcacoes() {
  const localizacao = useLocation()
  const estadoNavegacao = localizacao.state as { mensagem?: string } | null
  const [aviso, setAviso] = useState<string | null>(estadoNavegacao?.mensagem ?? null)
  const [erro, setErro] = useState<string | null>(null)
  const [aConfirmar, setAConfirmar] = useState<string | null>(null)
  const [agora] = useState(() => Date.now())

  const marcacoes = useMinhasMarcacoes()
  const medicos = useMedicos()
  const cancelar = useCancelar()

  const medicoDe = (id: string) => medicos.data?.find((m) => m.id === id)
  const todas = marcacoes.data ?? []
  const proximas = todas
    .filter((m) => m.estado === 'MARCADA' && new Date(m.inicio).getTime() > agora)
    .sort((a, b) => a.inicio.localeCompare(b.inicio))
  const historico = todas.filter((m) => !proximas.includes(m))
  const proxima = proximas[0]
  const proximoMedico = proxima ? medicoDe(proxima.clinicoId) : undefined

  const confirmarCancelamento = (id: string) => {
    setErro(null)
    setAviso(null)
    cancelar.mutate(id, {
      onSuccess: () => {
        setAConfirmar(null)
        setAviso('Marcação cancelada. Enviámos a confirmação para o seu e-mail.')
      },
      onError: (e) => {
        setAConfirmar(null)
        setErro(mensagemDeErro(e))
      },
    })
  }

  const cartao = (m: (typeof todas)[number], alteravel: boolean) => {
    const medico = medicoDe(m.clinicoId)
    return (
      <CartaoMarcacao
        key={m.id}
        marcacao={m}
        nome={medico?.nome ?? 'Profissional'}
        especialidades={medico?.especialidades.map((e) => e.nome).join(', ')}
        alteravel={alteravel}
        aConfirmar={aConfirmar === m.id}
        aCancelar={cancelar.isPending}
        aoPedirCancelamento={() => setAConfirmar(m.id)}
        aoDesistir={() => setAConfirmar(null)}
        aoConfirmarCancelamento={() => confirmarCancelamento(m.id)}
      />
    )
  }

  return (
    <>
      <CabecalhoPagina
        sobretitulo="Área do utente"
        titulo="As minhas marcações"
        descricao="Consulte, reagende ou cancele as suas consultas."
      />
      <SubmenuUtente />

      <div className="mx-3 py-10">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
          <div>
            {aviso && (
              <p
                role="status"
                className="mb-6 rounded-xl border border-sucesso/30 bg-sucesso-fundo px-4 py-3 text-sm text-sucesso"
              >
                {aviso}
              </p>
            )}
            {erro && (
              <p
                role="alert"
                className="mb-6 rounded-xl border border-erro/30 bg-erro-fundo px-4 py-3 text-sm text-erro"
              >
                {erro}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-tinta">Próximas consultas</h2>
              <Link
                to="/utente/marcar"
                className="botao-primario inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
              >
                <CalendarPlus size={18} aria-hidden="true" /> Marcar consulta
              </Link>
            </div>

            <div className="mt-5">
              {marcacoes.isLoading && <ACarregar />}
              {marcacoes.isError && (
                <ErroAoCarregar aoTentarDeNovo={() => void marcacoes.refetch()} />
              )}

              {marcacoes.data && proximas.length === 0 && (
                <div className="rounded-2xl border border-dashed border-borda bg-white px-6 py-10 text-center">
                  <p className="font-bold text-tinta">Não tem consultas marcadas.</p>
                  <p className="mt-1 text-sm text-tinta-suave">
                    Marque a sua próxima consulta em poucos passos.
                  </p>
                </div>
              )}
              {proximas.length > 0 && (
                <ul className="space-y-4">{proximas.map((m) => cartao(m, true))}</ul>
              )}
            </div>

            {historico.length > 0 && (
              <>
                <h2 className="mt-12 text-xl font-bold text-tinta">Histórico</h2>
                <ul className="mt-5 space-y-4">{historico.map((m) => cartao(m, false))}</ul>
              </>
            )}
          </div>

          <div className="space-y-4 lg:sticky lg:top-24">
            {proxima ? (
              <PainelResumo
                titulo="Próxima consulta"
                linhas={[
                  {
                    icone: UserRound,
                    rotulo: 'Profissional',
                    valor: proximoMedico?.nome ?? 'Profissional',
                    detalhe: proximoMedico?.especialidades.map((e) => e.nome).join(', '),
                  },
                  { icone: CalendarDays, rotulo: 'Data', valor: dataLonga(proxima.inicio) },
                  {
                    icone: Clock,
                    rotulo: 'Hora',
                    valor: `${hora(proxima.inicio)} – ${hora(proxima.fim)}`,
                  },
                ]}
              >
                <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-menta px-3 py-1 text-sm font-bold text-primaria-escura">
                  <CalendarClock size={16} aria-hidden="true" /> {textoRelativo(proxima.inicio)}
                </p>
                <Link
                  to={`/utente/marcacoes/${proxima.id}/reagendar`}
                  className="block rounded-xl border border-primaria px-4 py-2.5 text-center text-sm font-bold text-primaria hover:bg-menta"
                >
                  Reagendar
                </Link>
              </PainelResumo>
            ) : (
              <aside className="rounded-2xl border border-t-4 border-linha border-t-primaria bg-white p-6 shadow-media">
                <h2 className="text-lg font-bold text-tinta">Próxima consulta</h2>
                <p className="mt-3 text-sm text-tinta-suave">
                  Ainda não tem nenhuma consulta agendada. Escolha um profissional e um horário
                  livre em poucos passos.
                </p>
                <Link
                  to="/utente/marcar"
                  className="botao-primario mt-5 block rounded-xl px-5 py-2.5 text-center text-sm font-bold"
                >
                  Marcar consulta
                </Link>
              </aside>
            )}

            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <InfoTile icone={CalendarCheck} rotulo="Próximas" valor={String(proximas.length)} />
              <InfoTile
                icone={CalendarX}
                rotulo="Canceladas"
                valor={String(todas.filter((m) => m.estado === 'CANCELADA').length)}
              />
              <InfoTile
                icone={CircleCheck}
                rotulo="Realizadas"
                valor={String(todas.filter((m) => m.estado === 'REALIZADA').length)}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}