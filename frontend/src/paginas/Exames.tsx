import { ClipboardList, Clock } from 'lucide-react'
import { useExames } from '../api/catalogo'
import CabecalhoPagina from '../componentes/CabecalhoPagina'
import { ACarregar, ErroAoCarregar, SemResultados } from '../componentes/Estado'
import { iconeDoExame } from '../utilitarios/icones'

export default function Exames() {
  const { data, isLoading, isError, refetch } = useExames()

  return (
    <>
      <CabecalhoPagina
        sobretitulo="Diagnóstico"
        titulo="Exames disponíveis"
        descricao="Conheça os exames complementares de diagnóstico que pode procurar no SIS."
      />

      <section className="mx-3 py-12">
        <div className="mx-auto max-w-6xl">
          {isLoading && <ACarregar />}
          {isError && <ErroAoCarregar aoTentarDeNovo={() => void refetch()} />}
          {data && data.length === 0 && <SemResultados texto="Ainda não há exames disponíveis." />}

          {data && data.length > 0 && (
            <ul className="grid gap-5 sm:grid-cols-2">
              {data.map((e) => {
                const Icone = iconeDoExame(e.nome)
                return (
                  <li
                    key={e.id}
                    className="flex flex-col rounded-2xl border border-linha bg-white p-6 shadow-suave transition duration-300 hover:-translate-y-1 hover:shadow-media"
                  >
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-menta text-primaria">
                      <Icone size={24} aria-hidden="true" />
                    </span>
                    <h2 className="mt-5 text-lg font-bold text-tinta">{e.nome}</h2>
                    {e.descricao && <p className="mt-1 text-sm text-tinta-suave">{e.descricao}</p>}

                    <ul className="mt-auto flex flex-wrap gap-2 pt-5">
                      <li className="rounded-full bg-menta px-3 py-1 text-xs font-bold text-primaria-escura">
                        {e.especialidade.nome}
                      </li>
                      <li className="inline-flex items-center gap-1 rounded-full bg-fundo-alt px-3 py-1 text-xs font-bold text-tinta-suave">
                        <Clock size={12} aria-hidden="true" /> {e.duracaoMin} min
                      </li>
                      {e.requerPrescricao ? (
                        <li className="inline-flex items-center gap-1 rounded-full bg-ambar-suave px-3 py-1 text-xs font-bold text-ambar-texto">
                          <ClipboardList size={12} aria-hidden="true" /> Requer prescrição
                        </li>
                      ) : (
                        <li className="rounded-full bg-fundo-alt px-3 py-1 text-xs font-bold text-tinta-suave">
                          Sem prescrição
                        </li>
                      )}
                    </ul>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </section>
    </>
  )
}