import { CheckCircle } from 'lucide-react';
import { OFERTA_LANCAMENTO as O } from '@/config/ofertaLancamento';

const ITENS = [
  'Agenda com confirmação pelo WhatsApp',
  'Prontuário e odontograma digitais',
  'Orçamentos, financeiro e caixa',
  'Lembretes automáticos para o paciente',
  'Migração dos seus dados sem custo',
];

export default function CadastroOfertaPainel() {
  return (
    <div className="flex flex-col justify-center px-12 text-white w-full">
      <p className="text-sm font-semibold opacity-90 mb-3">7 dias grátis, sem fidelidade</p>
      <h2 className="text-4xl font-bold leading-tight mb-6">
        A gestão da sua clínica num lugar só
      </h2>
      <ul className="space-y-3 mb-10">
        {ITENS.map((item) => (
          <li key={item} className="flex items-start gap-3 text-lg">
            <CheckCircle className="h-6 w-6 shrink-0 mt-0.5" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      {O.ativa && (
        <div className="rounded-xl bg-white/15 p-6">
          <p className="font-bold text-xl mb-1">Oferta de lançamento</p>
          <p className="opacity-90">
            As {O.vagas} primeiras clínicas que assinarem pagam {O.descontoPct}% a menos nas {O.mensalidades} primeiras
            mensalidades. Válido até {O.validaAte}.
          </p>
        </div>
      )}
    </div>
  );
}
