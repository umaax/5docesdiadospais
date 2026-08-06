import React from 'react';
import { QuizQuestionData } from '../data/quizData';
import { QuizAnswers } from '../types';
import { ASSETS } from '../config';
import { ArrowLeft, ArrowRight, Check, ShoppingBag, Clock, Heart, Sparkles, ChefHat, Calculator, Image, MessageCircle, AlertCircle, Coins, TrendingUp, Zap, CheckCircle2, Box, Boxes, PackageCheck, Rocket, HelpCircle, MessageSquare, Camera, Users, UserCheck, Star, MessageSquareCode, BadgeCheck } from 'lucide-react';
import { analytics } from '../utils/analytics';

interface QuizQuestionProps {
  question: QuizQuestionData;
  answers: QuizAnswers;
  totalQuestions: number;
  onAnswerSelect: (key: string, value: any) => void;
  onBack: () => void;
  onCompleteQuiz: () => void;
}

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  ShoppingBag,
  Clock,
  Heart,
  Sparkles,
  ChefHat,
  Calculator,
  Image,
  MessageCircle,
  AlertCircle,
  Coins,
  TrendingUp,
  Zap,
  CheckCircle2,
  Box,
  Boxes,
  PackageCheck,
  Rocket,
  HelpCircle,
  MessageSquare,
  Camera,
  Users,
  UserCheck,
};

export const QuizQuestion: React.FC<QuizQuestionProps> = ({
  question,
  answers,
  totalQuestions,
  onAnswerSelect,
  onBack,
  onCompleteQuiz,
}) => {
  const currentStep = question.id;
  const progressPercent = Math.round((currentStep / totalQuestions) * 100);

  const selectedValue = (answers as any)[question.key];
  const selectedMultiValues: string[] = answers.salesChannels || [];

  const handleOptionClick = (val: string) => {
    if (question.multiSelect) {
      let updated: string[];
      if (selectedMultiValues.includes(val as any)) {
        updated = selectedMultiValues.filter((v) => v !== val);
      } else {
        updated = [...selectedMultiValues, val as any];
      }
      onAnswerSelect(question.key, updated);
      analytics.track('quiz_answer', { questionId: question.id, key: question.key, value: updated });
    } else {
      onAnswerSelect(question.key, val);
      analytics.track('quiz_answer', { questionId: question.id, key: question.key, value: val });
    }
  };

  const isOptionSelected = (val: string) => {
    if (question.multiSelect) {
      return selectedMultiValues.includes(val as any);
    }
    return selectedValue === val;
  };

  return (
    <div id={`quiz-question-step-${question.id}`} className="w-full max-w-lg mx-auto px-4 py-4 sm:py-6 font-sans animate-fade-in">
      {/* Top Header: Back button & Progress */}
      <div className="flex items-center justify-between mb-4">
        <button
          id="btn-quiz-back"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-700 hover:text-[#2B160F] bg-white hover:bg-amber-100/60 border border-stone-200 px-3.5 py-1.5 rounded-xl transition-all shadow-2xs cursor-pointer active:scale-95"
        >
          <ArrowLeft className="w-4 h-4 text-orange-600" />
          <span>Voltar</span>
        </button>

        <span className="text-xs font-black text-[#D9893D] uppercase tracking-wider bg-amber-100/80 px-3 py-1 rounded-full border border-amber-300/60">
          ETAPA {question.id} DE {totalQuestions}
        </span>
      </div>

      {/* Progress Bar with Gradient Glow */}
      <div className="w-full bg-stone-200/80 h-2.5 rounded-full overflow-hidden mb-6 p-0.5 border border-amber-200/50">
        <div
          className="bg-gradient-to-r from-orange-500 to-amber-500 h-full transition-all duration-400 ease-out rounded-full shadow-xs"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Special Transition Screen Layout for Step 5 (Social Proof / Pre-Offer) */}
      {question.isTransition ? (
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-300 shadow-2xs">
              <BadgeCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Análise Concluída</span>
            </span>
            <h2 id={`quiz-question-title-${question.id}`} className="text-xl sm:text-2xl font-extrabold text-[#2B160F] leading-snug tracking-tight font-poppins">
              {question.title}
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-medium max-w-md mx-auto">
              {question.subtitle}
            </p>
          </div>

          {/* 3 Detailed Social Proof Testimonial Cards */}
          <div className="space-y-4">
            {/* Testimonial 1: Vanessa M. */}
            <div className="bg-white border-2 border-amber-300/80 rounded-2xl p-4 shadow-md space-y-3 relative overflow-hidden">
              <div className="flex items-start gap-3">
                <div className="relative shrink-0">
                  <img
                    src={ASSETS.vanessaAvatar}
                    alt="Vanessa M."
                    className="w-12 h-12 rounded-full object-cover border-2 border-amber-400 shadow-xs"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full"></span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-[#2B160F] font-poppins">Vanessa M.</h4>
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-[11px] font-semibold text-stone-500">Aluna do Método • São Paulo, SP</p>
                  <span className="inline-block mt-1 px-2.5 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-extrabold rounded-md border border-emerald-200">
                    ✓ R$ 1.640,00 Faturados no 1º Dia dos Pais
                  </span>
                </div>
              </div>

              <p className="text-xs text-stone-800 italic leading-relaxed font-medium bg-amber-50/50 p-3 rounded-xl border border-amber-200/60">
                “Fiz R$1.640 só divulgando o cardápio no WhatsApp pros meus contatos e vizinhos! Nem precisei de batedeira cara nem de seguidores no Instagram. As caixinhas presenteáveis esgotaram em menos de 24h.”
              </p>

              {/* Mockup Preview Area for Vanessa */}
              <div className="bg-stone-900 border border-stone-800 rounded-xl p-3 text-white space-y-2 shadow-inner">
                <div className="flex items-center justify-between text-[10px] font-mono text-emerald-400">
                  <span className="flex items-center gap-1">
                    <MessageSquareCode className="w-3 h-3" /> WhatsApp Pay • Comprovante
                  </span>
                  <span className="text-stone-400">Hoje, 14:22</span>
                </div>
                <div className="bg-stone-800/80 p-2 rounded-lg text-xs font-sans text-stone-200 flex items-center justify-between">
                  <span className="font-medium">💬 "Meninas, recebi 18 encomendinhas hoje de manhã!"</span>
                  <span className="text-emerald-400 font-bold shrink-0 text-[11px]">⚡ +R$1.640,00</span>
                </div>
              </div>
            </div>

            {/* Testimonial 2: Fernanda S. */}
            <div className="bg-white border-2 border-amber-300/80 rounded-2xl p-4 shadow-md space-y-3 relative overflow-hidden">
              <div className="flex items-start gap-3">
                <div className="relative shrink-0">
                  <img
                    src={ASSETS.fernandaAvatar}
                    alt="Fernanda S."
                    className="w-12 h-12 rounded-full object-cover border-2 border-amber-400 shadow-xs"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full"></span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-[#2B160F] font-poppins">Fernanda S.</h4>
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-[11px] font-semibold text-stone-500">Iniciante Sem Batedeira • Belo Horizonte, MG</p>
                  <span className="inline-block mt-1 px-2.5 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-extrabold rounded-md border border-emerald-200">
                    ✓ R$ 980,00 Extra no Fim de Semana
                  </span>
                </div>
              </div>

              <p className="text-xs text-stone-800 italic leading-relaxed font-medium bg-amber-50/50 p-3 rounded-xl border border-amber-200/60">
                “Nunca tinha vendido doces na minha vida. Segui o passo a passo das receitas de Brownies no Pote e a precificação exata do curso. Não sobrou nenhum brownie pro café da tarde!”
              </p>

              {/* Mockup Preview Area for Fernanda */}
              <div className="bg-stone-900 border border-stone-800 rounded-xl p-3 text-white space-y-2 shadow-inner">
                <div className="flex items-center justify-between text-[10px] font-mono text-emerald-400">
                  <span className="flex items-center gap-1">
                    <MessageSquareCode className="w-3 h-3" /> Notificação de Banco
                  </span>
                  <span className="text-stone-400">Ontem, 18:45</span>
                </div>
                <div className="bg-stone-800/80 p-2 rounded-lg text-xs font-sans text-stone-200 flex items-center justify-between">
                  <span className="font-medium">💬 "Clientes amaram as embalagens kraft presenteáveis!"</span>
                  <span className="text-emerald-400 font-bold shrink-0 text-[11px]">⚡ +R$980,00</span>
                </div>
              </div>
            </div>

            {/* Testimonial 3: Camila R. */}
            <div className="bg-white border-2 border-amber-300/80 rounded-2xl p-4 shadow-md space-y-3 relative overflow-hidden">
              <div className="flex items-start gap-3">
                <div className="relative shrink-0">
                  <img
                    src={ASSETS.socialProof3Avatar}
                    alt="Camila R."
                    className="w-12 h-12 rounded-full object-cover border-2 border-amber-400 shadow-xs"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full"></span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-[#2B160F] font-poppins">Camila R.</h4>
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-[11px] font-semibold text-stone-500">Mãe e Confeiteira • Curitiba, PR</p>
                  <span className="inline-block mt-1 px-2.5 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-extrabold rounded-md border border-emerald-200">
                    ✓ R$ 1.320,00 em Encomendas Garantidas
                  </span>
                </div>
              </div>

              <p className="text-xs text-stone-800 italic leading-relaxed font-medium bg-amber-50/50 p-3 rounded-xl border border-amber-200/60">
                “O modelo de mensagem pronta de WhatsApp é surreal. Enviei no grupo da família e das mães da escola e em 2 horas já tinha fechado 15 kits do Dia dos Pais com pagamento antecipado no PIX!”
              </p>

              {/* Mockup Preview Area for Camila */}
              <div className="bg-stone-900 border border-stone-800 rounded-xl p-3 text-white space-y-2 shadow-inner">
                <div className="flex items-center justify-between text-[10px] font-mono text-emerald-400">
                  <span className="flex items-center gap-1">
                    <MessageSquareCode className="w-3 h-3" /> PIX Recebido • Notificação
                  </span>
                  <span className="text-stone-400">Hoje, 10:15</span>
                </div>
                <div className="bg-stone-800/80 p-2 rounded-lg text-xs font-sans text-stone-200 flex items-center justify-between">
                  <span className="font-medium">💬 "15 Kits Degustação confirmados com sinal!"</span>
                  <span className="text-emerald-400 font-bold shrink-0 text-[11px]">⚡ +R$1.320,00</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action CTA Button to View Personalized Plan */}
          <div className="pt-2">
            <button
              id="btn-quiz-view-plan"
              onClick={onCompleteQuiz}
              className="w-full py-4 px-6 bg-[#F05A28] hover:bg-[#d94c1f] text-white font-black text-base sm:text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer font-poppins uppercase tracking-wider active:scale-[0.98] animate-pulse-glow"
            >
              <span>VER MEU PLANO PERSONALIZADO</span>
              <ArrowRight className="w-5 h-5 stroke-[3]" />
            </button>
          </div>
        </div>
      ) : (
        /* Regular Question Layout (Steps 1 to 4) */
        <>
          {/* Question Title in Poppins Bold */}
          <h2 id={`quiz-question-title-${question.id}`} className="text-xl sm:text-2xl font-extrabold text-[#2B160F] mb-2 leading-snug tracking-tight font-poppins">
            {question.title}
          </h2>

          {/* Optional Subtitle */}
          {question.subtitle && (
            <p className="text-xs sm:text-sm text-stone-600 mb-4 leading-relaxed font-medium">
              {question.subtitle}
            </p>
          )}

          {/* Options List with Vibrant Luxury Cards */}
          <div className="space-y-3 mb-6">
            {question.options.map((opt) => {
              const selected = isOptionSelected(opt.value);
              const IconComponent = opt.iconName ? ICON_MAP[opt.iconName] : null;

              return (
                <button
                  key={opt.value}
                  id={`quiz-option-${question.id}-${opt.value}`}
                  onClick={() => handleOptionClick(opt.value)}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer transform active:scale-[0.99] ${
                    selected
                      ? 'bg-gradient-to-r from-amber-50 to-orange-50/80 border-[#F05A28] shadow-md ring-2 ring-[#F05A28]/20'
                      : 'bg-white border-stone-200/90 hover:border-amber-400 hover:bg-amber-50/20 shadow-xs'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    {IconComponent && (
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          selected
                            ? 'bg-[#F05A28] text-white shadow-xs'
                            : 'bg-amber-100/80 text-[#2B160F] border border-amber-200'
                        }`}
                      >
                        <IconComponent className="w-5 h-5" />
                      </div>
                    )}
                    <span className={`text-sm sm:text-base font-bold font-poppins ${selected ? 'text-[#2B160F]' : 'text-stone-800'}`}>
                      {opt.label}
                    </span>
                  </div>

                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                      selected
                        ? 'bg-[#F05A28] border-[#F05A28] text-white shadow-xs scale-105'
                        : 'border-stone-300 bg-white'
                    }`}
                  >
                    {selected && <Check className="w-4 h-4 stroke-[3]" />}
                  </div>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

