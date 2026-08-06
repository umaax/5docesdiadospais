import React, { useEffect } from 'react';
import { QuizAnswers } from '../types';
import { PROFILE_RECOMMENDATIONS, MATH_SCENARIOS } from '../data/quizData';
import { ENABLE_REAL_TESTIMONIALS } from '../config';
import { Sparkles, ArrowDown, ExternalLink, Calculator, TrendingUp, ShieldCheck, CheckCircle } from 'lucide-react';
import { analytics } from '../utils/analytics';

interface QuizResultProps {
  answers: QuizAnswers;
  onScrollToOffer: () => void;
}

export const QuizResult: React.FC<QuizResultProps> = ({ answers, onScrollToOffer }) => {
  // Determine Profile
  let profileKey: 'A' | 'B' | 'C' = 'B';
  if (answers.experience === 'beginner' || answers.experience === 'baker_family' || answers.capacity === 'cap5') {
    profileKey = 'A';
  } else if (answers.experience === 'seller' && answers.capacity === 'cap20plus') {
    profileKey = 'C';
  } else {
    profileKey = 'B';
  }

  const profile = PROFILE_RECOMMENDATIONS[profileKey];
  const goalKey = answers.revenueGoal || 'r1000';
  const mathScenario = MATH_SCENARIOS[goalKey];

  useEffect(() => {
    analytics.track('result_view', { profile: profileKey, revenueGoal: goalKey });
  }, [profileKey, goalKey]);

  return (
    <div id="quiz-result-section" className="w-full max-w-xl mx-auto px-4 py-6 space-y-8 font-sans">
      {/* Profile Recommendation Card */}
      <div id="result-profile-card" className="bg-gradient-to-br from-amber-50 via-orange-50/70 to-amber-100/50 border-2 border-amber-300 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex items-center gap-2">
          <span className="px-3.5 py-1 rounded-full text-xs font-black bg-[#2B160F] text-amber-300 tracking-wider uppercase shadow-xs">
            {profile.badge}
          </span>
        </div>

        <h2 id="profile-title" className="text-xl sm:text-2xl font-extrabold text-[#2B160F] leading-snug font-poppins">
          {profile.title}
        </h2>

        <p className="text-sm text-stone-800 leading-relaxed font-normal">
          {profile.text}
        </p>

        <div className="bg-white/90 border border-amber-300/80 p-4 rounded-2xl flex items-start gap-3 shadow-xs">
          <CheckCircle className="w-5 h-5 text-[#16865C] shrink-0 mt-0.5 stroke-[2.5]" />
          <div>
            <span className="text-xs font-black text-amber-900 block uppercase tracking-wider">Sua estratégia de maior lucro:</span>
            <span className="text-xs sm:text-sm font-bold text-[#2B160F] font-poppins">{profile.recommendation}</span>
          </div>
        </div>
      </div>

      {/* Dynamic Mathematical Proof */}
      <div id="math-proof-card" className="bg-white border-2 border-amber-200/90 rounded-3xl p-6 shadow-md space-y-4">
        <div className="flex items-center gap-2 text-[#D9893D]">
          <Calculator className="w-5 h-5 text-[#F05A28]" />
          <h3 className="text-base sm:text-lg font-extrabold text-[#2B160F] font-poppins">
            Veja como colocar essa renda extra no seu bolso
          </h3>
        </div>

        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-300 p-4.5 rounded-2xl text-center space-y-2 shadow-2xs">
          <span className="text-xs font-extrabold text-stone-600 uppercase tracking-wider block font-poppins">
            {mathScenario.title}
          </span>
          <div className="text-2xl sm:text-3xl font-black text-[#F05A28] font-poppins">
            {mathScenario.description}
          </div>
        </div>

        <p className="text-[11px] text-stone-500 leading-normal italic text-center">
          *Estimativa baseada em vendas direta de kits presenteáveis no WhatsApp.
        </p>
      </div>

      {/* Opportunity Proof (CNDL/SPC 2026 Research Data) */}
      <div id="opportunity-proof-card" className="bg-gradient-to-br from-blue-50/80 to-indigo-50/60 border-2 border-blue-200/90 rounded-3xl p-6 shadow-md space-y-3">
        <div className="flex items-center gap-2 text-[#173B4D]">
          <TrendingUp className="w-5 h-5 text-indigo-700" />
          <h3 className="text-base sm:text-lg font-extrabold text-[#173B4D] font-poppins">
            Urgência Real: Milhões de clientes comprando na última hora!
          </h3>
        </div>

        <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-normal">
          Pesquisas comprovam que mais de 9 milhões de brasileiros deixam o presente do Dia dos Pais para a última hora. Quem tiver um catálogo de doces simples à pronta entrega vai <strong className="text-indigo-900 font-bold">esgotar todo o estoque em poucas horas</strong>!
        </p>

        <div className="pt-1 flex flex-wrap gap-2 text-[11px] text-blue-800 font-bold">
          <a
            href="https://cndl.org.br/varejosa/dia-dos-pais-93-milhoes-de-consumidores-devem-ir-as-compras-na-ultima-hora-apontam-cndl-spc-brasil/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:underline text-indigo-700"
          >
            <span>Dados CNDL/SPC Brasil (Demanda Explosiva)</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* 3-Step Method Section */}
      <div id="method-section" className="space-y-4">
        <h3 className="text-lg sm:text-xl font-extrabold text-[#2B160F] text-center font-poppins">
          Seu Passo a Passo de Impulso Direto ao Lucro
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-white border-2 border-amber-200/80 p-4.5 rounded-2xl shadow-xs space-y-2 hover:border-amber-400 transition-colors">
            <div className="w-8 h-8 bg-orange-100 text-[#F05A28] rounded-xl flex items-center justify-center font-black text-base font-poppins">
              1
            </div>
            <h4 className="font-extrabold text-stone-900 text-sm font-poppins">Faça Rápido</h4>
            <p className="text-xs text-stone-600 leading-relaxed font-medium">
              Receitas práticas de 5 doces sem complicação que não exigem batedeira cara.
            </p>
          </div>

          <div className="bg-white border-2 border-amber-200/80 p-4.5 rounded-2xl shadow-xs space-y-2 hover:border-amber-400 transition-colors">
            <div className="w-8 h-8 bg-orange-100 text-[#F05A28] rounded-xl flex items-center justify-center font-black text-base font-poppins">
              2
            </div>
            <h4 className="font-extrabold text-stone-900 text-sm font-poppins">Embale & Precifique</h4>
            <p className="text-xs text-stone-600 leading-relaxed font-medium">
              Kits de alto valor percebido com precificação de alto lucro já calculada.
            </p>
          </div>

          <div className="bg-white border-2 border-amber-200/80 p-4.5 rounded-2xl shadow-xs space-y-2 hover:border-amber-400 transition-colors">
            <div className="w-8 h-8 bg-orange-100 text-[#F05A28] rounded-xl flex items-center justify-center font-black text-base font-poppins">
              3
            </div>
            <h4 className="font-extrabold text-stone-900 text-sm font-poppins">Cobre no PIX</h4>
            <p className="text-xs text-stone-600 leading-relaxed font-medium">
              Dispare as copys prontas de WhatsApp para parentes e contatos e receba na hora.
            </p>
          </div>
        </div>

        {/* Visual Flow badge */}
        <div className="bg-[#2B160F] border border-amber-400 p-3.5 rounded-2xl text-center shadow-sm">
          <span className="text-xs font-black tracking-wider text-amber-300 font-poppins uppercase">
            RECEITA → EMBALAGEM → COPY WHATSAPP → PIX NO BOLSO
          </span>
        </div>
      </div>

      {/* Testimonials section (Gated by ENABLE_REAL_TESTIMONIALS constant) */}
      {ENABLE_REAL_TESTIMONIALS && (
        <div className="bg-white border border-stone-200 p-6 rounded-3xl space-y-4">
          <h3 className="font-extrabold text-[#2B160F] text-base font-poppins">Depoimentos Reais de Alunas</h3>
          <p className="text-xs text-stone-500">Resultados contextualizados sem promessa ou garantia de ganhos.</p>
        </div>
      )}

      {/* Button to Scroll to Offer */}
      <div className="pt-2 text-center space-y-3">
        <button
          id="btn-scroll-to-offer"
          onClick={onScrollToOffer}
          className="w-full py-4 px-6 bg-[#F05A28] hover:bg-[#d94c1f] text-white font-black text-base sm:text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2.5 cursor-pointer transform active:scale-[0.98] font-poppins uppercase tracking-wider animate-pulse-glow"
        >
          <span>DESBLOQUEAR OS 5 DOCES POR APENAS R$10</span>
          <ArrowDown className="w-6 h-6 animate-bounce stroke-[3]" />
        </button>

        <p className="text-xs text-stone-600 flex items-center justify-center gap-1.5 font-bold">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Acesso imediato no e-mail • Garantia Incondicional de 7 Dias</span>
        </p>
      </div>
    </div>
  );
};
