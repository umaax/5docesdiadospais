import React, { useState } from 'react';
import { EMAIL_REMARKETING_SEQUENCE } from '../data/emailTemplates';
import { EmailTemplate } from '../types';
import { Mail, X, Copy, Check, Send, Sparkles, ExternalLink, Code2, Zap } from 'lucide-react';
import { analytics } from '../utils/analytics';

interface EmailRemarketingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  checkoutUrl: string;
}

export const EmailRemarketingDrawer: React.FC<EmailRemarketingDrawerProps> = ({
  isOpen,
  onClose,
  checkoutUrl,
}) => {
  const [activeTabId, setActiveTabId] = useState<string>('email_stage_1');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [testEmailInput, setTestEmailInput] = useState<string>('');
  const [dispatchStatus, setDispatchStatus] = useState<string | null>(null);

  if (!isOpen) return null;

  const activeEmail = EMAIL_REMARKETING_SEQUENCE.find((e) => e.id === activeTabId) || EMAIL_REMARKETING_SEQUENCE[0];

  const getProcessedHtml = (html: string) => {
    return html.replace(/{{CHECKOUT_URL}}/g, checkoutUrl);
  };

  const handleCopyHtml = (template: EmailTemplate) => {
    const finalHtml = getProcessedHtml(template.bodyHtml);
    navigator.clipboard.writeText(finalHtml);
    setCopiedId(`html_${template.id}`);
    analytics.track('email_copied', { emailId: template.id, type: 'html' });
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopySubject = (template: EmailTemplate) => {
    navigator.clipboard.writeText(template.subject);
    setCopiedId(`subject_${template.id}`);
    analytics.track('email_copied', { emailId: template.id, type: 'subject' });
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSimulateDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testEmailInput || !testEmailInput.includes('@')) return;

    setDispatchStatus('Disparando sequência para o lead...');
    analytics.track('email_sequence_simulated', { email: testEmailInput, stage: activeEmail.id });

    setTimeout(() => {
      setDispatchStatus(`✅ Sequência enviada com sucesso para ${testEmailInput}!`);
      setTimeout(() => setDispatchStatus(null), 3500);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white border border-stone-200 w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-[#2B160F] text-amber-50 p-4 sm:p-6 flex items-center justify-between border-b border-orange-500/30 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-orange-500/20 text-orange-400 rounded-xl flex items-center justify-center border border-orange-500/30">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-base sm:text-lg text-white">
                Sistema de Automação de E-mail (Remarketing Agressivo)
              </h3>
              <p className="text-xs text-amber-200/80">
                4 Etapas de conversão de carrinhos abandonados & leads frios
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-stone-400 hover:text-white p-2 rounded-xl bg-amber-950/40 hover:bg-amber-900/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Tabs */}
        <div className="flex border-b border-stone-200 bg-stone-50 overflow-x-auto shrink-0 px-4 pt-3 gap-2">
          {EMAIL_REMARKETING_SEQUENCE.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setActiveTabId(item.id)}
              className={`py-2.5 px-3.5 rounded-t-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                activeTabId === item.id
                  ? 'bg-white border-t-2 border-[#F05A28] text-[#2B160F] shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-orange-100 text-orange-700 font-mono text-[11px] flex items-center justify-center">
                {idx + 1}
              </span>
              <span>{item.triggerDelay}</span>
            </button>
          ))}
        </div>

        {/* Body View */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 grow">
          <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-[#2B160F] uppercase tracking-wide">
                {activeEmail.stageName}
              </span>
              <span className="text-[11px] font-mono text-stone-500">
                Gatilho: {activeEmail.triggerDelay}
              </span>
            </div>

            {/* Subject line */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-stone-500 uppercase block">Assunto do E-mail:</label>
              <div className="flex items-center justify-between gap-2 bg-white border border-stone-200 p-2.5 rounded-xl">
                <span className="text-xs sm:text-sm font-extrabold text-stone-900">{activeEmail.subject}</span>
                <button
                  onClick={() => handleCopySubject(activeEmail)}
                  className="text-xs font-bold text-[#F05A28] hover:text-orange-700 shrink-0 flex items-center gap-1 cursor-pointer"
                >
                  {copiedId === `subject_${activeEmail.id}` ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === `subject_${activeEmail.id}` ? 'Copiado!' : 'Copiar Assunto'}</span>
                </button>
              </div>
            </div>

            {/* Preview text */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-stone-500 uppercase block">Texto de Pré-visualização (Preheader):</label>
              <div className="text-xs text-stone-600 bg-white border border-stone-200 p-2 rounded-xl italic">
                {activeEmail.previewText}
              </div>
            </div>
          </div>

          {/* Rendered HTML Box */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-stone-700 uppercase tracking-wide flex items-center gap-1.5">
                <Code2 className="w-4 h-4 text-orange-500" />
                <span>Pré-visualização do Template HTML:</span>
              </h4>
              <button
                onClick={() => handleCopyHtml(activeEmail)}
                className="text-xs font-bold text-white bg-[#2B160F] hover:bg-black px-3 py-1.5 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs"
              >
                {copiedId === `html_${activeEmail.id}` ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedId === `html_${activeEmail.id}` ? 'HTML Copiado!' : 'Copiar HTML Completo'}</span>
              </button>
            </div>

            <div
              className="border border-stone-300 rounded-2xl p-4 bg-white shadow-inner max-h-72 overflow-y-auto"
              dangerouslySetInnerHTML={{ __html: getProcessedHtml(activeEmail.bodyHtml) }}
            />
          </div>

          {/* Test Lead Dispatch Form */}
          <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 space-y-3">
            <h4 className="text-xs font-bold text-stone-900 uppercase flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-orange-500" />
              <span>Simulador de Disparo de Remarketing (Webhook / CRM)</span>
            </h4>

            <form onSubmit={handleSimulateDispatch} className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                required
                placeholder="Insira o e-mail do lead para testar..."
                value={testEmailInput}
                onChange={(e) => setTestEmailInput(e.target.value)}
                className="flex-1 bg-white border border-stone-300 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-[#F05A28]"
              />
              <button
                type="submit"
                className="bg-[#F05A28] hover:bg-[#d94c1f] text-white font-extrabold text-xs px-4 py-2 rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Testar Disparo</span>
              </button>
            </form>

            {dispatchStatus && (
              <p className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 p-2 rounded-xl">
                {dispatchStatus}
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-stone-100 p-4 border-t border-stone-200 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-stone-300 hover:bg-stone-400 text-stone-800 font-bold text-xs rounded-xl transition-colors cursor-pointer"
          >
            Fechar Automação
          </button>
        </div>
      </div>
    </div>
  );
};
