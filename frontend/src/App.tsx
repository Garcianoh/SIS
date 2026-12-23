import { BrowserRouter, Link, Route, Routes } from 'react-router'
import LayoutPublico from './componentes/LayoutPublico'
import Login from './paginas/Login'
import RotaProtegida from './componentes/RotaProtegida'
import Registo from './paginas/Registo'

function Inicio() {
  return (
    <section className="relative isolate overflow-hidden bg-grafite">
      <img
        src="/img/hero-equipa.webp"
        alt="Duas enfermeiras sorridentes numa unidade de saúde"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-grafite/90 via-grafite/60 to-transparent" />

      <div className="mx-auto max-w-6xl px-4 py-24 md:py-36">
        <p className="text-sm font-bold uppercase tracking-widest text-dourado">Portal de saúde</p>
        <h1 className="mt-4 max-w-2xl text-4xl font-bold leading-tight text-white md:text-5xl">
          A sua saúde merece um atendimento melhor.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-white/90">
          Encontre profissionais de saúde, conheça os nossos serviços e simplifique a gestão das
          suas consultas e exames através do SIS.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/medicos"
            className="rounded bg-dourado px-6 py-3 font-bold text-grafite hover:brightness-110"
          >
            Encontrar um médico
          </Link>
          <Link
            to="/registar"
            className="rounded border border-white px-6 py-3 font-bold text-white hover:bg-white/10"
          >
            Marcar consulta
          </Link>
        </div>
      </div>
    </section>
  )
}

function EmConstrucao({ titulo }: { titulo: string }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <h1 className="text-3xl font-bold text-bordo">{titulo}</h1>
      <p className="mt-3 text-grafite-suave">Esta página está em construção.</p>
    </section>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<LayoutPublico />}>
          <Route index element={<Inicio />} />
          <Route path="especialidades" element={<EmConstrucao titulo="Especialidades" />} />
          <Route path="medicos" element={<EmConstrucao titulo="Médicos" />} />
          <Route path="exames" element={<EmConstrucao titulo="Exames" />} />
          <Route path="como-funciona" element={<EmConstrucao titulo="Como funciona" />} />
          <Route path="contactos" element={<EmConstrucao titulo="Contactos" />} />
          <Route path="privacidade" element={<EmConstrucao titulo="Privacidade" />} />
          <Route path="entrar" element={<Login />} />
          <Route path="registar" element={<Registo />} />
          <Route element={<RotaProtegida perfis={['UTENTE']} />}>
            <Route path="utente" element={<EmConstrucao titulo="Área do utente" />} />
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