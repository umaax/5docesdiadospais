import React from 'react';
import { Lightbulb, ArrowRight, Flame } from 'lucide-react';

interface AwarenessModalProps {
  onContinue: () => void;
}

export const AwarenessModal: React.FC<AwarenessModalProps> = ({ onContinue }) => {
  return (
    <div id="awareness-consciousness-container" className="w-full max-w-lg mx-auto px-4 py-8 font-sans">
      <div className="bg-gradient-to-br from-amber-50 via-orange-50/60 to-amber-100/50 border-2 border-amber-300/90 rounded-3xl p-6 sm:p-8 shadow-2xl text-center space-y-4">
        <div className="w-16 h-16 bg-[#F05A28] text-white rounded-2xl mx-auto flex items-center justify-center shadow-lg transform -rotate-2">
          <Lightbulb className="w-8 h-8 text-amber-200" />
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-amber-200 text-[#2B160F] tracking-wider uppercase">
          <Flame className="w-3.5 h-3.5 text-orange-600 fill-orange-600" />
          Segredo de Vendas Revelado
        </span>

        <h3 id="awareness-title" className="text-xl sm:text-2xl font-extrabold text-[#2B160F] leading-snug font-poppins">
          Sabe por que a maioria perde dinheiro nas datas comemorativas?
        </h3>

        <p id="awareness-text" className="text-sm sm:text-base text-stone-800 leading-relaxed font-normal">
          Elas perdem dias tentando adivinhar receitas e preços! As doceiras que colocam <strong className="text-[#F05A28] font-bold">dinheiro no bolso de verdade</strong> no Dia dos Pais usam <strong className="text-[#2B160F] font-bold">5 doces irresistíveis</strong> com ofertas prontas de alto impulso!
        </p>

        <div className="pt-3">
          <button
            id="btn-awareness-continue"
            onClick={onContinue}
            className="w-full py-4 px-6 bg-[#2B160F] hover:bg-[#1a0c08] text-white font-black text-base rounded-2xl transition-all shadow-xl flex items-center justify-center gap-2 cursor-pointer font-poppins uppercase tracking-wider active:scale-98 animate-pulse-glow"
          >
            <span>VER MEU PLANO DE VENDAS</span>
            <ArrowRight className="w-5 h-5 text-amber-400 stroke-[3]" />
          </button>
        </div>
      </div>
    </div>
  );
};

