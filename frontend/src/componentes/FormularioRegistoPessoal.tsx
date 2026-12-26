import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { ApiErro } from '../api/cliente'
import type { NovoRegistoPessoal, RegistoPessoal, TipoRegistoPessoal } from '../api/tipos'
import { hojeIso } from '../utilitarios/datas'
import { ROTULO_PESSOAL } from '../utilitarios/rcu'
import AreaTexto from './AreaTexto'
import Campo from './Campo'
import Selecao from './Selecao'

interface Valores {
  tipo: TipoRegistoPessoal | ''
  descricao: string
  data: string
}

interface Props {
  inicial?: RegistoPessoal
  aoGuardar: (dados: NovoRegistoPessoal) => Promise<void>
  aoCancelar: () => void
}

const CAMPOS: (keyof Valores)[] = ['tipo', 'descricao', 'data']

export default function FormularioRegistoPessoal({ inicial, aoGuardar, aoCancelar }: Props) {
  const [erroGeral, setErroGeral] = useState<string | null>(null)
  const hoje = hojeIso()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<Valores>({
    defaultValues: {
      tipo: inicial?.tipo ?? '',
      descricao: inicial?.descricao ?? '',
      data: inicial?.data ?? '',
    },
  })

  const submeter = handleSubmit(async (v) => {
    setErroGeral(null)
    try {
      await aoGuardar({
        tipo: v.tipo as TipoRegistoPessoal,
        descricao: v.descricao.trim(),
        data: v.data,
      })
    } catch (e) {
      if (!(e instanceof ApiErro)) {
        setErroGeral('Não foi possível contactar o servidor. Tente novamente.')
        return
      }
      let ligado = false
      e.erros.forEach(({ campo, mensagem }) => {
        if (CAMPOS.includes(campo as keyof Valores)) {
          setError(campo as keyof Valores, { message: mensagem })
          ligado = true
        }
      })
      if (!ligado) setErroGeral('Não foi possível guardar o registo. Verifique os dados.')
    }
  })

  return (
    <form
      onSubmit={submeter}
      noValidate
      className="rounded-2xl border border-primaria/40 bg-menta-suave p-6"
    >
      <h3 className="text-lg font-bold text-tinta">
        {inicial ? 'Editar registo' : 'Novo registo'}
      </h3>

      {erroGeral && (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-erro/30 bg-erro-fundo px-4 py-3 text-sm text-erro"
        >
          {erroGeral}
        </p>
      )}

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Selecao
          rotulo="Tipo"
          obrigatorio
          erro={errors.tipo?.message}
          {...register('tipo', { required: 'Escolha o tipo.' })}
        >
          <option value="">Selecione…</option>
          {(Object.keys(ROTULO_PESSOAL) as TipoRegistoPessoal[]).map((t) => (
            <option key={t} value={t}>
              {ROTULO_PESSOAL[t]}
            </option>
          ))}
        </Selecao>

        <Campo
          rotulo="Data"
          type="date"
          max={hoje}
          obrigatorio
          erro={errors.data?.message}
          {...register('data', {
            required: 'Indique a data.',
            validate: (v) => v <= hoje || 'A data não pode estar no futuro.',
          })}
        />

        <div className="sm:col-span-2">
          <AreaTexto
            rotulo="Descrição"
            obrigatorio
            ajuda="Por exemplo: “Vacina BCG”, “Diabetes na família (pai)”, “Corrida 3x por semana”."
            erro={errors.descricao?.message}
            {...register('descricao', {
              required: 'Indique a descrição.',
              maxLength: { value: 2000, message: 'Máximo de 2000 caracteres.' },
            })}
          />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="botao-primario rounded-xl px-6 py-2.5 text-sm font-bold disabled:opacity-60"
        >
          {isSubmitting ? 'A guardar…' : 'Guardar'}
        </button>
        <button
          type="button"
          onClick={aoCancelar}
          className="rounded-xl border border-borda px-6 py-2.5 text-sm font-bold text-tinta"
        >
          Cancelar
        </button>
      </div>
    </form>
  )
}