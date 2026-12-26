import type { ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router'
import { useEspecialidades, useMedicos } from '../api/catalogo'
import type { Medico } from '../api/tipos'
import CabecalhoPagina from '../componentes/CabecalhoPagina'
import { ACarregar, ErroAoCarregar, SemResultados } from '../componentes/Estado'
import { abreviaturasDosDias, textoDosDias } from '../utilitarios/dias'

function iniciais(nome: string): string {
  return nome
    .replace(/^(Dra?\.)\s*/i, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()
}

function Retrato({ medico }: { medico: Medico }) {
  if (medico.fotoUrl) {
    return (
      <img
        src={medico.fotoUrl}
        alt={`Retrato de ${medico.nome}`}
        loading="lazy"
        className="aspect-[4/5] w-full object-cover"
      />
    )
  }
  return (
    <div
      aria-hidden="true"
      className="flex aspect-[4/5] w-full items-center justify-center bg-menta text-5xl font-bold text-primaria-escura"
    >
      {iniciais(medico.nome)}
    </div>
  )
}

function Filtro({
  ativo,
  aoClicar,
  children,
}: {
  ativo: boolean
  aoClicar: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={ativo}
      onClick={aoClicar}
      className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
        ativo
          ? 'border-primaria bg-primaria text-white shadow-botao'
          : 'border-linha bg-white text-tinta-suave hover:border-primaria-viva hover:text-primaria'
      }`}
    >
      {children}
    </button>
  )
}

export default function Medicos() {
  const [parametros, setParametros] = useSearchParams()
  const especialidadeId = parametros.get('especialidade') ?? ''

  const especialidades = useEspecialidades()
  const medicos = useMedicos(especialidadeId || undefined)

  const escolher = (id: string) => setParametros(id ? { especialidade: id } : {})

  return (
    <>
      <CabecalhoPagina
        sobretitulo="Equipa clínica"
        titulo="Profissionais de saúde"
        descricao="Conheça os profissionais por especialidade e consulte os dias de atendimento."
      />

      <section className="mx-3 py-12">
        <div className="mx-auto max-w-6xl">
          <div role="group" aria-label="Filtrar por especialidade" className="flex flex-wrap gap-2">
            <Filtro ativo={!especialidadeId} aoClicar={() => escolher('')}>
              Todas
            </Filtro>
            {especialidades.data?.map((e) => (
              <Filtro key={e.id} ativo={especialidadeId === e.id} aoClicar={() => escolher(e.id)}>
                {e.nome}
              </Filtro>
            ))}
          </div>

          <div className="mt-8">
            {medicos.isLoading && <ACarregar />}
            {medicos.isError && <ErroAoCarregar aoTentarDeNovo={() => void medicos.refetch()} />}
            {medicos.data && medicos.data.length === 0 && (
              <SemResultados texto="Não há profissionais para esta especialidade." />
            )}

            {medicos.data && medicos.data.length > 0 && (
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {medicos.data.map((m) => (
                  <li
                    key={m.id}
                    className="overflow-hidden rounded-3xl border border-linha bg-white shadow-suave transition duration-300 hover:-translate-y-1 hover:shadow-media"
                  >
                    <Retrato medico={m} />
                    <div className="p-5">
                      <h2 className="text-lg font-bold text-tinta">{m.nome}</h2>

                      <ul aria-label="Especialidades" className="mt-2 flex flex-wrap gap-2">
                        {m.especialidades.map((e) => (
                          <li
                            key={e.id}
                            className="rounded-full bg-menta px-3 py-1 text-xs font-bold text-primaria-escura"
                          >
                            {e.nome}
                          </li>
                        ))}
                      </ul>

                      <p className="mt-4 text-xs font-bold uppercase tracking-wide text-tinta-fraca">
                        Dias de atendimento
                      </p>
                      <p className="sr-only">{textoDosDias(m.diasAtendimento)}</p>
                                            <ul aria-hidden="true" className="mt-2 flex flex-wrap gap-1.5">
                        {abreviaturasDosDias(m.diasAtendimento).map((d) => (
                          <li
                            key={d}
                            className="rounded-lg border border-linha px-2.5 py-1 text-xs font-bold text-tinta-suave"
                          >
                            {d}
                          </li>
                        ))}
                      </ul>

                      <Link
                        to={`/utente/marcar?medico=${m.id}`}
                        className="botao-primario mt-5 inline-flex rounded-xl px-5 py-2.5 text-sm font-bold"
                      >
                        Marcar consulta
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <p className="mt-10 text-sm text-tinta-fraca">
            Perfis e horários ilustrativos. Confirme a disponibilidade no SIS antes de marcar.
          </p>
        </div>
      </section>
    </>
  )
}