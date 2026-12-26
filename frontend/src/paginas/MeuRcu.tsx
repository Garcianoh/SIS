import { useState } from 'react'
import {
  Building2,
  CalendarDays,
  Droplets,
  Hash,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Plus,
  ShieldCheck,
  User,
  UserRound,
} from 'lucide-react'
import { useMedicos } from '../api/catalogo'
import { useGuardarRegistoPessoal, useRcu } from '../api/rcu'
import type { NovoRegistoPessoal, RegistoPessoal } from '../api/tipos'
import CabecalhoPagina from '../componentes/CabecalhoPagina'
import { ACarregar, ErroAoCarregar } from '../componentes/Estado'
import FormularioRegistoPessoal from '../componentes/FormularioRegistoPessoal'
import InfoTile from '../componentes/InfoTile'
import PainelResumo from '../componentes/PainelResumo'
import SubmenuUtente from '../componentes/SubmenuUtente'
import { dataCurta, diaParaTexto } from '../utilitarios/datas'
import { GRUPOS_MEDICOS, ROTULO_PESSOAL, ROTULO_SEXO } from '../utilitarios/rcu'

export default function MeuRcu() {
  const rcu = useRcu()
  const medicos = useMedicos()
  const guardar = useGuardarRegistoPessoal()
  const [formulario, setFormulario] = useState<'novo' | RegistoPessoal | null>(null)
  const [aviso, setAviso] = useState<string | null>(null)

  const nomeDe = (id: string) => medicos.data?.find((m) => m.id === id)?.nome ?? 'Profissional'

  const guardarRegisto = async (dados: NovoRegistoPessoal) => {
    const id = formulario && formulario !== 'novo' ? formulario.id : undefined
    await guardar.mutateAsync({ id, dados })
    setFormulario(null)
    setAviso('Registo guardado.')
  }

  const dados = rcu.data
  const a = dados?.administrativo

  return (
    <>
      <CabecalhoPagina
        sobretitulo="Área do utente"
        titulo="O meu registo clínico"
        descricao="Os seus dados de saúde reunidos num só lugar."
      />
      <SubmenuUtente />

      <div className="mx-3 py-8">
        <div className="mx-auto max-w-6xl">
          {rcu.isLoading && <ACarregar />}
          {rcu.isError && <ErroAoCarregar aoTentarDeNovo={() => void rcu.refetch()} />}
        </div>

        {dados && a && (
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
            <div className="space-y-10">
              <p className="flex items-start gap-3 rounded-xl border border-linha bg-white px-4 py-3 text-sm text-tinta-suave">
                <ShieldCheck size={18} className="mt-0.5 shrink-0 text-primaria" aria-hidden="true" />
                O conteúdo clínico é guardado cifrado e cada acesso ao seu registo fica registado.
              </p>

              {aviso && (
                <p
                  role="status"
                  className="rounded-xl border border-sucesso/30 bg-sucesso-fundo px-4 py-3 text-sm text-sucesso"
                >
                  {aviso}
                </p>
              )}

              <section aria-labelledby="titulo-pessoal">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 id="titulo-pessoal" className="text-xl font-bold text-tinta">
                    Informação pessoal de saúde
                  </h2>
                  {formulario === null && (
                    <button
                      type="button"
                      onClick={() => {
                        setAviso(null)
                        setFormulario('novo')
                      }}
                      className="botao-primario inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
                    >
                      <Plus size={18} aria-hidden="true" /> Adicionar registo
                    </button>
                  )}
                </div>
                <p className="mt-1 text-sm text-tinta-suave">
                  História familiar, vacinas e atividades. Só você pode acrescentar e alterar esta
                  informação.
                </p>

                {formulario !== null && (
                  <div className="mt-5">
                    <FormularioRegistoPessoal
                      key={formulario === 'novo' ? 'novo' : formulario.id}
                      inicial={formulario === 'novo' ? undefined : formulario}
                      aoGuardar={guardarRegisto}
                      aoCancelar={() => setFormulario(null)}
                    />
                  </div>
                )}

                {dados.pessoais.length === 0 && formulario === null && (
                  <div className="mt-5 rounded-2xl border border-dashed border-borda bg-white px-6 py-8 text-center">
                    <p className="font-bold text-tinta">Ainda não tem registos pessoais.</p>
                    <p className="mt-1 text-sm text-tinta-suave">
                      Acrescente as suas vacinas ou a história de saúde da sua família.
                    </p>
                  </div>
                )}

                {dados.pessoais.length > 0 && (
                  <ul className="mt-5 space-y-3">
                    {dados.pessoais.map((r) => (
                      <li
                        key={r.id}
                        className="rounded-2xl border border-linha bg-white p-5 shadow-suave"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <span className="rounded-full bg-menta px-3 py-0.5 text-xs font-bold text-primaria-escura">
                              {ROTULO_PESSOAL[r.tipo]}
                            </span>
                            <span className="text-sm text-tinta-fraca">{diaParaTexto(r.data)}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setAviso(null)
                              setFormulario(r)
                            }}
                            className="inline-flex items-center gap-1 text-sm font-bold text-primaria hover:underline"
                          >
                            <Pencil size={14} aria-hidden="true" /> Editar
                          </button>
                        </div>
                        <p className="mt-3 whitespace-pre-line text-tinta">{r.descricao}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              <section aria-labelledby="titulo-medico">
                <h2 id="titulo-medico" className="text-xl font-bold text-tinta">
                  Registo médico
                </h2>
                <p className="mt-1 text-sm text-tinta-suave">
                  Informação registada pelos profissionais de saúde e partilhada consigo.
                </p>

                {dados.medicos.length === 0 && (
                  <div className="mt-5 rounded-2xl border border-dashed border-borda bg-white px-6 py-8 text-center">
                    <p className="font-bold text-tinta">Ainda não há registos médicos partilhados.</p>
                    <p className="mt-1 text-sm text-tinta-suave">
                      Diagnósticos, terapêutica e outros registos aparecem aqui quando o profissional
                      os tornar visíveis para si.
                    </p>
                  </div>
                )}

                <div className="mt-5 space-y-6">
                  {GRUPOS_MEDICOS.map((g) => {
                    const itens = dados.medicos.filter((m) => m.tipo === g.tipo)
                    if (itens.length === 0) return null
                    return (
                      <div key={g.tipo}>
                        <h3 className="text-xs font-bold uppercase tracking-wide text-tinta-fraca">
                          {g.titulo}
                        </h3>
                        <ul className="mt-2 space-y-3">
                          {itens.map((m) => (
                            <li
                              key={m.id}
                              className="rounded-2xl border border-linha bg-white p-5 shadow-suave"
                            >
                              <p className="whitespace-pre-line text-tinta">{m.conteudo}</p>
                              <p className="mt-3 text-sm text-tinta-fraca">
                                {nomeDe(m.clinicoId)} · {dataCurta(m.criadoEm)}
                              </p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )
                  })}
                </div>
              </section>
            </div>

            <div className="space-y-4 lg:sticky lg:top-24">
              <PainelResumo
                titulo="Dados administrativos"
                vazio="Não indicado"
                linhas={[
                  { icone: UserRound, rotulo: 'Nome', valor: a.nome },
                  { icone: Mail, rotulo: 'E-mail', valor: a.email },
                  {
                    icone: CalendarDays,
                    rotulo: 'Data de nascimento',
                    valor: diaParaTexto(a.dataNascimento),
                  },
                  { icone: Phone, rotulo: 'Telefone', valor: a.telefone },
                  {
                    icone: MapPin,
                    rotulo: 'Morada',
                    valor: a.morada,
                    detalhe: `${a.codigoPostal} ${a.localidade}`,
                  },
                  { icone: Building2, rotulo: 'Entidade financeira', valor: a.entidadeFinanceira },
                  { icone: Hash, rotulo: 'N.º de utente', valor: a.numeroUtenteEntidade },
                ]}
              />

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <InfoTile
                  icone={User}
                  rotulo="Sexo"
                  valor={dados.dadosFixos.sexo ? ROTULO_SEXO[dados.dadosFixos.sexo] : 'Não registado'}
                />
                <InfoTile
                  icone={Droplets}
                  rotulo="Grupo sanguíneo"
                  valor={dados.dadosFixos.grupoSanguineo ?? 'Não registado'}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}