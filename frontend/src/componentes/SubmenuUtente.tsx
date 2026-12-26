import { NavLink } from 'react-router'

const itens = [
  { para: '/utente', texto: 'As minhas marcações', fim: true },
  { para: '/utente/rcu', texto: 'O meu registo clínico', fim: false },
]

export default function SubmenuUtente() {
  return (
    <div className="mx-3 pt-6">
      <nav aria-label="Área do utente" className="mx-auto flex max-w-6xl flex-wrap gap-2">
        {itens.map((i) => (
          <NavLink
            key={i.para}
            to={i.para}
            end={i.fim}
            className={({ isActive }) =>
              `rounded-full border px-5 py-2 text-sm font-bold transition ${
                isActive
                  ? 'border-primaria bg-primaria text-white shadow-botao'
                  : 'border-linha bg-white text-tinta-suave hover:border-primaria-viva hover:text-primaria'
              }`
            }
          >
            {i.texto}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}