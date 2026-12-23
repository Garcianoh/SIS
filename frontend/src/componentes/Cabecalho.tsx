import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { Menu, X } from 'lucide-react'
import { useAuth } from '../auth/AuthContext'
import { rotaInicial } from '../auth/rotas'

const ligacoes = [
  { para: '/', texto: 'Início', fim: true },
  { para: '/especialidades', texto: 'Especialidades' },
  { para: '/medicos', texto: 'Médicos' },
  { para: '/exames', texto: 'Exames' },
  { para: '/como-funciona', texto: 'Como funciona' },
  { para: '/contactos', texto: 'Contactos' },
]

function Logotipo() {
  return (
    <Link to="/" className="flex items-center gap-3 text-white" aria-label="SIS, página inicial">
      <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
        <rect width="36" height="36" rx="6" fill="#C49A62" />
        <path d="M15 8h6v7h7v6h-7v7h-6v-7H8v-6h7z" fill="#702C3B" />
      </svg>
      <span className="leading-tight">
        <span className="block text-lg font-bold">SIS</span>
        <span className="block text-xs text-white/80">Sistema de Informação de Saúde</span>
      </span>
    </Link>
  )
}

const classeLigacao = ({ isActive }: { isActive: boolean }) =>
  `border-b-2 py-2 text-sm font-bold ${
    isActive
      ? 'border-dourado text-white'
      : 'border-transparent text-white/85 hover:text-white'
  }`

function AcoesConta({ aoNavegar, className }: { aoNavegar?: () => void; className: string }) {
  const { utilizador, sair } = useAuth()

  if (utilizador) {
    return (
      <div className={className}>
        <Link
          to={rotaInicial(utilizador.perfil)}
          onClick={aoNavegar}
          className="rounded border border-dourado px-4 py-2 text-center text-sm font-bold hover:bg-bordo-escuro"
        >
          Área reservada
        </Link>
        <button
          type="button"
          onClick={() => {
            aoNavegar?.()
            void sair()
          }}
          className="rounded bg-dourado px-4 py-2 text-sm font-bold text-grafite hover:brightness-110"
        >
          Sair
        </button>
      </div>
    )
  }

  return (
    <div className={className}>
      <Link
        to="/entrar"
        onClick={aoNavegar}
        className="rounded border border-dourado px-4 py-2 text-center text-sm font-bold hover:bg-bordo-escuro"
      >
        Entrar
      </Link>
      <Link
        to="/registar"
        onClick={aoNavegar}
        className="rounded bg-dourado px-4 py-2 text-center text-sm font-bold text-grafite hover:brightness-110"
      >
        Criar conta
      </Link>
    </div>
  )
}

export default function Cabecalho() {
  const [aberto, setAberto] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-bordo text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-3">
        <Logotipo />

        <nav aria-label="Navegação principal" className="hidden items-center gap-6 lg:flex">
          {ligacoes.map((l) => (
            <NavLink key={l.para} to={l.para} end={l.fim} className={classeLigacao}>
              {l.texto}
            </NavLink>
          ))}
        </nav>

        <AcoesConta className="hidden items-center gap-3 lg:flex" />

        <button
          type="button"
          className="rounded p-2 hover:bg-bordo-escuro lg:hidden"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={aberto}
          aria-controls="menu-movel"
          onClick={() => setAberto((v) => !v)}
        >
          {aberto ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {aberto && (
        <div id="menu-movel" className="border-t border-white/15 bg-bordo lg:hidden">
          <nav aria-label="Navegação principal" className="mx-auto flex max-w-6xl flex-col px-4 py-2">
            {ligacoes.map((l) => (
              <NavLink
                key={l.para}
                to={l.para}
                end={l.fim}
                onClick={() => setAberto(false)}
                className="border-b border-white/10 py-3 font-bold"
              >
                {l.texto}
              </NavLink>
            ))}
            <AcoesConta aoNavegar={() => setAberto(false)} className="flex gap-3 py-4 [&>*]:flex-1" />
          </nav>
        </div>
      )}
    </header>
  )
}