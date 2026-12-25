import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useQuery } from '@tanstack/react-query'
import { Link, Navigate, useNavigate } from 'react-router'
import { api, ApiErro } from '../api/cliente'
import type { EntidadeFinanceira } from '../api/tipos'
import { useAuth } from '../auth/AuthContext'
import { rotaInicial } from '../auth/rotas'
import Campo from '../componentes/Campo'
import Selecao from '../componentes/Selecao'
import { HeartHandshake, KeyRound, MapPin, UserRound, type LucideIcon } from 'lucide-react'

interface Formulario {
  nome: string
  email: string
  dataNascimento: string
  telefone: string
  morada: string
  localidade: string
  codigoPostal: string
  entidadeFinanceiraId: string
  numeroUtenteEntidade: string
  login: string
  password: string
  confirmarPassword: string
}

const CAMPOS: (keyof Formulario)[] = [
  'nome', 'email', 'dataNascimento', 'telefone', 'morada', 'localidade',
  'codigoPostal', 'entidadeFinanceiraId', 'numeroUtenteEntidade', 'login', 'password',
]

const REGEX_TELEFONE = /^(\+244\s?|00244\s?)?9\d{2}[\s-]?\d{3}[\s-]?\d{3}$/
const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const REGEX_LOGIN = /^[A-Za-z0-9._-]+$/
const REGEX_PASSWORD = /^(?=.*[A-Za-z])(?=.*\d).+$/

function Seccao({
  icone: Icone,
  titulo,
  children,
}: {
  icone: LucideIcon
  titulo: string
  children: React.ReactNode
}) {
  return (
    <section className="rounded-2xl border border-linha bg-white p-6 shadow-suave">
      <h2 className="flex items-center gap-3 text-lg font-bold text-tinta">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-menta text-primaria">
          <Icone size={18} aria-hidden="true" />
        </span>
        {titulo}
      </h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">{children}</div>
    </section>
  )
}

export default function Registo() {
  const { utilizador } = useAuth()
  const navegar = useNavigate()
  const [erroGeral, setErroGeral] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    setError,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<Formulario>()

  const entidades = useQuery({
    queryKey: ['entidades-financeiras'],
    queryFn: () => api.get<EntidadeFinanceira[]>('/entidades-financeiras'),
    staleTime: 5 * 60 * 1000,
  })

  if (utilizador) return <Navigate to={rotaInicial(utilizador.perfil)} replace />

  const hoje = new Date().toISOString().slice(0, 10)

  const aoSubmeter = handleSubmit(async (dados) => {
    setErroGeral(null)
    const { confirmarPassword, ...corpo } = dados
    void confirmarPassword

    try {
      await api.post('/utentes', corpo, { semRenovacao: true })
      navegar('/entrar', {
        replace: true,
        state: { mensagem: 'Conta criada com sucesso. Já pode entrar.' },
      })
    } catch (e) {
      if (!(e instanceof ApiErro)) {
        setErroGeral('Não foi possível contactar o servidor. Tente novamente.')
        return
      }
      let ligadoACampo = false
      e.erros.forEach(({ campo, mensagem }) => {
        if (CAMPOS.includes(campo as keyof Formulario)) {
          setError(campo as keyof Formulario, { message: mensagem })
          ligadoACampo = true
        }
      })
      if (!ligadoACampo) setErroGeral(e.message)
    }
  })

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight text-tinta md:text-4xl">
        Criar conta de utente
      </h1>
      <p className="mt-2 text-tinta-suave">
        Preencha os seus dados para aceder às marcações e ao seu registo clínico.
      </p>
      <p className="mt-1 text-sm text-tinta-fraca">
        Os campos marcados com <span className="text-erro">*</span> são obrigatórios.
      </p>

      {erroGeral && (
        <p
          role="alert"
          className="mt-6 rounded-xl border border-erro/30 bg-erro-fundo px-4 py-3 text-sm text-erro"
        >
          {erroGeral}
        </p>
      )}

      <form onSubmit={aoSubmeter} noValidate className="mt-8 space-y-6">
        <Seccao icone={UserRound} titulo="Dados pessoais">
          <div className="sm:col-span-2">
            <Campo
              rotulo="Nome completo" obrigatorio
              autoComplete="name"
              erro={errors.nome?.message}
              {...register('nome', {
                required: 'Indique o seu nome.',
                maxLength: { value: 150, message: 'Máximo de 150 caracteres.' },
              })}
            />
          </div>
          <Campo
            rotulo="Data de nascimento" obrigatorio
            type="date"
            max={hoje}
            autoComplete="bday"
            erro={errors.dataNascimento?.message}
            {...register('dataNascimento', {
              required: 'Indique a data de nascimento.',
              validate: (v) => v < hoje || 'A data de nascimento tem de ser no passado.',
            })}
          />
          <Campo
            rotulo="Telefone" obrigatorio
            type="tel"
            autoComplete="tel"
            ajuda="Número angolano, 9 dígitos. Ex.: 923 456 789"
            erro={errors.telefone?.message}
            {...register('telefone', {
              required: 'Indique o telefone.',
              pattern: {
                value: REGEX_TELEFONE,
                message: 'Número angolano inválido: 9 dígitos a começar por 9.',
              },
            })}
          />
          <div className="sm:col-span-2">
            <Campo
              rotulo="Email" obrigatorio
              type="email"
              autoComplete="email"
              erro={errors.email?.message}
              {...register('email', {
                required: 'Indique o email.',
                pattern: { value: REGEX_EMAIL, message: 'Email inválido.' },
              })}
            />
          </div>
        </Seccao>

        <Seccao icone={MapPin} titulo="Morada">
          <div className="sm:col-span-2">
            <Campo
              rotulo="Morada" obrigatorio
              autoComplete="street-address"
              erro={errors.morada?.message}
              {...register('morada', { required: 'Indique a morada.' })}
            />
          </div>
          <Campo
            rotulo="Localidade" obrigatorio
            autoComplete="address-level2"
            erro={errors.localidade?.message}
            {...register('localidade', { required: 'Indique a localidade.' })}
          />
          <Campo
            rotulo="Código postal" obrigatorio
            autoComplete="postal-code"
            erro={errors.codigoPostal?.message}
            {...register('codigoPostal', { required: 'Indique o código postal.' })}
          />
        </Seccao>

        <Seccao icone={HeartHandshake} titulo="Entidade financeira">
          <Selecao
            rotulo="Entidade" obrigatorio
            disabled={entidades.isLoading}
            erro={
              errors.entidadeFinanceiraId?.message ??
              (entidades.isError ? 'Não foi possível carregar as entidades.' : undefined)
            }
            {...register('entidadeFinanceiraId', { required: 'Escolha a entidade.' })}
          >
            <option value="">{entidades.isLoading ? 'A carregar…' : 'Selecione…'}</option>
            {entidades.data?.map((e) => (
              <option key={e.id} value={e.id}>
                {e.nome}
              </option>
            ))}
          </Selecao>
          <Campo
            rotulo="Número de utente na entidade" obrigatorio
            erro={errors.numeroUtenteEntidade?.message}
            {...register('numeroUtenteEntidade', { required: 'Indique o número de utente.' })}
          />
        </Seccao>

        <Seccao icone={KeyRound} titulo="Dados de acesso">
          <div className="sm:col-span-2">
            <Campo
              rotulo="Login" obrigatorio
              autoComplete="username"
              autoCapitalize="none"
              ajuda="3 a 50 caracteres: letras, números, ponto, hífen e sublinhado."
              erro={errors.login?.message}
              {...register('login', {
                required: 'Escolha um login.',
                minLength: { value: 3, message: 'Mínimo de 3 caracteres.' },
                maxLength: { value: 50, message: 'Máximo de 50 caracteres.' },
                pattern: {
                  value: REGEX_LOGIN,
                  message: 'Apenas letras, números, ponto, hífen e sublinhado.',
                },
              })}
            />
          </div>
          <Campo
            rotulo="Palavra-passe" obrigatorio
            type="password"
            autoComplete="new-password"
            ajuda="8 a 72 caracteres, com pelo menos uma letra e um número."
            erro={errors.password?.message}
            {...register('password', {
              required: 'Escolha uma palavra-passe.',
              minLength: { value: 8, message: 'Mínimo de 8 caracteres.' },
              maxLength: { value: 72, message: 'Máximo de 72 caracteres.' },
              pattern: { value: REGEX_PASSWORD, message: 'Deve ter pelo menos uma letra e um número.' },
            })}
          />
          <Campo
            rotulo="Confirmar palavra-passe" obrigatorio
            type="password"
            autoComplete="new-password"
            erro={errors.confirmarPassword?.message}
            {...register('confirmarPassword', {
              required: 'Repita a palavra-passe.',
              validate: (v) => v === getValues('password') || 'As palavras-passe não coincidem.',
            })}
          />
        </Seccao>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="botao-primario rounded-xl px-8 py-3 font-bold disabled:opacity-60"
          >
            {isSubmitting ? 'A criar conta…' : 'Criar conta'}
          </button>
          <p className="text-sm text-tinta-suave">
            Já tem conta?{' '}
            <Link to="/entrar" className="font-bold text-primaria underline">
              Entrar
            </Link>
          </p>
        </div>
      </form>
    </div>
  )
}