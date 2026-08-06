import React, { useState, useEffect } from 'react';
import { Clock, ShieldCheck, Flame } from 'lucide-react';

interface HeaderBannerProps {
  deadlineStr: string;
}

export const HeaderBanner: React.FC<HeaderBannerProps> = ({ deadlineStr }) => {
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number; expired: boolean }>({
    hours: 2,
    minutes: 45,
    seconds: 0,
    expired: false,
  });

  useEffect(() => {
    const calculateTime = () => {
      try {
        const deadline = new Date(deadlineStr).getTime();
        const now = new Date().getTime();
        const diff = deadline - now;

        if (diff <= 0) {
          setTimeLeft({ hours: 0, minutes: 0, seconds: 0, expired: true });
        } else {
          const hours = Math.floor(diff / (1000 * 60 * 60));
          const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((diff % (1000 * 60)) / 1000);
          setTimeLeft({ hours, minutes, seconds, expired: false });
        }
      } catch (e) {
        setTimeLeft({ hours: 2, minutes: 30, seconds: 0, expired: false });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [deadlineStr]);

  if (timeLeft.expired) {
    return (
      <div id="header-urgency-banner-expired" className="bg-[#2B160F] text-amber-100 text-xs sm:text-sm py-2 px-4 text-center font-medium border-b border-amber-900/40 font-sans">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-400 inline" />
          <span>Campanha Dia dos Pais • Materiais Digitais com Acesso Imediato</span>
        </span>
      </div>
    );
  }

  const format2Digits = (n: number) => n.toString().padStart(2, '0');

  return (
    <div id="header-urgency-banner" className="bg-[#2B160F] text-amber-50 text-xs sm:text-sm py-2.5 px-4 sticky top-0 z-40 shadow-lg border-b border-orange-500/30 font-sans">
      <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-2 text-center sm:text-left">
        <div className="flex items-center gap-2 mx-auto sm:mx-0">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-extrabold bg-gradient-to-r from-orange-500/30 to-amber-500/20 text-orange-400 border border-orange-500/40 tracking-wider font-poppins uppercase">
            <Flame className="w-3.5 h-3.5 mr-1 text-orange-400 animate-pulse fill-orange-400" /> COMECE AINDA HOJE
          </span>
          <span className="hidden md:inline text-amber-200/90 text-xs font-medium">Dia dos Pais • Oferta de Impulso</span>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs font-black mx-auto sm:mx-0 bg-black/60 px-3.5 py-1 rounded-full border border-amber-700/50 shadow-inner">
          <Clock className="w-3.5 h-3.5 text-orange-400" />
          <span className="text-amber-200 font-sans text-[11px] font-bold mr-1">Preço R$10 expira em:</span>
          <span className="text-orange-400 font-bold">{format2Digits(timeLeft.hours)}h</span>
          <span className="text-amber-400 font-bold">:</span>
          <span className="text-orange-400 font-bold">{format2Digits(timeLeft.minutes)}m</span>
          <span className="text-amber-400 font-bold">:</span>
          <span className="text-orange-400 font-bold">{format2Digits(timeLeft.seconds)}s</span>
        </div>
      </div>
    </div>
  );
};
