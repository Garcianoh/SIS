import { ApiErro } from '../api/cliente'

export function mensagemDeErro(
  e: unknown,
  conflito = 'O estado da marcação mudou. Atualize a página e tente novamente.',
): string {
  if (e instanceof ApiErro) {
    if (e.status === 409) return conflito
    if (e.status === 404) return 'Marcação não encontrada.'
    if (e.status === 401 || e.status === 403) {
      return 'A sua sessão terminou ou não tem permissão para esta ação.'
    }
    if (e.status === 400) return 'Os dados enviados não são válidos. Verifique e tente novamente.'
  }
  return 'Não foi possível contactar o servidor. Tente novamente.'
}