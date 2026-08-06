import React from 'react';
import { ShieldCheck, Flame } from 'lucide-react';

interface HeaderBannerProps {
  deadlineStr?: string;
}

export const HeaderBanner: React.FC<HeaderBannerProps> = () => {
  return (
    <div id="header-urgency-banner" className="bg-[#2B160F] text-amber-50 text-xs sm:text-sm py-2.5 px-4 sticky top-0 z-40 shadow-lg border-b border-orange-500/30 font-sans">
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-2 text-center sm:text-left">
        <div className="flex items-center gap-2 mx-auto sm:mx-0">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-black bg-gradient-to-r from-orange-500/30 to-amber-500/20 text-orange-400 border border-orange-500/40 tracking-wider font-poppins uppercase shadow-xs">
            <Flame className="w-3.5 h-3.5 mr-1.5 text-orange-400 animate-pulse fill-orange-400" /> COMECE A VENDER AINDA HOJE
          </span>
          <span className="hidden sm:inline text-amber-200/90 text-xs font-medium">Dia dos Pais • Oferta de Impulso</span>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-xs text-amber-200/90 font-semibold">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Materiais Digitais com Acesso Imediato</span>
        </div>
      </div>
    </div>
  );
};

