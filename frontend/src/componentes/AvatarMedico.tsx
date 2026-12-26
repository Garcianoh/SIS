import type { Medico } from '../api/tipos'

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

export default function AvatarMedico({ medico }: { medico: Medico }) {
  if (medico.fotoUrl) {
    return (
      <img
        src={medico.fotoUrl}
        alt=""
        loading="lazy"
        className="h-14 w-14 shrink-0 rounded-full object-cover"
      />
    )
  }
  return (
    <span
      aria-hidden="true"
      className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-menta font-bold text-primaria-escura"
    >
      {iniciais(medico.nome)}
    </span>
  )
}