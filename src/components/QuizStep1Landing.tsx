import React from 'react';
import { ASSETS } from '../config';
import { ArrowRight, CheckCircle2, Clock, Sparkles, Flame, ShieldCheck, Heart, TrendingUp } from 'lucide-react';
import { analytics } from '../utils/analytics';

interface QuizStep1LandingProps {
  onStartQuiz: () => void;
}

export const QuizStep1Landing: React.FC<QuizStep1LandingProps> = ({ onStartQuiz }) => {
  const handleStart = () => {
    analytics.track('quiz_start', { timestamp: new Date().toISOString() });
    onStartQuiz();
  };

  return (
    <div id="quiz-landing-container" className="w-full max-w-xl mx-auto px-4 py-6 sm:py-8 font-sans">
      {/* Top Floating Urgency Badge */}
      <div className="flex justify-center mb-4">
        <span id="quiz-badge-top" className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md animate-pulse">
          <Flame className="w-4 h-4 text-amber-200 fill-amber-200" />
          <span className="font-extrabold uppercase tracking-wider">Oportunidade Dia dos Pais • Quiz 1 Minuto</span>
        </span>
      </div>

      {/* Main Emotional Headline */}
      <h1 id="quiz-main-headline" className="text-2xl sm:text-3xl font-extrabold text-[#2B160F] text-center leading-snug mb-3 tracking-tight font-poppins">
        Transforme este Dia dos Pais no seu <span className="text-[#F05A28] underline decoration-amber-400 decoration-wavy decoration-2">Fim de Semana Mais Lucrativo</span> e venda até <span className="bg-[#2B160F] text-amber-300 px-2 py-0.5 rounded-lg shadow-xs">R$2.000</span>
      </h1>

      {/* Subheadline focused on emotional desire & zero complication */}
      <p id="quiz-subheadline" className="text-sm sm:text-base text-stone-700 text-center leading-relaxed mb-6 font-normal">
        Chega de ver outras doceiras recebendo PIX enquanto você fica de fora. Veja os <strong className="text-[#2B160F] font-bold">5 doces irresistíveis</strong> que vendem no impulso até para quem tem 0 seguidores!
      </p>

      {/* Product Image Card with modern glow & overlay */}
      <div className="relative mb-6 rounded-3xl overflow-hidden shadow-2xl border-2 border-amber-300/80 group">
        <img
          src={ASSETS.heroBox}
          alt="Caixa presenteável de doces artesanais irresistíveis para o Dia dos Pais"
          className="w-full h-60 sm:h-72 object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
          loading="eager"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2B160F] via-[#2B160F]/40 to-transparent flex flex-col justify-end p-5">
          <div className="flex items-center gap-2 text-amber-300 text-xs font-extrabold uppercase tracking-wider mb-1">
            <Heart className="w-4 h-4 fill-amber-300 text-amber-300 animate-bounce" />
            <span>Kits Presenteáveis de Alto Impulso</span>
          </div>
          <p className="text-white text-xs sm:text-sm font-semibold leading-snug drop-shadow-md">
            Doces artesanais simples com alto valor percebido que fazem qualquer cliente fechar o pedido na hora!
          </p>
        </div>
      </div>

      {/* Bullets box with warm cards */}
      <div id="quiz-bullets-box" className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-7">
        <div className="flex items-center gap-2.5 bg-white border border-amber-200/90 p-3 rounded-2xl text-stone-800 text-xs sm:text-sm font-bold shadow-xs hover:border-amber-400 transition-colors">
          <div className="w-7 h-7 rounded-xl bg-emerald-100 text-[#16865C] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
          </div>
          <span>100% Prático e Sem Erro</span>
        </div>
        <div className="flex items-center gap-2.5 bg-white border border-amber-200/90 p-3 rounded-2xl text-stone-800 text-xs sm:text-sm font-bold shadow-xs hover:border-amber-400 transition-colors">
          <div className="w-7 h-7 rounded-xl bg-orange-100 text-[#F05A28] flex items-center justify-center shrink-0">
            <TrendingUp className="w-4 h-4 stroke-[2.5]" />
          </div>
          <span>Ingredientes Baratos</span>
        </div>
        <div className="flex items-center gap-2.5 bg-white border border-amber-200/90 p-3 rounded-2xl text-stone-800 text-xs sm:text-sm font-bold shadow-xs hover:border-amber-400 transition-colors">
          <div className="w-7 h-7 rounded-xl bg-amber-100 text-[#D9893D] flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4 stroke-[2.5]" />
          </div>
          <span>Copys de WhatsApp</span>
        </div>
      </div>

      {/* Main Pulse Action CTA Button */}
      <div className="space-y-3 text-center">
        <button
          id="btn-quiz-start"
          onClick={handleStart}
          className="w-full py-4 px-6 bg-[#F05A28] hover:bg-[#d94c1f] text-white font-black text-base sm:text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2.5 transform active:scale-[0.98] cursor-pointer animate-pulse-glow"
        >
          <span className="font-poppins uppercase tracking-wide">QUERO MONTAR MEU PLANO DE VENDAS GRATUITO</span>
          <ArrowRight className="w-6 h-6 stroke-[3]" />
        </button>

        <p className="text-xs text-stone-600 flex items-center justify-center gap-1.5 font-medium">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Diagnóstico gratuito em 5 perguntas rápidas. Sem cadastro!</span>
        </p>
      </div>
    </div>
  );
};

