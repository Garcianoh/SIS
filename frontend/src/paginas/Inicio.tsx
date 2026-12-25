import {
  ArrowRight,
  CalendarCheck,
  Search,
  Stethoscope,
  UserPlus,
  Users,
  FlaskConical,
} from 'lucide-react'
import { Link } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import { rotaInicial } from '../auth/rotas'
import Revelar from '../componentes/Revelar'
import TituloSeccao from '../componentes/TituloSeccao'
import Mosaico from '../componentes/Mosaico'


const passos = [
  {
    icone: UserPlus,
    etiqueta: 'Passo 01',
    titulo: 'Crie a sua conta.',
    texto: 'Registe-se ou entre na sua conta para aceder à área do utente.',
  },
  {
    icone: Search,
    etiqueta: 'Passo 02',
    titulo: 'Escolha o serviço médico.',
    texto: 'Consulte as especialidades, os profissionais e os exames disponíveis.',
  },
  {
    icone: CalendarCheck,
    etiqueta: 'Passo 03',
    titulo: 'Marque a sua consulta ou exame.',
    texto: 'Selecione o horário e acompanhe as suas marcações na área do utente.',
  },
]

const beneficios = [
  'Consulte especialidades, médicos e exames sem iniciar sessão.',
  'Marque consultas e exames com a sua conta de utente.',
  'Acompanhe as suas marcações num só lugar.',
]

export default function Inicio() {
  const { utilizador } = useAuth()

  return (
    <>
      {/* HERO */}
      <section className="mx-3 mt-4">
        <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-3xl bg-tinta shadow-forte">
          <img
            src="/img/hero-equipa.webp"
            alt="Duas enfermeiras sorridentes numa unidade de saúde"
            className="absolute inset-0 -z-10 h-full w-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-tinta/90 via-tinta/55 to-transparent" />

          <div className="px-6 py-20 md:px-14 md:py-28">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-primaria-escura">
              <span className="h-1.5 w-1.5 rounded-full bg-ambar" aria-hidden="true" />
              Portal de saúde
            </span>

            <h1 className="mt-5 max-w-2xl text-4xl font-bold leading-[1.1] tracking-tight text-white md:text-6xl">
              A sua saúde merece um atendimento melhor.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/90">
              Encontre profissionais de saúde, conheça os nossos serviços e simplifique a gestão das
              suas consultas e exames através do SIS.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/medicos"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-primaria-escura shadow-forte transition hover:-translate-y-px hover:bg-menta-suave"
              >
                Encontrar um médico <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                to="/registar"
                className="inline-flex items-center rounded-xl border border-white/60 px-6 py-3 font-bold text-white transition hover:bg-white/10"
              >
                Marcar consulta
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ATALHOS */}
      <section className="mx-3 pt-16 md:pt-20">
        <div className="mx-auto max-w-6xl">
          <Revelar>
            <TituloSeccao
              sobretitulo="Acesso aos serviços"
              titulo="Consulte sem iniciar sessão"
              descricao="Explore as especialidades, os médicos e os exames."
            />
          </Revelar>
          <Revelar className="mt-8">
            <div className="grid gap-5 md:grid-cols-3">
              <Mosaico
                para="/especialidades"
                icone={Stethoscope}
                titulo="Especialidades"
                texto="Conheça as áreas de atendimento."
              />
              <Mosaico
                para="/medicos"
                icone={Users}
                titulo="Médicos"
                texto="Encontre um profissional de saúde."
              />
              <Mosaico
                para="/exames"
                icone={FlaskConical}
                titulo="Exames"
                texto="Consulte as opções de diagnóstico."
              />
            </div>
          </Revelar>
        </div>
      </section>

      {/* SOBRE */}
      <section className="mx-3 pt-16 md:pt-20">
        <Revelar>
          <div className="mx-auto grid max-w-6xl items-center gap-10 rounded-3xl border border-linha bg-white p-6 shadow-suave md:grid-cols-2 md:p-10">
            <div>
              <TituloSeccao
                sobretitulo="Sobre nós"
                titulo="Um portal pensado para si"
                descricao="O SIS é o Sistema de Informação de Saúde do grupo PDC.AO. No portal, pode conhecer os serviços e os profissionais e, na área do utente, gerir as suas marcações."
              />
              <ul className="mt-6 space-y-3">
                {beneficios.map((b) => (
                  <li key={b} className="flex gap-3 text-tinta-suave">
                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primaria-viva"
                      aria-hidden="true"
                    />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <img
              src="/img/hero-consulta.webp"
              alt="Médica a explicar um documento a um paciente durante uma consulta"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-2xl object-cover object-[center_20%]"
            />
          </div>
        </Revelar>
      </section>

      {/* EXAMES */}
      <section className="mx-3 pt-6">
        <Revelar>
          <div className="mx-auto grid max-w-6xl items-center gap-10 rounded-3xl border border-linha bg-white p-6 shadow-suave md:grid-cols-2 md:p-10">
            <img
              src="/img/hero-exames.webp"
              alt="Médica a observar uma radiografia"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
            <div>
              <TituloSeccao
                sobretitulo="Diagnóstico"
                titulo="Exames ao serviço da sua saúde"
                descricao="Conheça os exames complementares de diagnóstico que pode procurar no SIS, da radiografia à ecografia."
              />
              <Link to="/exames" className="botao-contorno mt-6">
                Ver exames <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Revelar>
      </section>

      {/* COMO FUNCIONA */}
      <section className="mx-3 pt-16 md:pt-20">
        <div className="mx-auto max-w-6xl">
          <Revelar>
            <TituloSeccao
              centrado
              sobretitulo="Como funciona"
              titulo="Marcar uma consulta em três passos"
            />
          </Revelar>
          <Revelar className="mt-12">
            <ol className="relative grid gap-10 before:absolute before:left-[16.6%] before:right-[16.6%] before:top-7 before:h-0.5 before:bg-linear-to-r before:from-primaria-viva before:to-petroleo-medio before:opacity-40 max-md:before:hidden md:grid-cols-3">
              {passos.map((p) => (
                <li key={p.etiqueta} className="text-center">
                  <span className="relative z-10 mx-auto grid h-14 w-14 place-items-center rounded-full border-2 border-primaria-clara bg-white text-primaria shadow-suave">
                    <p.icone size={24} aria-hidden="true" />
                  </span>
                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-primaria">
                    {p.etiqueta}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-tinta">{p.titulo}</h3>
                  <p className="mx-auto mt-1 max-w-xs text-sm text-tinta-suave">{p.texto}</p>
                </li>
              ))}
            </ol>
          </Revelar>
        </div>
      </section>

      {/* BLOCO FINAL: o único bloco grande de cor viva */}
      <section className="mx-3 pt-16 md:pt-20">
        <Revelar>
          <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-3xl bg-linear-to-br from-primaria via-primaria-escura to-petroleo px-6 py-14 text-center text-white shadow-forte md:px-14 md:py-16">
            <div
              className="pointer-events-none absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full bg-white/10 blur-2xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-32 -left-24 -z-10 h-96 w-96 rounded-full bg-ambar/20 blur-2xl"
              aria-hidden="true"
            />

            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Marque e acompanhe os seus cuidados.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-white/95">
              Entre ou crie uma conta para fazer marcações e consultar o seu registo clínico.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {utilizador ? (
                <Link
                  to={rotaInicial(utilizador.perfil)}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-primaria-escura shadow-forte transition hover:-translate-y-px hover:bg-menta-suave"
                >
                  Ir para a área reservada <ArrowRight size={18} aria-hidden="true" />
                </Link>
              ) : (
                <>
                  <Link
                    to="/registar"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-primaria-escura shadow-forte transition hover:-translate-y-px hover:bg-menta-suave"
                  >
                    Criar conta <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                  <Link
                    to="/entrar"
                    className="inline-flex items-center rounded-xl border border-white/60 px-6 py-3 font-bold text-white transition hover:bg-white/10"
                  >
                    Entrar
                  </Link>
                </>
              )}
            </div>
          </div>
        </Revelar>
      </section>
    </>
  )
}