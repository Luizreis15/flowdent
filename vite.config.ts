import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// Meta de verificação de domínio do Facebook: só entra no HTML se VITE_FB_DOMAIN_VERIFICATION estiver definida.
function verificacaoDominioFacebook(codigo: string): Plugin {
  return {
      name: "facebook-domain-verification",
      transformIndexHtml() {
        if (!codigo) return [];
        return [{ tag: "meta", attrs: { name: "facebook-domain-verification", content: codigo }, injectTo: "head" }];
      },
    };
  }

  // https://vitejs.dev/config/
  export default defineConfig(({ mode }) => {
    const env = { ...loadEnv(mode, process.cwd(), "VITE_"), ...process.env };
    const codigoVerificacaoFb = (env.VITE_FB_DOMAIN_VERIFICATION ?? "").trim();

    return {
    server: {
      host: "::",
      port: 8080,
    },
    plugins: [react(), verificacaoDominioFacebook(codigoVerificacaoFb)],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    build: {
      rollupOptions: {
        output: {
          // Bibliotecas do carregamento inicial em pedaços próprios: cada um fica abaixo de 250 KB e o navegador
          // guarda em cache o que não muda entre deploys (antes tudo vinha num arquivo de ~740 KB).
          manualChunks(id) {
            // Ajudantes CommonJS do Rollup ficam no pedaço base (React); se caírem em outro
            // pedaço, nasce uma importação circular e a tela fica branca em produção.
            if (id.includes("commonjsHelpers")) return "vendor-react";
            if (!id.includes("node_modules")) return;
            if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return "vendor-react";
            if (/node_modules\/(react-router|react-router-dom|@remix-run)\//.test(id)) return "vendor-router";
            if (id.includes("node_modules/@supabase/")) return "vendor-supabase";
            if (/node_modules\/(@radix-ui|@floating-ui)\//.test(id)) return "vendor-radix";
            if (id.includes("node_modules/date-fns/")) return "vendor-date-fns";
            if (/node_modules\/(zod|@tanstack)\//.test(id)) return "vendor-dados";
            // Gráficos (Financeiro, Relatórios, ficha do paciente): biblioteca e dependências num só pedaço
            // (separados, os dois se importavam em círculo e quebravam o carregamento).
            if (/node_modules\/(recharts|react-smooth|recharts-scale|decimal\.js-light|lodash|d3-[a-z-]+|internmap|fast-equals|eventemitter3|victory-vendor)\//.test(id)) return "vendor-graficos";
          },
        },
      },
    },
  };
});
