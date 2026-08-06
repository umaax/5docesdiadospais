import React, { useState, useEffect } from 'react';
import { analytics } from '../utils/analytics';
import { AnalyticsEvent } from '../types';
import { Settings, Mail, Activity, Link as LinkIcon, Calendar, Check, Play, RefreshCw, X, ChevronUp, ChevronDown } from 'lucide-react';

interface AdminToolbarProps {
  checkoutUrl: string;
  onUpdateCheckoutUrl: (url: string) => void;
  offerDeadline: string;
  onUpdateOfferDeadline: (deadline: string) => void;
  onOpenEmailDrawer: () => void;
  onResetQuiz: () => void;
  currentStep: number;
}

export const AdminToolbar: React.FC<AdminToolbarProps> = ({
  checkoutUrl,
  onUpdateCheckoutUrl,
  offerDeadline,
  onUpdateOfferDeadline,
  onOpenEmailDrawer,
  onResetQuiz,
  currentStep,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'config' | 'events'>('config');
  const [events, setEvents] = useState<AnalyticsEvent[]>([]);
  const [urlInput, setUrlInput] = useState(checkoutUrl);
  const [deadlineInput, setDeadlineInput] = useState(offerDeadline);
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    return analytics.subscribe((evs) => {
      setEvents(evs);
    });
  }, []);

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateCheckoutUrl(urlInput);
    onUpdateOfferDeadline(deadlineInput);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  return (
    <div id="admin-marketer-toolbar" className="fixed bottom-0 left-0 right-0 z-40 bg-[#2B160F] border-t-2 border-orange-500 text-white shadow-2xl">
      {/* Collapsed Bar */}
      <div className="max-w-4xl mx-auto px-4 py-2 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono font-bold text-amber-300 uppercase tracking-wider">ECOSSISTEMA DE CONVERSÃO</span>
          <span className="hidden sm:inline text-stone-400">| Passo atual: {currentStep === 0 ? 'Landing' : currentStep === 6 ? 'Resultado' : `Q${currentStep}`}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenEmailDrawer}
            className="bg-orange-600 hover:bg-orange-500 text-white font-extrabold px-3 py-1 rounded-lg text-[11px] flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>E-mail Remarketing</span>
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="bg-amber-950 hover:bg-black text-amber-200 border border-amber-800 px-3 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Settings className="w-3.5 h-3.5 text-orange-400" />
            <span>Painel de Controle</span>
            {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Expanded Control Drawer */}
      {isOpen && (
        <div className="bg-[#1e0e0a] border-t border-amber-900/60 p-4 max-w-4xl mx-auto space-y-4 max-h-80 overflow-y-auto">
          {/* Tabs */}
          <div className="flex items-center gap-2 border-b border-amber-900/50 pb-2">
            <button
              onClick={() => setActiveTab('config')}
              className={`px-3 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer flex items-center gap-1 ${
                activeTab === 'config' ? 'bg-[#F05A28] text-white' : 'text-stone-400 hover:text-white'
              }`}
            >
              <Settings className="w-3 h-3" /> Configuração da Oferta
            </button>
            <button
              onClick={() => setActiveTab('events')}
              className={`px-3 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer flex items-center gap-1 ${
                activeTab === 'events' ? 'bg-[#F05A28] text-white' : 'text-stone-400 hover:text-white'
              }`}
            >
              <Activity className="w-3 h-3 text-emerald-400" /> Inspector DataLayer ({events.length})
            </button>
            <button
              onClick={onResetQuiz}
              className="ml-auto text-amber-300 hover:text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" /> Reiniciar Quiz
            </button>
          </div>

          {/* Config Tab */}
          {activeTab === 'config' && (
            <form onSubmit={handleSaveConfig} className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-amber-200 block">URL de Checkout (CHECKOUT_URL):</label>
                <div className="flex gap-1">
                  <input
                    type="url"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    className="w-full bg-[#26130d] border border-amber-900 px-3 py-1.5 rounded-lg text-amber-100 font-mono focus:outline-hidden focus:border-orange-500 text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-amber-200 block">Prazo da Oferta (OFFER_DEADLINE ISO):</label>
                <input
                  type="text"
                  value={deadlineInput}
                  onChange={(e) => setDeadlineInput(e.target.value)}
                  className="w-full bg-[#26130d] border border-amber-900 px-3 py-1.5 rounded-lg text-amber-100 font-mono focus:outline-hidden focus:border-orange-500 text-xs"
                />
              </div>

              <div className="sm:col-span-2 flex items-center justify-between pt-1">
                <p className="text-[11px] text-amber-200/60">
                  Qualquer parâmetro UTM na URL será automaticamente repassado para o checkout.
                </p>
                <button
                  type="submit"
                  className="bg-[#F05A28] hover:bg-[#d94c1f] text-white font-extrabold px-4 py-1.5 rounded-lg text-xs transition-colors flex items-center gap-1 cursor-pointer"
                >
                  {copiedUrl ? <Check className="w-3.5 h-3.5" /> : null}
                  <span>{copiedUrl ? 'Configurações Salvas!' : 'Salvar Alteraçoes'}</span>
                </button>
              </div>
            </form>
          )}

          {/* Events Inspector Tab */}
          {activeTab === 'events' && (
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between text-stone-400">
                <span>Rastreamento em Tempo Real (window.dataLayer & Meta Pixel Stub)</span>
                <button
                  onClick={() => analytics.clearEvents()}
                  className="text-orange-400 hover:underline text-[11px] cursor-pointer"
                >
                  Limpar Logs
                </button>
              </div>

              <div className="bg-black/80 rounded-xl p-3 font-mono text-[11px] max-h-44 overflow-y-auto space-y-1 border border-amber-900/40">
                {events.length === 0 ? (
                  <p className="text-stone-500 italic">Nenhum evento registrado ainda. Interaja com o quiz...</p>
                ) : (
                  events.map((ev) => (
                    <div key={ev.id} className="text-emerald-400 border-b border-stone-800 pb-1 flex justify-between gap-2">
                      <div>
                        <span className="text-orange-400 font-bold">{ev.eventName}</span>
                        <span className="text-stone-300 text-[10px] ml-2">{JSON.stringify(ev.payload)}</span>
                      </div>
                      <span className="text-stone-500 text-[10px] shrink-0">{ev.timestamp}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
