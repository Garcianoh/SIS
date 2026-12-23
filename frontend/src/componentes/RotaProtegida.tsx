import { Navigate, Outlet, useLocation } from 'react-router'
import type { Perfil } from '../api/tipos'
import { useAuth } from '../auth/AuthContext'
import { rotaInicial } from '../auth/rotas'

interface Props {
  /** Perfis autorizados. Sem esta lista, basta ter sessão iniciada. */
  perfis?: Perfil[]
}

export default function RotaProtegida({ perfis }: Props) {
  const { utilizador, aCarregar } = useAuth()
  const localizacao = useLocation()

  if (aCarregar) {
    return (
      <p role="status" className="px-4 py-20 text-center text-grafite-suave">
        A carregar…
      </p>
    )
  }

  if (!utilizador) {
    return <Navigate to="/entrar" replace state={{ de: localizacao.pathname }} />
  }

  if (perfis && !perfis.includes(utilizador.perfil)) {
    return <Navigate to={rotaInicial(utilizador.perfil)} replace />
  }

  return <Outlet />
}
