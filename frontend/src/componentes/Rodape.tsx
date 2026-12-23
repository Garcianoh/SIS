import { Link } from 'react-router'

const explorar = [
  { para: '/especialidades', texto: 'Especialidades' },
  { para: '/medicos', texto: 'Médicos' },
  { para: '/exames', texto: 'Exames' },
  { para: '/como-funciona', texto: 'Como funciona' },
]

export default function Rodape() {
  return (
    <footer className="bg-grafite text-white">
      <div className="h-1 bg-dourado" />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="text-lg font-bold">SIS</p>
          <p className="mt-2 max-w-xs text-sm text-white/80">
            Sistema de Informação de Saúde do grupo PDC.AO.
          </p>
        </div>

        <nav aria-label="Explorar">
          <p className="font-bold">Explorar</p>
          <ul className="mt-3 space-y-2 text-sm">
            {explorar.map((l) => (
              <li key={l.para}>
                <Link to={l.para} className="text-white/80 hover:text-white">
                  {l.texto}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-bold">Contactos e suporte</p>
          <p className="mt-3 text-sm text-white/80">Receção da sua unidade.</p>
          <p className="mt-1 text-sm text-white/80">Contactos oficiais a confirmar.</p>
          <Link to="/privacidade" className="mt-3 inline-block text-sm text-white/80 hover:text-white">
            Privacidade e dados clínicos
          </Link>
        </div>
      </div>

      <div className="border-t border-white/15">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-white/70">
          © {new Date().getFullYear()} PDC.AO · Sistema de Informação de Saúde
        </p>
      </div>
    </footer>
  )
}