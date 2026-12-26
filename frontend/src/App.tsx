import { BrowserRouter, Route, Routes } from 'react-router'
import LayoutPublico from './componentes/LayoutPublico'
import Login from './paginas/Login'
import RotaProtegida from './componentes/RotaProtegida'
import Registo from './paginas/Registo'
import Especialidades from './paginas/Especialidades'
import Medicos from './paginas/Medicos'
import Exames from './paginas/Exames'
import Inicio from './paginas/Inicio'
import MinhasMarcacoes from './paginas/MinhasMarcacoes'
import MarcarConsulta from './paginas/MarcarConsulta'
import ReagendarMarcacao from './paginas/ReagendarMarcacao'
import MeuRcu from './paginas/MeuRcu'

function EmConstrucao({ titulo }: { titulo: string }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <h1 className="text-3xl font-bold text-primaria">{titulo}</h1>
      <p className="mt-3 text-tinta-suave">Esta página está em construção.</p>
    </section>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<LayoutPublico />}>
          <Route index element={<Inicio />} />
          <Route path="especialidades" element={<Especialidades/>} />
          <Route path="medicos" element={<Medicos />} />
          <Route path="exames" element={<Exames/>} />
          <Route path="como-funciona" element={<EmConstrucao titulo="Como funciona" />} />
          <Route path="contactos" element={<EmConstrucao titulo="Contactos" />} />
          <Route path="privacidade" element={<EmConstrucao titulo="Privacidade" />} />
          <Route path="entrar" element={<Login />} />
          <Route path="registar" element={<Registo />} />
          <Route element={<RotaProtegida perfis={['UTENTE']} />}>
            <Route path="utente" element={<MinhasMarcacoes/>} />
            <Route path="utente/marcar" element={<MarcarConsulta />} />
            <Route path="utente/marcacoes/:id/reagendar" element={<ReagendarMarcacao />} />
            <Route path="utente/rcu" element={<MeuRcu />} />
          </Route>
          <Route element={<RotaProtegida perfis={['CLINICO']} />}>
            <Route path="clinico" element={<EmConstrucao titulo="Área clínica" />} />
          </Route>
          <Route element={<RotaProtegida perfis={['ADMINISTRATIVO']} />}>
            <Route path="administracao" element={<EmConstrucao titulo="Administração" />} />
          </Route>
          <Route path="*" element={<EmConstrucao titulo="Página não encontrada" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}