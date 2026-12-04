// Meta Pixel (Facebook) — módulo único para o funil.
// Sem VITE_META_PIXEL_ID definido, todas as funções viram no-op (nada é carregado).

export const META_PIXEL_ID: string = (import.meta.env.VITE_META_PIXEL_ID ?? "").trim();

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  loaded: boolean;
  version: string;
  push: unknown;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

let iniciado = false;

export function pixelAtivo(): boolean {
  return META_PIXEL_ID !== "" && typeof window !== "undefined";
}

/** Carrega o script do Pixel uma única vez e chama fbq('init'). */
export function initMetaPixel(): void {
  if (!pixelAtivo() || iniciado) return;
  iniciado = true;

  if (!window.fbq) {
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    } as Fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    window.fbq = fbq;
    window._fbq = fbq;

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }

  window.fbq?.("init", META_PIXEL_ID);
}

/** Gera um ID de evento para deduplicação Pixel x API de Conversões. */
export function novoEventId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function trackPageView(): void {
  if (!pixelAtivo()) return;
  initMetaPixel();
  window.fbq?.("track", "PageView");
}

export function trackEvent(
  evento: "Lead" | "Contact" | "ViewContent" | "CompleteRegistration",
  params: Record<string, unknown> = {},
  eventID?: string,
): void {
  if (!pixelAtivo()) return;
  initMetaPixel();
  if (eventID) window.fbq?.("track", evento, params, { eventID });
  else window.fbq?.("track", evento, params);
}

function lerCookie(nome: string): string {
  if (typeof document === "undefined") return "";
  const par = document.cookie.split("; ").find((c) => c.startsWith(`${nome}=`));
  return par ? decodeURIComponent(par.slice(nome.length + 1)) : "";
}

/** Cookie _fbp (criado pelo Pixel no domínio raiz, vale para site e app). */
export function getFbp(): string {
  return lerCookie("_fbp");
}

/** Cookie _fbc ou, na falta dele, montado a partir de um fbclid conhecido. */
export function getFbc(fbclid?: string): string {
  const cookie = lerCookie("_fbc");
  if (cookie) return cookie;
  return fbclid ? `fb.1.${Date.now()}.${fbclid}` : "";
}
