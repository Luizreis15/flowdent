import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Play } from 'lucide-react';
import heroImage from '@/assets/flowdent-hero.jpg';
import { OFERTA_LANCAMENTO } from '@/config/ofertaLancamento';

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-[75vh] flex items-center pt-24 pb-6 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--flow-turquoise)/0.05)] via-white to-[hsl(var(--health-mint)/0.05)] -z-10"></div>
      
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-[hsl(var(--flow-turquoise)/0.2)] to-[hsl(var(--health-mint)/0.2)] rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-br from-[hsl(var(--flowdent-blue)/0.1)] to-[hsl(var(--flow-turquoise)/0.1)] rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[hsl(var(--slate-gray))] leading-tight"
            >
              O Software que <span className="text-[hsl(var(--flowdent-blue))]">Liberta</span> seu Tempo
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xl text-[hsl(var(--silver-cloud))] leading-relaxed"
            >
              Sabemos que gerenciar uma clínica vai muito além dos atendimentos. 
              O Flowdent foi criado para ser diferente: uma plataforma intuitiva 
              que organiza sua gestão para que você possa focar no que realmente 
              importa: <span className="font-semibold text-[hsl(var(--flowdent-blue))]">seus pacientes</span>.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button 
                size="lg"
                asChild
                className="bg-[hsl(var(--flowdent-blue))] text-white hover:bg-[hsl(var(--flow-turquoise))] transition-all duration-300 text-lg px-8 py-6 shadow-lg hover:shadow-xl"
              >
                <a href="https://app.flowdent.com.br/cadastro">
                  Comece Agora!
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              
              <Button 
                size="lg"
                variant="outline"
                asChild
                className="border-2 border-[hsl(var(--flow-turquoise))] text-[hsl(var(--flow-turquoise))] hover:bg-[hsl(var(--flow-turquoise))] hover:text-white transition-all duration-300 text-lg px-8 py-6"
              >
                <a href="https://wa.me/5511915519060?text=Ol%C3%A1!%20Quero%20uma%20demonstra%C3%A7%C3%A3o%20do%20Flowdent." target="_blank" rel="noopener noreferrer">
                  <Play className="mr-2 h-5 w-5" />
                  Agendar Demonstração
                </a>
              </Button>
            </motion.div>

            {/* Trust Badge */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-[hsl(var(--silver-cloud))] text-sm"
            >
              Sem contrato de fidelidade. Cancele quando quiser. 💙
            </motion.p>

            {/* Oferta de lançamento */}
            {OFERTA_LANCAMENTO.ativa && (
              <motion.a
                href="#lancamento"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="inline-flex items-center gap-2 mt-2 rounded-full bg-[hsl(var(--flowdent-blue)/0.08)] px-4 py-2 text-sm font-semibold text-[hsl(var(--flowdent-blue))]"
              >
                Lançamento: {OFERTA_LANCAMENTO.descontoPct}% off nas {OFERTA_LANCAMENTO.mensalidades} primeiras mensalidades para as {OFERTA_LANCAMENTO.vagas} primeiras clínicas
              </motion.a>
            )}
          </motion.div>

          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative">
              <img
                src={heroImage}
                alt="Flowdent Dashboard Interface"
                className="w-full rounded-2xl shadow-2xl"
              />
              {/* Floating Element */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 border border-[hsl(var(--cloud-white))]"
              >
                <p className="text-sm font-semibold text-[hsl(var(--slate-gray))]">
                  📅 Agenda inteligente
                </p>
                <p className="text-xs text-[hsl(var(--silver-cloud))]">
                  Confirmação automática pelo WhatsApp
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
