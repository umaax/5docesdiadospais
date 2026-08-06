import React, { useEffect } from 'react';
import { OBJECTION_CARDS, RECIPES_LIST } from '../data/quizData';
import { ASSETS } from '../config';
import { CheckCircle2, ShieldCheck, Zap, Lock, ArrowRight, Sparkles, MessageCircle, DollarSign, BookOpen } from 'lucide-react';
import { appendUtmsToUrl } from '../utils/storage';
import { analytics } from '../utils/analytics';

interface OfferSectionProps {
  checkoutUrl: string;
}

export const OfferSection: React.FC<OfferSectionProps> = ({ checkoutUrl }) => {
  useEffect(() => {
    analytics.track('offer_view', { price: 10, currency: 'BRL' });
  }, []);

  const handleCheckoutClick = () => {
    const finalUrl = appendUtmsToUrl(checkoutUrl);
    analytics.track('checkout_click', { checkoutUrl: finalUrl, price: 10 });
    window.location.href = finalUrl;
  };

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
            <span>Tudo o que você recebe imediatamente por APENAS R$10:</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              '5 receitas simples sem complicação',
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

        {/* Objection Breakers (4 Cards) */}
        <div className="space-y-4">
          <h3 className="text-lg font-extrabold text-center text-amber-200 font-poppins">
            Ainda tem dúvidas? Veja por que é uma decisão óbvia:
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {OBJECTION_CARDS.map((item, idx) => (
              <div key={idx} className="bg-[#1e0e0a] border border-amber-900/60 p-4.5 rounded-2xl space-y-2">
                <h4 className="font-extrabold text-orange-400 text-sm sm:text-base font-poppins">{item.question}</h4>
                <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed font-normal">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Price Tag & Main CTA Box */}
        <div id="checkout-pricing-box" className="bg-gradient-to-b from-[#381c13] via-[#2D160F] to-[#26130d] border-2 border-orange-500 rounded-3xl p-6 sm:p-8 text-center space-y-5 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-gradient-to-l from-orange-500 to-amber-500 text-white font-black text-[10px] uppercase px-4 py-1.5 rounded-bl-xl shadow-md tracking-wider">
            LOTE PROMOCIONAL • VAGAS LIMITADAS
          </div>

          <div className="space-y-1.5 pt-2">
            <span className="text-xs uppercase font-extrabold tracking-widest text-amber-300 font-poppins">
              Acesso Digital Completo por Apenas
            </span>
            <div className="text-5xl sm:text-6xl font-black text-white flex items-center justify-center gap-1 font-poppins">
              <span className="text-2xl text-orange-400 font-bold">R$</span>
              <span>10</span>
              <span className="text-xs text-amber-300 font-normal self-end mb-2">,00</span>
            </div>
            <p className="text-xs text-amber-200/80 font-medium">Menos do que o valor de um cafezinho na rua!</p>
          </div>

          <button
            id="btn-main-checkout"
            onClick={handleCheckoutClick}
            className="w-full py-4.5 px-6 bg-[#F05A28] hover:bg-[#d94c1f] text-white font-black text-lg sm:text-xl rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-3 transform active:scale-[0.98] cursor-pointer font-poppins uppercase tracking-wider animate-pulse-glow"
          >
            <span>QUERO MEU ACESSO AGORA POR R$10</span>
            <ArrowRight className="w-6 h-6 stroke-[3]" />
          </button>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-amber-200/95 font-bold pt-1">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 stroke-[2.5]" /> Pagamento único sem mensalidades
            </span>
            <span className="flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-amber-300" /> Acesso imediato no e-mail
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-blue-400" /> Compra 100% Segura
            </span>
          </div>

          {/* Legal Disclaimer as requested */}
          <p className="text-[11px] text-amber-300/60 leading-normal max-w-xl mx-auto pt-3 border-t border-amber-900/50">
            A meta de até R$2.000 representa faturamento bruto possível em cenários de venda apresentados no material. Não há garantia de faturamento ou lucro. Os resultados dependem de preço, demanda, capacidade, custos e execução.
          </p>
        </div>

      </div>
    </section>
  );
};
