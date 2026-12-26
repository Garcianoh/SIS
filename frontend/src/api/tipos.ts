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

export interface HorarioLivre {
  inicio: string
  fim: string
}

export type EstadoMarcacao = 'MARCADA' | 'CANCELADA' | 'REALIZADA'

export interface Marcacao {
  id: string
  tipo: 'CONSULTA' | 'EXAME'
  clinicoId: string
  inicio: string
  fim: string
  estado: EstadoMarcacao
  versao: number
}

export type Sexo = 'MASCULINO' | 'FEMININO' | 'OUTRO'
export type TipoRegistoPessoal = 'HISTORIA_FAMILIAR' | 'VACINA' | 'ATIVIDADE'
export type TipoRegistoMedico =
  | 'ALERGIA'
  | 'HISTORIA_CLINICA'
  | 'DIAGNOSTICO'
  | 'PROCEDIMENTO'
  | 'TERAPEUTICA'
  | 'RESULTADO'

export interface DadosAdministrativos {
  nome: string
  email: string
  dataNascimento: string
  morada: string
  localidade: string
  codigoPostal: string
  telefone: string
  entidadeFinanceira: string
  numeroUtenteEntidade: string
}

export interface RegistoPessoal {
  id: string
  tipo: TipoRegistoPessoal
  descricao: string
  data: string
}

export interface NovoRegistoPessoal {
  tipo: TipoRegistoPessoal
  descricao: string
  data: string
}

export interface RegistoMedico {
  id: string
  tipo: TipoRegistoMedico
  conteudo: string
  clinicoId: string
  versao: number
  criadoEm: string
}

export interface Rcu {
  id: string
  administrativo: DadosAdministrativos
  dadosFixos: { sexo: Sexo | null; grupoSanguineo: string | null }
  pessoais: RegistoPessoal[]
  medicos: RegistoMedico[]
}