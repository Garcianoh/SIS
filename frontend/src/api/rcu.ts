import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from './cliente'
import type { NovoRegistoPessoal, Rcu, RegistoPessoal } from './tipos'

//gcTime 0: os dados clinicos nao ficam em memoria depois de sair da pagina. */
export const useRcu = () =>
  useQuery({
    queryKey: ['rcu'],
    queryFn: () => api.get<Rcu>('/rcu'),
    gcTime: 0,
  })

export function useGuardarRegistoPessoal() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (p: { id?: string; dados: NovoRegistoPessoal }) =>
      p.id
        ? api.put<RegistoPessoal>(`/rcu/registos-pessoais/${p.id}`, p.dados)
        : api.post<RegistoPessoal>('/rcu/registos-pessoais', p.dados),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ['rcu'] }),
  })
}