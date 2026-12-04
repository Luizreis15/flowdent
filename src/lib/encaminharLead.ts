// Encaminha o lead para o endpoint do funil (VITE_LEAD_ENDPOINT). Fire-and-forget:
// nunca lança erro nem bloqueia o fluxo do usuário. Vazio = não envia.

export const LEAD_ENDPOINT: string = (import.meta.env.VITE_LEAD_ENDPOINT ?? "").trim();

export interface PayloadLead {
  produto: "flowdent";
  nome: string;
  whatsapp: string;
  email: string;
  empresa: string;
  cargo: string;
  campos_extras: Record<string, string>;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  pagina: string;
  fbp: string;
  fbc: string;
  consentimento_lgpd: true;
  event_id: string;
}

export function encaminharLead(payload: PayloadLead): void {
  if (!LEAD_ENDPOINT) return;
  try {
    void fetch(LEAD_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch((erro) => console.warn("Falha ao encaminhar lead:", erro));
  } catch (erro) {
    console.warn("Falha ao encaminhar lead:", erro);
  }
}
