import { Outlet } from 'react-router'
import Cabecalho from './Cabecalho'
import Rodape from './Rodape'

export default function LayoutPublico() {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-[60] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:font-bold focus:text-primaria"
      >
        Saltar para o conteúdo
      </a>
      <Cabecalho />
      <main id="conteudo" className="flex-1">
        <Outlet />
      </main>
      <Rodape />
    </div>
  )
}