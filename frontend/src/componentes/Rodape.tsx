import { Link } from 'react-router'

const explorar = [
  { para: '/especialidades', texto: 'Especialidades' },
  { para: '/medicos', texto: 'Médicos' },
  { para: '/exames', texto: 'Exames' },
  { para: '/como-funciona', texto: 'Como funciona' },
]

export default function Rodape() {
  return (
    <footer className="px-3 pb-3 pt-16">
      <div className="mx-auto max-w-6xl rounded-3xl border border-linha bg-white p-8 shadow-suave md:p-10">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="text-lg font-bold text-tinta">SIS</p>
            <p className="mt-2 max-w-xs text-sm text-tinta-suave">
              Sistema de Informação de Saúde do grupo PDC.AO.
            </p>
          </div>

          <nav aria-label="Explorar">
            <p className="text-sm font-bold text-tinta">Explorar</p>
            <ul className="mt-3 space-y-2 text-sm">
              {explorar.map((l) => (
                <li key={l.para}>
                  <Link to={l.para} className="text-tinta-suave hover:text-primaria">
                    {l.texto}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-sm font-bold text-tinta">Contactos e suporte</p>
            <p className="mt-3 text-sm text-tinta-suave">Receção da sua unidade.</p>
            <p className="mt-1 text-sm text-tinta-suave">Contactos oficiais a confirmar.</p>
            <Link
              to="/privacidade"
              className="mt-3 inline-block text-sm text-tinta-suave hover:text-primaria"
            >
              Privacidade e dados clínicos
            </Link>
          </div>
        </div>

        <p className="mt-8 border-t border-linha pt-5 text-xs text-tinta-fraca">
          © {new Date().getFullYear()} PDC.AO · Sistema de Informação de Saúde
        </p>
      </div>
    </footer>
  )
}