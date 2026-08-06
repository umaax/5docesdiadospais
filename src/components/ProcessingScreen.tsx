import React, { useState, useEffect } from 'react';
import { CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import { analytics } from '../utils/analytics';

interface ProcessingScreenProps {
  onComplete: () => void;
}

export const ProcessingScreen: React.FC<ProcessingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [checkedItems, setCheckedItems] = useState<number[]>([]);

  useEffect(() => {
    analytics.track('quiz_processing_start');

    const duration = 2500; // 2.5 seconds
    const intervalTime = 50;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 33 && !checkedItems.includes(1)) {
          setCheckedItems((c) => [...c, 1]);
        }
        if (next >= 66 && !checkedItems.includes(2)) {
          setCheckedItems((c) => [...c, 2]);
        }
        if (next >= 95 && !checkedItems.includes(3)) {
          setCheckedItems((c) => [...c, 3]);
        }
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 200);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div id="quiz-processing-container" className="w-full max-w-lg mx-auto px-4 py-12 text-center font-sans">
      <div className="bg-white border-2 border-amber-200/90 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 text-white rounded-2xl mx-auto flex items-center justify-center shadow-lg">
          <Loader2 className="w-8 h-8 animate-spin text-white" />
        </div>

        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 text-xs font-black text-orange-600 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Inteligência de Vendas
          </span>
          <h3 id="processing-title" className="text-xl sm:text-2xl font-extrabold text-[#2B160F] font-poppins">
            Criando seu Plano Lucrativo de Dia dos Pais…
          </h3>
        </div>

        {/* Progress bar */}
        <div className="space-y-2">
          <div className="w-full bg-stone-100 h-3.5 rounded-full overflow-hidden border border-amber-200 p-0.5">
            <div
              className="bg-gradient-to-r from-orange-500 to-amber-500 h-full transition-all duration-75 ease-out rounded-full shadow-xs"
              style={{ width: `${Math.min(100, Math.round(progress))}%` }}
            />
          </div>
          <p className="text-xs font-mono font-black text-stone-600 text-right">
            {Math.min(100, Math.round(progress))}% CONCLUÍDO
          </p>
        </div>

        {/* Checked Checklist */}
        <div className="space-y-3 text-left max-w-xs mx-auto pt-2">
          <div className={`flex items-center gap-3 transition-opacity duration-300 ${checkedItems.includes(1) ? 'opacity-100 text-[#2B160F]' : 'opacity-40 text-stone-400'}`}>
            <CheckCircle2 className={`w-5 h-5 ${checkedItems.includes(1) ? 'text-emerald-600 stroke-[2.5]' : 'text-stone-300'}`} />
            <span className="text-sm font-bold font-poppins">1. Potencial de produção local</span>
          </div>
          <div className={`flex items-center gap-3 transition-opacity duration-300 ${checkedItems.includes(2) ? 'opacity-100 text-[#2B160F]' : 'opacity-40 text-stone-400'}`}>
            <CheckCircle2 className={`w-5 h-5 ${checkedItems.includes(2) ? 'text-emerald-600 stroke-[2.5]' : 'text-stone-300'}`} />
            <span className="text-sm font-bold font-poppins">2. Cardápio campeão de impulso</span>
          </div>
          <div className={`flex items-center gap-3 transition-opacity duration-300 ${checkedItems.includes(3) ? 'opacity-100 text-[#2B160F]' : 'opacity-40 text-stone-400'}`}>
            <CheckCircle2 className={`w-5 h-5 ${checkedItems.includes(3) ? 'text-emerald-600 stroke-[2.5]' : 'text-stone-300'}`} />
            <span className="text-sm font-bold font-poppins">3. Roteiro rápido de PIX imediato</span>
          </div>
        </div>
      </div>
    </div>
  );
};

