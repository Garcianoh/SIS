import { useId, type ComponentProps } from 'react'

interface SelecaoProps extends ComponentProps<'select'> {
  rotulo: string
  erro?: string
}

export default function Selecao({ rotulo, erro, className = '', children, ...resto }: SelecaoProps) {
  const id = useId()
  const idErro = `${id}-erro`

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-bold">
        {rotulo}
      </label>
      <select
        id={id}
        aria-invalid={erro ? true : undefined}
        aria-describedby={erro ? idErro : undefined}
        className={`mt-1 w-full rounded border bg-white px-3 py-2 ${
          erro ? 'border-erro' : 'border-borda'
        } ${className}`}
        {...resto}
      >
        {children}
      </select>
      {erro && (
        <p id={idErro} role="alert" className="mt-1 text-sm text-erro">
          {erro}
        </p>
      )}
    </div>
  )
}