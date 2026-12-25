import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Check } from 'lucide-react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'
import { ApiErro } from '../api/cliente'
import { useAuth } from '../auth/AuthContext'
import { rotaInicial } from '../auth/rotas'
import Campo from '../componentes/Campo'

interface Formulario {
  login: string
  password: string
}

function mensagemDeErro(e: unknown): string {
  if (e instanceof ApiErro) {
    if (e.status === 423) {
      return 'Conta bloqueada temporariamente por tentativas falhadas. Tente novamente dentro de alguns minutos.'
    }
    if (e.status === 401) return 'Login ou palavra-passe inválidos.'
    return e.message
  }
  return 'Não foi possível contactar o servidor. Tente novamente.'
}

export default function Login() {
  const { utilizador, entrar } = useAuth()
  const navegar = useNavigate()
  const localizacao = useLocation()
  const [erroGeral, setErroGeral] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Formulario>()

  const estado = localizacao.state as { de?: string; mensagem?: string } | null
  const origem = estado?.de

  if (utilizador) {
    return <Navigate to={origem ?? rotaInicial(utilizador.perfil)} replace />
  }

  const aoSubmeter = handleSubmit(async (dados) => {
    setErroGeral(null)
    try {
      const u = await entrar(dados.login.trim(), dados.password)
      navegar(origem ?? rotaInicial(u.perfil), { replace: true })
    } catch (e) {
      setErroGeral(mensagemDeErro(e))
    }
  })

  return (
    <div className="mx-3 my-4">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-linha bg-white shadow-media md:min-h-[34rem] md:grid-cols-2">
                <div className="relative isolate hidden overflow-hidden md:flex md:flex-col md:justify-end md:p-10">
          <img
            src="/img/hero-consulta.webp"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 -z-10 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 -z-10 bg-linear-to-t from-tinta/95 via-tinta/60 to-transparent"
            aria-hidden="true"
          />

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">
            Sistema de Informação de Saúde
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-white">
            Marque e acompanhe os seus cuidados.
          </h1>
          <p className="mt-3 max-w-sm text-white/90">
            Entre na sua conta para fazer marcações e consultar o seu registo clínico.
          </p>

          <ul className="mt-6 space-y-3 text-sm font-bold text-white">
            {[
              'Marcação de consultas e exames',
              'Registo clínico sempre acessível',
              'Notificações por email',
            ].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-primaria">
                  <Check size={14} aria-hidden="true" />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-center px-6 py-12 md:px-10">
          <div className="w-full max-w-sm">
            <h2 className="text-2xl font-bold text-tinta">Entrar na sua conta</h2>
            <p className="mt-1 text-sm text-tinta-fraca">Use o login que escolheu no registo.</p>

            {estado?.mensagem && (
              <p
                role="status"
                className="mt-5 rounded-xl border border-sucesso/30 bg-sucesso-fundo px-4 py-3 text-sm text-sucesso"
              >
                {estado.mensagem}
              </p>
            )}

            {erroGeral && (
              <p
                role="alert"
                className="mt-5 rounded-xl border border-erro/30 bg-erro-fundo px-4 py-3 text-sm text-erro"
              >
                {erroGeral}
              </p>
            )}

            <form onSubmit={aoSubmeter} noValidate className="mt-6 space-y-4">
              <Campo
                rotulo="Login"
                autoComplete="username"
                autoCapitalize="none"
                erro={errors.login?.message}
                {...register('login', { required: 'Indique o seu login.' })}
              />
              <Campo
                rotulo="Palavra-passe"
                type="password"
                autoComplete="current-password"
                erro={errors.password?.message}
                {...register('password', { required: 'Indique a sua palavra-passe.' })}
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="botao-primario w-full rounded-xl px-4 py-3 font-bold disabled:opacity-60"
              >
                {isSubmitting ? 'A entrar…' : 'Entrar'}
              </button>
            </form>

            <p className="mt-6 text-sm text-tinta-suave">
              Ainda não tem conta?{' '}
              <Link to="/registar" className="font-bold text-primaria underline">
                Criar conta
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}