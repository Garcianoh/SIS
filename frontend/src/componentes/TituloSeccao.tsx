interface Props {
  sobretitulo: string
  titulo: string
  descricao?: string
  centrado?: boolean
}

export default function TituloSeccao({ sobretitulo, titulo, descricao, centrado = false }: Props) {
  return (
    <div className={centrado ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-primaria">{sobretitulo}</p>
      <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-tinta md:text-4xl">
        {titulo}
      </h2>
      {descricao && <p className="mt-3 text-tinta-suave">{descricao}</p>}
    </div>
  )
}