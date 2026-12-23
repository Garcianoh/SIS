import { useId, type ComponentProps } from 'react'

interface CampoProps extends ComponentProps<'input'> {
  rotulo: string
  erro?: string
  ajuda?: string
}

export default function Campo({ rotulo, erro, ajuda, className = '', ...resto }: CampoProps) {
  const id = useId()
  const idErro = `${id}-erro`
  const idAjuda = `${id}-ajuda`

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-bold">
        {rotulo}
      </label>
      <input
        id={id}
        aria-invalid={erro ? true : undefined}
        aria-describedby={erro ? idErro : ajuda ? idAjuda : undefined}
        className={`mt-1 w-full rounded border bg-white px-3 py-2 ${
          erro ? 'border-erro' : 'border-borda'
        } ${className}`}
        {...resto}
      />
      {ajuda && !erro && (
        <p id={idAjuda} className="mt-1 text-sm text-grafite-suave">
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