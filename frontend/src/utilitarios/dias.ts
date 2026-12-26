const NOMES = ['', 'segundas', 'terças', 'quartas', 'quintas', 'sextas', 'sábados', 'domingos']
const ABREVIATURAS = ['', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']

// [1, 3] -> "Segundas e quartas"
export function textoDosDias(dias: number[]): string {
  const nomes = dias.map((d) => NOMES[d]).filter(Boolean)
  if (nomes.length === 0) return 'Sem dias de atendimento'

  const texto =
    nomes.length === 1
      ? nomes[0]
      : `${nomes.slice(0, -1).join(', ')} e ${nomes[nomes.length - 1]}`
  return texto.charAt(0).toUpperCase() + texto.slice(1)
}

export const abreviaturasDosDias = (dias: number[]): string[] =>
  dias.map((d) => ABREVIATURAS[d]).filter(Boolean)