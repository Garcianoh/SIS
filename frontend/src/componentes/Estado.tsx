export function ACarregar() {
  return (
    <p role="status" className="py-10 text-tinta-suave">
      A carregar…
    </p>
  )
}

export function ErroAoCarregar({ aoTentarDeNovo }: { aoTentarDeNovo: () => void }) {
  return (
    <p role="alert" className="border-l-4 border-erro bg-erro-fundo px-3 py-3 text-sm text-erro">
      Não foi possível carregar a informação.
      <button type="button" onClick={aoTentarDeNovo} className="ml-2 font-bold underline">
        Tentar de novo
      </button>
    </p>
  )
}

export function SemResultados({ texto }: { texto: string }) {
  return <p className="py-10 text-tinta-suave">{texto}</p>
}