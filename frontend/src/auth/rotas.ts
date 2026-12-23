import type { Perfil } from '../api/tipos'

/** Página inicial de cada perfil depois de entrar. */
export function rotaInicial(perfil: Perfil): string {
  switch (perfil) {
    case 'UTENTE':
      return '/utente'
    case 'CLINICO':
      return '/clinico'
    case 'ADMINISTRATIVO':
      return '/administracao'
  }
}