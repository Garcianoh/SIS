const FUSO = 'Africa/Luanda'
export const JANELA_DIAS = 90

const formatoHora = new Intl.DateTimeFormat('pt-PT', {
  timeZone: FUSO,
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
})
const formatoDataLonga = new Intl.DateTimeFormat('pt-PT', {
  timeZone: FUSO,
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})
const formatoDia = new Intl.DateTimeFormat('pt-PT', { timeZone: FUSO, day: '2-digit' })
const formatoMes = new Intl.DateTimeFormat('pt-PT', { timeZone: FUSO, month: 'short' })
const formatoIso = new Intl.DateTimeFormat('en-CA', {
  timeZone: FUSO,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})
const formatoDiaCurto = new Intl.DateTimeFormat('pt-PT', {
  timeZone: 'UTC',
  weekday: 'short',
  day: 'numeric',
  month: 'short',
})

const capitalizar = (t: string) => (t ? t[0].toUpperCase() + t.slice(1) : t)
const meioDia = (dia: string) => new Date(`${dia}T12:00:00Z`)

export const hora = (iso: string) => formatoHora.format(new Date(iso))
export const dataLonga = (iso: string) => capitalizar(formatoDataLonga.format(new Date(iso)))
export const diaDoMes = (iso: string) => formatoDia.format(new Date(iso))
export const mesAbreviado = (iso: string) => formatoMes.format(new Date(iso)).replace('.', '')
export const hojeIso = () => formatoIso.format(new Date())
export const rotuloDoDia = (dia: string) => capitalizar(formatoDiaCurto.format(meioDia(dia)))

export function somarDias(dia: string, n: number): string {
  const d = meioDia(dia)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}

/** ISO: 1 = segunda ... 7 = domingo. */
export function diaDaSemanaIso(dia: string): number {
  const d = meioDia(dia).getUTCDay()
  return d === 0 ? 7 : d
}

export function proximosDiasDeAtendimento(
  dias: number[],
  quantos: number,
  desde: string,
): string[] {
  if (dias.length === 0) return []
  const resultado: string[] = []
  for (let i = 0; i <= JANELA_DIAS && resultado.length < quantos; i++) {
    const dia = somarDias(desde, i)
    if (dias.includes(diaDaSemanaIso(dia))) resultado.push(dia)
  }
  return resultado
}

const formatoSemana = new Intl.DateTimeFormat('pt-PT', { timeZone: 'UTC', weekday: 'short' })
const formatoDiaUtc = new Intl.DateTimeFormat('pt-PT', { timeZone: 'UTC', day: '2-digit' })
const formatoMesUtc = new Intl.DateTimeFormat('pt-PT', { timeZone: 'UTC', month: 'short' })

export function partesDoDia(dia: string) {
  const d = meioDia(dia)
  return {
    semana: capitalizar(formatoSemana.format(d).replace('.', '')),
    dia: formatoDiaUtc.format(d),
    mes: formatoMesUtc.format(d).replace('.', ''),
  }
}

export const horaDoDia = (iso: string) => Number(hora(iso).slice(0, 2))

export function textoRelativo(iso: string): string {
  const alvo = meioDia(formatoIso.format(new Date(iso))).getTime()
  const hoje = meioDia(hojeIso()).getTime()
  const dias = Math.round((alvo - hoje) / 86_400_000)
  if (dias <= 0) return 'hoje'
  if (dias === 1) return 'amanhã'
  return `daqui a ${dias} dias`
}

const formatoCurto = new Intl.DateTimeFormat('pt-PT', {
  timeZone: FUSO,
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
})

export const dataCurta = (iso: string) => formatoCurto.format(new Date(iso))

/** "2001-03-10" -> "10/03/2001" */
export const diaParaTexto = (dia: string) => dia.split('-').reverse().join('/')