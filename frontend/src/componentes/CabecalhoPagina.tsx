interface Props {
  sobretitulo?: string
  titulo: string
  descricao?: string
}

export default function CabecalhoPagina({ sobretitulo, titulo, descricao }: Props) {
  return (
    <section className="mx-3 mt-4">
      <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-3xl border border-linha bg-linear-to-br from-menta to-white px-6 py-12 md:px-12 md:py-16">
        <div
          className="pointer-events-none absolute -right-16 -top-16 -z-10 h-72 w-72 rounded-full bg-primaria-viva/15 blur-2xl"
          aria-hidden="true"
        />
        {sobretitulo && (
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primaria">{sobretitulo}</p>
        )}
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-tinta md:text-5xl">{titulo}</h1>
        {descricao && <p className="mt-3 max-w-2xl text-tinta-suave md:text-lg">{descricao}</p>}
      </div>
    </section>
  )
}