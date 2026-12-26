import type { Sexo, TipoRegistoMedico, TipoRegistoPessoal } from '../api/tipos'

export const ROTULO_PESSOAL: Record<TipoRegistoPessoal, string> = {
  HISTORIA_FAMILIAR: 'História familiar',
  VACINA: 'Vacina',
  ATIVIDADE: 'Atividade',
}

export const ROTULO_SEXO: Record<Sexo, string> = {
  MASCULINO: 'Masculino',
  FEMININO: 'Feminino',
  OUTRO: 'Outro',
}

export const GRUPOS_MEDICOS: { tipo: TipoRegistoMedico; titulo: string }[] = [
  { tipo: 'ALERGIA', titulo: 'Alergias' },
  { tipo: 'DIAGNOSTICO', titulo: 'Diagnósticos' },
  { tipo: 'TERAPEUTICA', titulo: 'Terapêutica' },
  { tipo: 'PROCEDIMENTO', titulo: 'Procedimentos' },
  { tipo: 'RESULTADO', titulo: 'Resultados' },
  { tipo: 'HISTORIA_CLINICA', titulo: 'História clínica' },
]