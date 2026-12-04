// Oferta de lançamento do Flowdent.
// Regra: as 100 primeiras clínicas que assinarem pagam 50% das 3 primeiras mensalidades.
// A partir da 4ª mensalidade vale o preço cheio do plano. Encerra ao atingir 100 assinaturas
// ou em `validaAte`, o que vier primeiro. Para encerrar antes, troque `ativa` para false.
export const OFERTA_LANCAMENTO = {
  ativa: true,
  vagas: 100,
  descontoPct: 50,
  mensalidades: 3,
  validaAte: "31/03/2027",
} as const;

const paraNumero = (preco: string) => Number(preco.replace(/\./g, "").replace(",", "."));
const paraTexto = (valor: number) =>
  valor.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** "89,90" -> "44,95" */
export function precoLancamento(preco: string): string {
  return paraTexto(paraNumero(preco) * (1 - OFERTA_LANCAMENTO.descontoPct / 100));
}

/** Quanto a clínica economiza nas mensalidades com desconto. "89,90" -> "134,85" */
export function economiaLancamento(preco: string): string {
  return paraTexto(paraNumero(preco) * (OFERTA_LANCAMENTO.descontoPct / 100) * OFERTA_LANCAMENTO.mensalidades);
}
