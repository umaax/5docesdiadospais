import React, { useEffect, useState } from 'react';
import { RECIPES_LIST } from '../data/quizData';
import { ASSETS, DEFAULT_PREMIUM_CHECKOUT_URL } from '../config';
import { CheckCircle2, ShieldCheck, Zap, Lock, ArrowRight, Sparkles, BookOpen, Award, Check, HeartHandshake, ChevronDown, HelpCircle } from 'lucide-react';
import { appendUtmsToUrl } from '../utils/storage';
import { analytics } from '../utils/analytics';

interface OfferSectionProps {
  checkoutUrl: string;
  premiumCheckoutUrl?: string;
}

export const OfferSection: React.FC<OfferSectionProps> = ({ checkoutUrl, premiumCheckoutUrl = DEFAULT_PREMIUM_CHECKOUT_URL }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    analytics.track('offer_view', { price: 10, currency: 'BRL' });
  }, []);

  const handleCheckoutClick = (price: number = 27, planTier: string = 'vip') => {
    const targetBaseUrl = planTier === 'vip' ? (premiumCheckoutUrl || DEFAULT_PREMIUM_CHECKOUT_URL) : checkoutUrl;
    const finalUrl = appendUtmsToUrl(targetBaseUrl);
    analytics.track('checkout_click', { checkoutUrl: finalUrl, price, planTier });
    window.location.href = finalUrl;
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const OBJECTION_HIGHLIGHTS = [
    {
      question: 'Preciso ter batedeira ou utensílios caros de confeitaria?',
      answer: 'Não! Todas as 5 receitas foram formuladas para preparo 100% manual com tigela e espátula simples. Você usa o que já tem na sua cozinha.',
      bullets: [
        'Sem investimentos em equipamentos caros',
        'Preparo rápido sem complicação ou sujeira'
      ]
    },
    {
      question: 'E se eu nunca tiver vendido doces ou não souber divulgar?',
      answer: 'Você recebe scripts prontos palavra por palavra para enviar no WhatsApp e Stories. É só copiar, colar e receber os comprovantes de PIX.',
      bullets: [
        'Copys testadas de alta conversão no WhatsApp',
        'Fotos profissionais inclusas para postar na hora'
      ]
    },
    {
      question: 'Qual é a margem de lucro real dessas receitas?',
      answer: 'A margem de lucro média varia de 150% a 300% por caixinha presenteável. Com apenas 2 caixas vendidas você já recupera todo seu investimento!',
      bullets: [
        'Custo baixo por unidade e alto valor percebido',
        'Preço de venda sugerido para lucro máximo'
      ]
    },
    {
      question: 'Como e quando recebo meu acesso ao material?',
      answer: 'O acesso é imediato! Assim que o pagamento (seja do Plano Básico R$10 ou do Plano VIP R$27) for confirmado, você recebe o link completo direto no seu e-mail e WhatsApp.',
      bullets: [
        'Download instantâneo no celular ou computador',
        'Acesso vitalício para consultar quando quiser'
      ]
    }
  ];

  return (
    <section id="offer-sales-section" className="bg-[#2B160F] text-amber-50 py-12 px-4 border-t-4 border-orange-500 shadow-2xl font-sans">
      <div className="max-w-3xl mx-auto space-y-10">
        
        {/* Top Header & Urgency Badge */}
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <span id="badge-acesso-imediato" className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black tracking-wider bg-gradient-to-r from-orange-500 to-amber-500 text-white uppercase shadow-lg animate-pulse">
              <Zap className="w-4 h-4 text-amber-200 fill-amber-200" />
              <span>OFERTA DE DIA DOS PAIS • ACESSO IMEDIATO</span>
            </span>
          </div>

          <h2 id="offer-headline" className="text-2xl sm:text-4xl font-black text-white leading-tight font-poppins">
            Coloque dinheiro no bolso neste Dia dos Pais vendendo estes <span className="text-orange-400 underline decoration-amber-400 decoration-wavy decoration-2">5 doces irresistíveis</span> e venda até <span className="text-amber-300">R$2.000!</span>
          </h2>

          <p id="offer-subheadline" className="text-sm sm:text-base text-amber-200/95 max-w-xl mx-auto font-normal leading-relaxed">
            Pegue o passo a passo completo, copys de WhatsApp de alta conversão, custos exatos e fotos prontas para colocar seus clientes pedindo PIX agora mesmo!
          </p>
        </div>

        {/* 5 Receitas Preview Showcase */}
        <div className="bg-[#1e0e0a] border-2 border-amber-900/80 rounded-3xl p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-amber-900/60 pb-3">
            <h3 className="text-base sm:text-lg font-extrabold text-amber-200 flex items-center gap-2 font-poppins">
              <BookOpen className="w-5 h-5 text-orange-400" />
              <span>O Cardápio Campeão que Vende no Impulso:</span>
            </h3>
            <span className="text-xs font-black text-orange-400 bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/30 uppercase tracking-wider font-poppins">
              5 Doces Lucrativos
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {RECIPES_LIST.map((recipe, idx) => {
              const imgUrl = recipe.imageKey ? ASSETS[recipe.imageKey as keyof typeof ASSETS] : undefined;
              return (
                <div key={idx} className="bg-[#26130d] border border-amber-900/60 p-3.5 rounded-2xl flex items-center gap-3.5 hover:border-amber-500/40 transition-colors shadow-xs">
                  {imgUrl && (
                    <img
                      src={imgUrl}
                      alt={recipe.title}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0 border-2 border-amber-700/60 shadow-md"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-md bg-orange-500/20 text-orange-400 flex items-center justify-center font-black text-xs shrink-0 font-poppins border border-orange-500/30">
                        {idx + 1}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold text-white leading-snug font-poppins truncate">{recipe.title}</h4>
                    </div>
                    <p className="text-[11px] text-amber-200/80 leading-normal line-clamp-2">{recipe.desc}</p>
                    <div className="flex items-center gap-2 pt-0.5 text-[11px] font-mono">
                      <span className="text-amber-300/80">Custo: <strong className="text-amber-100">{recipe.cost}</strong></span>
                      <span className="text-orange-400 font-bold">• Venda: {recipe.suggestedPrice}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* O que você recebe checklist */}
        <div className="bg-[#1e0e0a] border-2 border-amber-900/80 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h3 className="text-lg sm:text-xl font-extrabold text-amber-100 border-b border-amber-900/60 pb-3 flex items-center gap-2 font-poppins">
            <Sparkles className="w-5 h-5 text-orange-400" />
            <span>Tudo o que você aprende e recebe imediatamente no seu acesso:</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              '5 receitas simples de doces sem complicação',
              'Calculadora de custos e margem de lucro',
              'Sugestão de preços para faturar alto',
              'Kits presenteáveis prontas para vender',
              'Fotos de divulgação em alta qualidade',
              'Copys prontas para disparar no WhatsApp',
              'Estratégia para vender sem seguidores',
              'Garantia incondicional de 7 dias',
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3 bg-[#26130d] border border-amber-900/50 p-3 rounded-xl">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 stroke-[2.5]" />
                <span className="text-xs sm:text-sm font-bold text-amber-100 font-poppins">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Choose Your Plan Section / Plan Cards Comparison */}
        <div id="checkout-pricing-box" className="space-y-6 pt-2">
          <div className="text-center space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs font-black uppercase tracking-wider font-poppins shadow-md">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>ESCOLHA O SEU PLANO DE ACESSO</span>
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white font-poppins">
              Selecione a Opção Ideal Para Você
            </h3>
            <p className="text-xs sm:text-sm text-amber-200/90 max-w-lg mx-auto font-medium">
              Recomendamos o <strong className="text-amber-300 font-bold">Plano VIP Completo por apenas R$27</strong> para garantir todos os bônus de embalagens, scripts e faturar muito mais!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* PLANO BÁSICO - R$10 */}
            <div className="bg-[#1e0e0a] border-2 border-amber-900/80 rounded-3xl p-6 flex flex-col justify-between space-y-6 shadow-xl relative overflow-hidden">
              <div className="space-y-4">
                <div className="border-b border-amber-900/60 pb-3">
                  <span className="text-xs font-black text-amber-400/80 uppercase tracking-wider font-poppins">OPÇÃO SIMPLES</span>
                  <h4 className="text-xl font-black text-white font-poppins mt-0.5">Plano Básico</h4>
                  <p className="text-xs text-amber-200/70 mt-1">O essencial para aprender as 5 receitas e dar os primeiros passos.</p>
                </div>

                <div className="space-y-1">
                  <span className="text-[11px] text-amber-400/70 font-semibold uppercase">Investimento único</span>
                  <div className="text-4xl font-black text-white font-poppins flex items-baseline gap-1">
                    <span className="text-lg text-amber-400">R$</span>
                    <span>10</span>
                    <span className="text-sm text-amber-300/80 font-normal">,00</span>
                  </div>
                </div>

                <div className="space-y-2.5 pt-2 text-xs">
                  <div className="flex items-start gap-2.5 text-amber-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Guia Digital com as 5 Receitas Campeãs de Vendas</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-amber-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Calculadora Simples de Custos & Ingredientes</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-amber-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Fotos Profissionais das Caixinhas para Divulgação</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-amber-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Tabela com Preços Sugeridos de Venda</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-amber-100/50 line-through">
                    <span className="w-4 h-4 rounded-full bg-stone-800 text-stone-500 flex items-center justify-center shrink-0 font-bold text-[10px] mt-0.5">✕</span>
                    <span>Sem Pack de Etiquetas & Tags Imprimíveis</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-amber-100/50 line-through">
                    <span className="w-4 h-4 rounded-full bg-stone-800 text-stone-500 flex items-center justify-center shrink-0 font-bold text-[10px] mt-0.5">✕</span>
                    <span>Sem Script Secreto de Vendas no WhatsApp</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-amber-100/50 line-through">
                    <span className="w-4 h-4 rounded-full bg-stone-800 text-stone-500 flex items-center justify-center shrink-0 font-bold text-[10px] mt-0.5">✕</span>
                    <span>Sem Minicurso em Vídeo de Precificação & PIX</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleCheckoutClick(10, 'basic')}
                className="w-full py-3.5 px-4 bg-amber-950 hover:bg-amber-900 border-2 border-amber-700/60 text-amber-200 font-extrabold text-xs sm:text-sm rounded-2xl transition-all flex items-center justify-center gap-2 cursor-pointer font-poppins uppercase tracking-wider"
              >
                <span>QUERO O PLANO BÁSICO POR R$10</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* PLANO VIP COMPLETO - R$27 (SUPER DESTACADO) */}
            <div className="bg-gradient-to-b from-[#472014] via-[#38180E] to-[#271008] border-3 border-amber-400 rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-6 shadow-2xl relative overflow-hidden ring-4 ring-orange-500/40 transform md:-translate-y-2">
              
              {/* Badge Top Banner */}
              <div className="absolute top-0 right-0 bg-gradient-to-l from-orange-500 via-amber-500 to-amber-400 text-stone-950 font-black text-[10px] sm:text-[11px] uppercase px-4 py-1.5 rounded-bl-2xl shadow-lg tracking-wider flex items-center gap-1 font-poppins">
                <Zap className="w-3.5 h-3.5 fill-stone-950" />
                <span>89% DAS ALUNAS ESCOLHEM ESTE</span>
              </div>

              <div className="space-y-4 pt-3">
                <div className="border-b border-amber-700/60 pb-3">
                  <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[10px] font-black uppercase tracking-wider mb-1">
                    ★ MAIS POPULAR & RECOMENDADO
                  </div>
                  <h4 className="text-2xl font-black text-amber-200 font-poppins flex items-center gap-2">
                    Plano VIP Completo
                    <span className="text-[10px] bg-emerald-500 text-stone-950 font-black px-2 py-0.5 rounded-full font-sans">
                      O MAIS COMPLETO
                    </span>
                  </h4>
                  <p className="text-xs text-amber-100/90 mt-1 font-medium">O mapa definitivo para faturar muito mais com embalagens marcantes, mensagens prontas e bônus em vídeo.</p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="line-through text-amber-300/50 font-medium">De R$ 158,00</span>
                    <span className="bg-emerald-500 text-stone-950 text-[10px] font-black px-2 py-0.5 rounded-md uppercase">Economize 83%</span>
                  </div>
                  <div className="text-5xl font-black text-white font-poppins flex items-baseline gap-1">
                    <span className="text-2xl text-orange-400 font-bold">R$</span>
                    <span className="text-amber-200">27</span>
                    <span className="text-sm text-amber-300 font-normal">,00</span>
                  </div>
                  <p className="text-[11px] text-amber-200/90 font-medium">Pagamento único • Sem mensalidades ou cobranças extras</p>
                </div>

                {/* Benefits & 3 Exclusive Bonuses */}
                <div className="space-y-3 pt-2 text-xs">
                  <div className="flex items-start gap-2.5 text-white font-bold bg-amber-900/40 p-2.5 rounded-xl border border-amber-700/50">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 stroke-[2.5]" />
                    <span>TUDO DO PLANO BÁSICO (5 Receitas + Fotos + Preços)</span>
                  </div>

                  {/* 3 Exclusive Bonuses Highlight Box */}
                  <div className="bg-[#2B1109] border-2 border-amber-500/70 p-3.5 rounded-2xl space-y-2.5 shadow-inner">
                    <div className="flex items-center justify-between text-amber-300 font-black text-[11px] uppercase tracking-wider font-poppins border-b border-amber-800/80 pb-1.5">
                      <span className="flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-amber-400" />
                        3 BÔNUS EXCLUSIVOS VIP INCLUSOS:
                      </span>
                      <span className="text-emerald-400 font-extrabold">R$131 GRÁTIS</span>
                    </div>

                    <div className="space-y-2 text-[11px]">
                      <div className="flex items-start gap-2 text-amber-100">
                        <span className="shrink-0 text-base">🎁</span>
                        <div>
                          <strong className="text-amber-300 font-bold block">Bônus #1: Pack de Etiquetas & Tags Imprimíveis "Dia dos Pais"</strong>
                          <span className="text-amber-200/80">Arquivos em PDF pronto para imprimir com artes lindas que valorizam sua caixa em até 300%.</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-2 text-amber-100">
                        <span className="shrink-0 text-base">🎁</span>
                        <div>
                          <strong className="text-amber-300 font-bold block">Bônus #2: Script Secreto de Vendas no WhatsApp & Instagram</strong>
                          <span className="text-amber-200/80">Copys prontas de abordagem direta para grupos e Stories que geram encomendas no mesmo dia.</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-2 text-amber-100">
                        <span className="shrink-0 text-base">🎁</span>
                        <div>
                          <strong className="text-amber-300 font-bold block">Bônus #3: Minicurso "Precificação sem Erro & Vendas no PIX"</strong>
                          <span className="text-amber-200/80">Aulas rápidas ensinando a calcular lucro exato e receber pagamentos 100% adiantados.</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Extra perks */}
                  <div className="space-y-1.5 text-amber-100 font-medium">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>🌟 <strong>Bônus Extra:</strong> Guia de Validade & Conservação Estendida</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>⚡ <strong>Acesso Vitalício</strong> + Atualizações Comemorativas</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>💬 <strong>Suporte VIP Prioritário</strong> no WhatsApp</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  id="btn-vip-checkout"
                  onClick={() => handleCheckoutClick(27, 'vip')}
                  className="w-full py-4 px-5 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 hover:from-orange-600 hover:to-amber-600 text-stone-950 font-black text-base sm:text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2.5 transform active:scale-[0.98] cursor-pointer font-poppins uppercase tracking-wider animate-pulse-glow"
                >
                  <span>QUERO O PLANO VIP COMPLETO • R$27</span>
                  <ArrowRight className="w-5 h-5 stroke-[3]" />
                </button>
                <div className="flex flex-wrap items-center justify-center gap-3 text-[10px] text-amber-200/90 font-bold pt-1">
                  <span className="flex items-center gap-1">
                    <Lock className="w-3 h-3 text-amber-300" /> Acesso Imediato
                  </span>
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-blue-400" /> Compra 100% Segura
                  </span>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Objection Breakers Accordion (FAQ Sanfona) */}
        <div className="space-y-5 pt-2">
          <div className="text-center space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-1 font-poppins">
              <HelpCircle className="w-4 h-4 text-orange-400" />
              <span>Perguntas Frequentes (FAQ)</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-[#FFD166] font-poppins tracking-tight">
              Ainda tem dúvidas? Veja por que é uma decisão óbvia:
            </h3>
            <p className="text-xs sm:text-sm text-amber-200/80 font-medium max-w-lg mx-auto">
              Clique nas perguntas abaixo para abrir e tirar todas as suas dúvidas antes de garantir sua vaga.
            </p>
          </div>

          <div className="space-y-3 max-w-2xl mx-auto">
            {OBJECTION_HIGHLIGHTS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className={`bg-[#1e0e0a] border-2 rounded-2xl transition-all duration-300 overflow-hidden shadow-md ${
                    isOpen ? 'border-orange-500/80 bg-[#25120d]' : 'border-amber-900/70 hover:border-amber-500/40'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-3 cursor-pointer select-none font-poppins focus:outline-hidden"
                  >
                    <span className="font-extrabold text-orange-400 text-sm sm:text-base leading-snug">
                      {item.question}
                    </span>
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? 'bg-orange-500/20 text-orange-400 rotate-180' : 'bg-amber-900/40 text-amber-300'
                    }`}>
                      <ChevronDown className="w-5 h-5 stroke-[2.5]" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-5 sm:px-5 space-y-3 text-xs sm:text-sm text-amber-100/90 border-t border-amber-900/50 pt-3.5 animate-fade-in">
                      <p className="leading-relaxed font-normal">
                        {item.answer}
                      </p>
                      
                      {/* Persuasive Bullet Points */}
                      <div className="space-y-2 pt-1">
                        {item.bullets.map((b, bIdx) => (
                          <div key={bIdx} className="flex items-center gap-2 text-xs text-emerald-300 font-semibold bg-[#180b08] p-2.5 rounded-xl border border-amber-900/40">
                            <Check className="w-4 h-4 text-emerald-400 shrink-0 stroke-[3]" />
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 7-Day Inconditional Guarantee Section */}
        <div className="bg-gradient-to-r from-[#24110b] via-[#2E150D] to-[#24110b] border-2 border-amber-500/60 rounded-3xl p-6 sm:p-8 shadow-xl text-center space-y-4 relative overflow-hidden">
          <div className="w-16 h-16 bg-amber-500/10 border-2 border-amber-400/80 text-amber-400 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
            <Award className="w-9 h-9 text-amber-300" />
          </div>

          <div className="space-y-1.5 max-w-xl mx-auto">
            <div className="flex items-center justify-center gap-2 text-emerald-400 text-xs font-black uppercase tracking-wider font-poppins">
              <HeartHandshake className="w-4 h-4" />
              <span>GARANTIA DE SATISFAÇÃO TOTAL</span>
            </div>
            <h4 className="text-xl sm:text-2xl font-black text-white font-poppins">
              Garantia Incondicional de 7 Dias • Risco Zero!
            </h4>
            <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed font-normal">
              Teste o método por 7 dias inteiros. Se você abrir o material, ver as receitas e achar que não vale cada centavo dos seus R$10, basta enviar um único e-mail ou mensagem no suporte e devolvemos <strong className="text-amber-300">100% do seu dinheiro</strong>. Sem perguntas e sem burocracia. O risco é totalmente nosso!
            </p>
          </div>

          <div className="pt-2">
            <button
              onClick={handleCheckoutClick}
              className="py-3.5 px-6 bg-[#F05A28] hover:bg-[#d94c1f] text-white font-extrabold text-sm sm:text-base rounded-xl shadow-lg transition-all inline-flex items-center gap-2 cursor-pointer font-poppins uppercase tracking-wider"
            >
              <span>GARANTIR MINHA VAGA COM GARANTIA DE 7 DIAS</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

