import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from './cliente'
import type { HorarioLivre, Marcacao } from './tipos'

export const useHorariosLivres = (clinicoId: string | undefined, dia: string) =>
  useQuery({
    queryKey: ['horarios-livres', clinicoId, dia],
    queryFn: () =>
      api.get<HorarioLivre[]>(`/horarios-livres?clinicoId=${clinicoId}&data=${dia}`),
    enabled: Boolean(clinicoId) && Boolean(dia),
  })

export const useMinhasMarcacoes = () =>
  useQuery({
    queryKey: ['marcacoes'],
    queryFn: () => api.get<Marcacao[]>('/marcacoes'),
  })

function useAtualizarAgenda() {
  const qc = useQueryClient()
  return () => {
    void qc.invalidateQueries({ queryKey: ['marcacoes'] })
    void qc.invalidateQueries({ queryKey: ['horarios-livres'] })
  }
}

export function useMarcar() {
  const atualizar = useAtualizarAgenda()
  return useMutation({
    mutationFn: (p: { clinicoId: string; inicio: string }) => api.post<Marcacao>('/marcacoes', p),
    onSettled: atualizar,
  })
}

export function useCancelar() {
  const atualizar = useAtualizarAgenda()
  return useMutation({
    mutationFn: (id: string) => api.post<Marcacao>(`/marcacoes/${id}/cancelamento`, {}),
    onSettled: atualizar,
  })
}

export function useReagendar() {
  const atualizar = useAtualizarAgenda()
  return useMutation({
    mutationFn: (p: { id: string; inicio: string; versao: number }) =>
      api.patch<Marcacao>(`/marcacoes/${p.id}`, { inicio: p.inicio, versao: p.versao }),
    onSettled: atualizar,
  })
}