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

export interface Especialidade {
  id: string
  nome: string
  descricao: string | null
}

export interface Exame {
  id: string
  nome: string
  descricao: string | null
  especialidade: Especialidade
  duracaoMin: number
  requerPrescricao: boolean
}

/** diasAtendimento segue ISO: 1 = segunda ... 7 = domingo */
export interface Medico {
  id: string
  nome: string
  fotoUrl: string | null
  especialidades: Especialidade[]
  diasAtendimento: number[]
}