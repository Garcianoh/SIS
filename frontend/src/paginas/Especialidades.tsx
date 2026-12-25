import { useEspecialidades } from '../api/catalogo'
import CabecalhoPagina from '../componentes/CabecalhoPagina'
import { ACarregar, ErroAoCarregar, SemResultados } from '../componentes/Estado'
import Mosaico from '../componentes/Mosaico'
import { iconeDaEspecialidade } from '../utilitarios/icones'

export default function Especialidades() {
  const { data, isLoading, isError, refetch } = useEspecialidades()

  return (
    <>
      <CabecalhoPagina
        sobretitulo="Cuidados"
        titulo="Especialidades médicas"
        descricao="Conheça as áreas de atendimento e encontre os cuidados de que precisa."
      />

      <section className="mx-3 py-12">
        <div className="mx-auto max-w-6xl">
          {isLoading && <ACarregar />}
          {isError && <ErroAoCarregar aoTentarDeNovo={() => void refetch()} />}
          {data && data.length === 0 && (
            <SemResultados texto="Ainda não há especialidades disponíveis." />
          )}

          {data && data.length > 0 && (
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {data.map((e) => (
                <li key={e.id}>
                  <Mosaico
                    para={`/medicos?especialidade=${e.id}`}
                    icone={iconeDaEspecialidade(e.nome)}
                    titulo={e.nome}
                    texto={e.descricao}
                    acao="Ver médicos"
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  )
}