import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { DOMAINS, isSiteDomain } from "@/config/domains";
import { trackEvent, trackPageView } from "@/lib/metaPixel";
import { capturarUtms, comUtms } from "@/lib/utm";

/** Rota /cadastro no app: única rota do app que conta para o funil de anúncios. */
const ehCadastro = (pathname: string) => pathname === "/cadastro";

function ehLinkCadastro(url: URL): boolean {
  return (url.hostname === DOMAINS.APP || url.hostname === window.location.hostname) && ehCadastro(url.pathname);
}

/**
 * Rastreamento do funil: captura UTMs a cada rota, dispara PageView (site e /cadastro),
 * leva as UTMs para os links do cadastro e registra Contact nos cliques de WhatsApp do site.
 */
export default function RastreamentoFunil() {
  const { pathname, search } = useLocation();
  const site = isSiteDomain();

  useEffect(() => {
    capturarUtms(search);
    if (site || ehCadastro(pathname)) trackPageView();
  }, [pathname, search, site]);

  useEffect(() => {
    if (!site) return;

    const aoClicar = (evento: MouseEvent) => {
      const alvo = evento.target as Element | null;
      const link = alvo?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;

      let url: URL;
      try {
        url = new URL(link.href, window.location.href);
      } catch {
        return;
      }

      if (url.hostname === "wa.me" || url.hostname === "api.whatsapp.com") {
        trackEvent("Contact", { content_name: link.getAttribute("aria-label") || link.textContent?.trim() || "WhatsApp" });
        return;
      }

      if (ehLinkCadastro(url)) {
        link.href = comUtms(link.href);
      }
    };

    // Fase de captura: a URL é reescrita antes de o navegador seguir o link.
    document.addEventListener("click", aoClicar, true);
    document.addEventListener("auxclick", aoClicar, true);
    return () => {
      document.removeEventListener("click", aoClicar, true);
      document.removeEventListener("auxclick", aoClicar, true);
    };
  }, [site]);

  return null;
}
