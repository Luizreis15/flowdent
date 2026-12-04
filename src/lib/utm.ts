// Captura de UTMs + fbclid (primeiro e último toque) em localStorage.
// Site (flowdent.com.br) e app (app.flowdent.com.br) são subdomínios diferentes e não
// compartilham localStorage: por isso os links para o /cadastro levam as UTMs na query string.

export const CHAVES_UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"] as const;
export type ChaveUtm = (typeof CHAVES_UTM)[number];
export type Utms = Partial<Record<ChaveUtm, string>>;

const CHAVE_PRIMEIRO = "fd_utm_primeiro_toque";
const CHAVE_ULTIMO = "fd_utm_ultimo_toque";

function ler(chave: string): Utms {
  try {
    const bruto = localStorage.getItem(chave);
    return bruto ? (JSON.parse(bruto) as Utms) : {};
  } catch {
    return {};
  }
}

function gravar(chave: string, valor: Utms): void {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
  } catch {
    // modo privado / storage cheio: segue sem atribuição
  }
}

/** Lê utm_* e fbclid da URL atual e atualiza primeiro/último toque. */
export function capturarUtms(search: string = window.location.search): void {
  const params = new URLSearchParams(search);
  const encontrados: Utms = {};
  for (const chave of CHAVES_UTM) {
    const valor = params.get(chave);
    if (valor) encontrados[chave] = valor.slice(0, 255);
  }
  if (Object.keys(encontrados).length === 0) return;
  if (Object.keys(ler(CHAVE_PRIMEIRO)).length === 0) gravar(CHAVE_PRIMEIRO, encontrados);
  gravar(CHAVE_ULTIMO, encontrados);
}

export function utmsPrimeiroToque(): Utms {
  return ler(CHAVE_PRIMEIRO);
}

/** Último toque (o que vai para o lead e para os links do cadastro). */
export function utmsUltimoToque(): Utms {
  return ler(CHAVE_ULTIMO);
}

/** Acrescenta as UTMs do último toque a uma URL, sem sobrescrever parâmetros já presentes. */
export function comUtms(url: string, extras: Record<string, string> = {}): string {
  try {
    const destino = new URL(url, window.location.origin);
    const utms = utmsUltimoToque();
    for (const chave of CHAVES_UTM) {
      const valor = utms[chave];
      if (valor && !destino.searchParams.has(chave)) destino.searchParams.set(chave, valor);
    }
    for (const [chave, valor] of Object.entries(extras)) {
      if (valor) destino.searchParams.set(chave, valor);
    }
    return destino.toString();
  } catch {
    return url;
  }
}
