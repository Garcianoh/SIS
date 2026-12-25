import { useQuery } from '@tanstack/react-query'
import { api } from './cliente'
import type { Especialidade, Exame, Medico } from './tipos'

const CINCO_MINUTOS = 5 * 60 * 1000

export const useEspecialidades = () =>
  useQuery({
    queryKey: ['especialidades'],
    queryFn: () => api.get<Especialidade[]>('/especialidades'),
    staleTime: CINCO_MINUTOS,
  })

export const useExames = () =>
  useQuery({
    queryKey: ['exames'],
    queryFn: () => api.get<Exame[]>('/exames'),
    staleTime: CINCO_MINUTOS,
  })

export const useMedicos = (especialidadeId?: string) =>
  useQuery({
    queryKey: ['medicos', especialidadeId ?? 'todos'],
    queryFn: () =>
      api.get<Medico[]>(
        especialidadeId
          ? `/medicos?especialidadeId=${encodeURIComponent(especialidadeId)}`
          : '/medicos',
      ),
    staleTime: CINCO_MINUTOS,
  })