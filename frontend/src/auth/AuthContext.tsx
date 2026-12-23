import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { api, aoSessaoExpirar, definirToken, renovarSessao } from '../api/cliente'
import type { Perfil, Sessao } from '../api/tipos'

interface Utilizador {
  perfil: Perfil
  deveMudarPassword: boolean
}

interface AuthContexto {
  utilizador: Utilizador | null
  /** true enquanto se tenta restaurar a sessão ao abrir a página */
  aCarregar: boolean
  entrar: (login: string, password: string) => Promise<Utilizador>
  sair: () => Promise<void>
}

const AuthCtx = createContext<AuthContexto | null>(null)

const paraUtilizador = (s: Sessao): Utilizador => ({
  perfil: s.perfil,
  deveMudarPassword: s.deveMudarPassword,
})

export function AuthProvider({ children }: { children: ReactNode }) {
  const [utilizador, setUtilizador] = useState<Utilizador | null>(null)
  const [aCarregar, setACarregar] = useState(true)

  // Ao abrir a página, o access token (em memória) já não existe: tenta-se o refresh pelo cookie.
  useEffect(() => {
    let ativo = true
    aoSessaoExpirar(() => setUtilizador(null))

    renovarSessao().then((sessao) => {
      if (!ativo) return
      setUtilizador(sessao ? paraUtilizador(sessao) : null)
      setACarregar(false)
    })

    return () => {
      ativo = false
      aoSessaoExpirar(null)
    }
  }, [])

  const entrar = useCallback(async (login: string, password: string) => {
    const sessao = await api.post<Sessao>('/auth/login', { login, password }, { semRenovacao: true })
    definirToken(sessao.accessToken)
    const novo = paraUtilizador(sessao)
    setUtilizador(novo)
    return novo
  }, [])

  const sair = useCallback(async () => {
    try {
      await api.post<void>('/auth/logout')
    } catch {
      // a sessão já tinha terminado no servidor: o resultado para o utilizador é o mesmo
    } finally {
      definirToken(null)
      setUtilizador(null)
    }
  }, [])

  const valor = useMemo(
    () => ({ utilizador, aCarregar, entrar, sair }),
    [utilizador, aCarregar, entrar, sair],
  )

  return <AuthCtx.Provider value={valor}>{children}</AuthCtx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthContexto {
  const contexto = useContext(AuthCtx)
  if (!contexto) throw new Error('useAuth tem de ser usado dentro de <AuthProvider>')
  return contexto
}