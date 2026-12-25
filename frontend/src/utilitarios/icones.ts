import {
  Activity,
  Baby,
  Bone,
  FlaskConical,
  HeartPulse,
  ScanFace,
  ScanLine,
  Stethoscope,
  Venus,
  Waves,
  type LucideIcon,
} from 'lucide-react'

const normalizar = (texto: string) =>
  texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

const ESPECIALIDADES: Record<string, LucideIcon> = {
  'clinica geral': Stethoscope,
  cardiologia: HeartPulse,
  pediatria: Baby,
  ginecologia: Venus,
  ortopedia: Bone,
  dermatologia: ScanFace,
}

const EXAMES: Record<string, LucideIcon> = {
  'analises clinicas': FlaskConical,
  radiografia: ScanLine,
  ecografia: Waves,
  'eletrocardiograma (ecg)': Activity,
}

export const iconeDaEspecialidade = (nome: string): LucideIcon =>
  ESPECIALIDADES[normalizar(nome)] ?? Stethoscope

export const iconeDoExame = (nome: string): LucideIcon =>
  EXAMES[normalizar(nome)] ?? FlaskConical