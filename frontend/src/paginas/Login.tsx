import { useState } from 'react'
import { useForm } from 'react-hook-form'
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

  //const origem = (localizacao.state as { de?: string } | null)?.de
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
    <div className="grid min-h-[70vh] md:grid-cols-2">
      <div className="hidden flex-col justify-center bg-bordo px-12 py-16 text-white md:flex">
        <div className="mb-6 h-1 w-16 bg-dourado" />
        <h1 className="max-w-md text-3xl font-bold leading-tight">
          Marque e acompanhe os seus cuidados.
        </h1>
        <p className="mt-4 max-w-md text-white/85">
          Entre na sua conta para fazer marcações e consultar o seu registo clínico.
        </p>
      </div>

      <div className="flex items-center justify-center bg-white px-4 py-12">
        <div className="w-full max-w-sm">
          <h2 className="text-2xl font-bold text-bordo md:hidden">Entrar</h2>
          <h2 className="hidden text-2xl font-bold text-bordo md:block">Entrar na sua conta</h2>


          {erroGeral && (
            <p
              role="alert"
              className="mt-4 border-l-4 border-erro bg-erro-fundo px-3 py-2 text-sm text-erro"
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
              className="w-full rounded bg-bordo px-4 py-3 font-bold text-white hover:bg-bordo-escuro disabled:opacity-60"
            >
              {isSubmitting ? 'A entrar…' : 'Entrar'}
            </button>
          </form>

          <p className="mt-6 text-sm text-grafite-suave">
            Ainda não tem conta?{' '}
            <Link to="/registar" className="font-bold text-bordo underline">
              Criar conta
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}