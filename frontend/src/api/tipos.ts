export type Perfil = 'UTENTE' | 'CLINICO' | 'ADMINISTRATIVO'

/** Resposta do login e do refresh (o refresh token vai em cookie, nunca aqui). */
export interface Sessao {
  accessToken: string
  expiraEm: string
  perfil: Perfil
  deveMudarPassword: boolean
}

export interface ErroCampo {
  campo: string
  mensagem: string
}

export interface EntidadeFinanceira {
  id: string
  nome: string
}