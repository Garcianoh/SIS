import { useEffect, useState } from 'react'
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
    <Link to="/" className="flex items-center gap-3" aria-label="SIS, página inicial">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-linear-to-br from-primaria-clara to-primaria shadow-botao">
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z" fill="#fff" />
        </svg>
      </span>
      <span className="leading-tight">
        <span className="block text-lg font-bold text-tinta">SIS</span>
        <span className="block text-[0.65rem] font-bold uppercase tracking-widest text-tinta-fraca">
          PDC.AO · Saúde
        </span>
      </span>
    </Link>
  )
}

const classeLigacao = ({ isActive }: { isActive: boolean }) =>
  `px-1 font-bold underline-offset-8 decoration-2 transition-colors hover:text-primaria hover:underline ${
    isActive ? 'text-primaria underline' : 'text-tinta-suave'
  }`

function AcoesConta({ aoNavegar, className }: { aoNavegar?: () => void; className: string }) {
  const { utilizador, sair } = useAuth()

  if (utilizador) {
    return (
      <div className={className}>
        <Link to={rotaInicial(utilizador.perfil)} onClick={aoNavegar} className="botao-contorno">
          Área reservada
        </Link>
        <button
          type="button"
          onClick={() => {
            aoNavegar?.()
            void sair()
          }}
          className="rounded-xl px-4 py-2.5 text-sm font-bold text-tinta-suave hover:bg-menta-suave hover:text-primaria"
        >
          Sair
        </button>
      </div>
    )
  }

  return (
    <div className={className}>
      <Link to="/entrar" onClick={aoNavegar} className="botao-contorno">
        Entrar
      </Link>
      <Link to="/registar" onClick={aoNavegar} className="botao-primario">
        Criar conta
      </Link>
    </div>
  )
}

export default function Cabecalho() {
  const [aberto, setAberto] = useState(false)
  const [rolou, setRolou] = useState(false)

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 8)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  return (
    <header className="sticky top-3 z-50 mx-3 mt-3">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border border-linha bg-white/90 px-4 backdrop-blur-md transition-all duration-200 ${
          rolou ? 'py-2 shadow-media' : 'py-3 shadow-suave'
        }`}
      >
        <Logotipo />

        <nav aria-label="Navegação principal" className="hidden items-center gap-1 lg:flex">
          {ligacoes.map((l) => (
            <NavLink key={l.para} to={l.para} end={l.fim} className={classeLigacao}>
              {l.texto}
            </NavLink>
          ))}
        </nav>

        <AcoesConta className="hidden items-center gap-2 lg:flex" />

        <button
          type="button"
          className="rounded-lg p-2 text-tinta hover:bg-menta-suave lg:hidden"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={aberto}
          aria-controls="menu-movel"
          onClick={() => setAberto((v) => !v)}
        >
          {aberto ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

            {aberto && (
        <div id="menu-movel" className="mx-auto mt-2 flex max-w-6xl justify-end lg:hidden">
          <div className="w-1/2 min-w-56 rounded-2xl border border-linha bg-white p-3 shadow-media">
            <nav aria-label="Navegação principal" className="flex flex-col">
              {ligacoes.map((l) => (
                <NavLink
                  key={l.para}
                  to={l.para}
                  end={l.fim}
                  onClick={() => setAberto(false)}
                  className={({ isActive }) => `${classeLigacao({ isActive })} py-3 text-base`}
                >
                  {l.texto}
                </NavLink>
              ))}
              <AcoesConta
                aoNavegar={() => setAberto(false)}
                className="mt-3 flex flex-col gap-2 border-t border-linha pt-4"
              />
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}