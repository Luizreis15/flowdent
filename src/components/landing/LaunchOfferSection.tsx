import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { OFERTA_LANCAMENTO as O, precoLancamento } from '@/config/ofertaLancamento';

const PLANOS = [
  { nome: 'Solo', preco: '89,90' },
  { nome: 'Crescimento', preco: '134,90' },
  { nome: 'Premium', preco: '179,90' },
];

export default function LaunchOfferSection() {
  if (!O.ativa) return null;
  return (
    <section id="lancamento" className="py-12 bg-[hsl(var(--flowdent-blue))] text-white">
      <div className="container mx-auto px-4 max-w-5xl">
        <p className="text-sm font-semibold opacity-90 mb-2">Oferta de lançamento</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-3">
          As {O.vagas} primeiras clínicas pagam metade nas {O.mensalidades} primeiras mensalidades
        </h2>
        <p className="text-lg opacity-90 mb-8 max-w-3xl">
          Teste 7 dias grátis. Se assinar, as {O.mensalidades} primeiras mensalidades saem com {O.descontoPct}% de desconto;
          depois, o preço normal do plano. Sem fidelidade. Válido até {O.validaAte} ou até completar {O.vagas} clínicas.
        </p>
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {PLANOS.map((p) => (
            <div key={p.nome} className="bg-white/10 rounded-xl p-5">
              <p className="font-semibold">{p.nome}</p>
              <p className="text-sm line-through opacity-75">R$ {p.preco}/mês</p>
              <p className="text-3xl font-bold whitespace-nowrap">R$ {precoLancamento(p.preco)}</p>
              <p className="text-sm opacity-90">por mês nos {O.mensalidades} primeiros meses</p>
            </div>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button asChild size="lg" className="bg-white text-[hsl(var(--flowdent-blue))] hover:bg-white/90 text-lg px-8 py-6">
            <a href="https://app.flowdent.com.br/cadastro">
              Garantir minha vaga
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-2 border-white bg-transparent text-white hover:bg-white/10 hover:text-white text-lg px-8 py-6">
            <Link to="/precos">Comparar os planos</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
