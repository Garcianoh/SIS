import type { ErroCampo, Sessao } from './tipos'

export class ApiErro extends Error {
  status: number
  erros: ErroCampo[]

  constructor(status: number, mensagem: string, erros: ErroCampo[] = []) {
    super(mensagem)
    this.name = 'ApiErro'
    this.status = status
    this.erros = erros
  }
}

// O access token vive só aqui, em memória. Nunca em localStorage.
let accessToken: string | null = null
let aoExpirarSessao: (() => void) | null = null

export function definirToken(token: string | null) {
  accessToken = token
}

export function aoSessaoExpirar(ouvinte: (() => void) | null) {
  aoExpirarSessao = ouvinte
}

async function lerErro(resposta: Response): Promise<ApiErro> {
  try {
    const corpo = await resposta.json()
    return new ApiErro(resposta.status, corpo.detail ?? 'Ocorreu um erro.', corpo.errors ?? [])
  } catch {
    return new ApiErro(resposta.status, 'Ocorreu um erro inesperado.')
  }
}

/*
 * Apenas UM refresh de cada vez. Com a rotação do refresh token, dois pedidos em paralelo
 * com o mesmo cookie seriam tratados como reutilização e revogariam a sessão.
 */
let renovacaoEmCurso: Promise<Sessao | null> | null = null

export function renovarSessao(): Promise<Sessao | null> {
  renovacaoEmCurso ??= fetch('/api/auth/refresh', { method: 'POST', credentials: 'same-origin' })
    .then(async (resposta): Promise<Sessao | null> => {
      if (!resposta.ok) return null
      const sessao = (await resposta.json()) as Sessao
      accessToken = sessao.accessToken
      return sessao
    })
    .catch(() => null)
    .finally(() => {
      renovacaoEmCurso = null
    })
  return renovacaoEmCurso
}

interface Opcoes {
  method?: string
  corpo?: unknown
  /** true nos pedidos de login: um 401 ali significa credenciais erradas, não sessão expirada. */
  semRenovacao?: boolean
}

export async function pedido<T>(caminho: string, opcoes: Opcoes = {}): Promise<T> {
  const executar = () => {
    const cabecalhos: Record<string, string> = { Accept: 'application/json' }
    if (opcoes.corpo !== undefined) cabecalhos['Content-Type'] = 'application/json'
    if (accessToken) cabecalhos.Authorization = `Bearer ${accessToken}`

    return fetch(`/api${caminho}`, {
      method: opcoes.method ?? 'GET',
      headers: cabecalhos,
      body: opcoes.corpo !== undefined ? JSON.stringify(opcoes.corpo) : undefined,
      credentials: 'same-origin',
    })
  }

  let resposta = await executar()

  if (resposta.status === 401 && accessToken && !opcoes.semRenovacao) {
    const sessao = await renovarSessao()
    if (sessao) {
      resposta = await executar()
    } else {
      accessToken = null
      aoExpirarSessao?.()
    }
  }

  if (!resposta.ok) throw await lerErro(resposta)
  if (resposta.status === 204) return undefined as T
  return (await resposta.json()) as T
}

export const api = {
  get: <T>(caminho: string) => pedido<T>(caminho),
  post: <T>(caminho: string, corpo?: unknown, opcoes?: Pick<Opcoes, 'semRenovacao'>) =>
    pedido<T>(caminho, { method: 'POST', corpo, ...opcoes }),
  patch: <T>(caminho: string, corpo?: unknown, opcoes?: Pick<Opcoes, 'semRenovacao'>) =>
    pedido<T>(caminho, { method: 'PATCH', corpo, ...opcoes }),
  put: <T>(caminho: string, corpo?: unknown, opcoes?: Pick<Opcoes, 'semRenovacao'>) =>
    pedido<T>(caminho, { method: 'PUT', corpo, ...opcoes }),
}