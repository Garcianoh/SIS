import { useId, type ComponentProps } from 'react'

interface SelecaoProps extends ComponentProps<'select'> {
  rotulo: string
  erro?: string
  ajuda?: string
  obrigatorio?: boolean
}

export default function Selecao({
  rotulo,
  erro,
  ajuda,
  obrigatorio,
  className = '',
  children,
  ...resto
}: SelecaoProps) {
  const id = useId()
  const idErro = `${id}-erro`
  const idAjuda = `${id}-ajuda`

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-bold text-tinta">
        {rotulo}
        {obrigatorio && (
          <span aria-hidden="true" className="ml-0.5 text-erro">
            *
          </span>
        )}
      </label>
      <select
        id={id}
        aria-required={obrigatorio || undefined}
        aria-invalid={erro ? true : undefined}
        aria-describedby={erro ? idErro : ajuda ? idAjuda : undefined}
        className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-tinta transition focus:border-primaria focus:outline-none focus:ring-4 focus:ring-primaria/15 disabled:opacity-60 ${
          erro ? 'border-erro' : 'border-borda'
        } ${className}`}
        {...resto}
      >
        {children}
      </select>
      {ajuda && !erro && (
        <p id={idAjuda} className="mt-1 text-sm text-tinta-fraca">
          {ajuda}
        </p>
      )}
      {erro && (
        <p id={idErro} role="alert" className="mt-1 text-sm text-erro">
          {erro}
        </p>
      )}
    </div>
  )
}