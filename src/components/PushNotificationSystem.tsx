import React, { useState, useEffect } from 'react';
import { PUSH_RECOVERY_CAMPAIGNS } from '../data/pushTemplates';
import { PushNotificationItem } from '../types';
import { Bell, X, ExternalLink, Zap, AlertTriangle } from 'lucide-react';
import { appendUtmsToUrl } from '../utils/storage';
import { analytics } from '../utils/analytics';

interface PushNotificationSystemProps {
  checkoutUrl: string;
  hasStartedQuiz: boolean;
  hasCompletedQuiz: boolean;
}

export const PushNotificationSystem: React.FC<PushNotificationSystemProps> = ({
  checkoutUrl,
  hasStartedQuiz,
  hasCompletedQuiz,
}) => {
  const [activePush, setActivePush] = useState<PushNotificationItem | null>(null);
  const [pushPermission, setPushPermission] = useState<NotificationPermission>('default');
  const [dismissedPushes, setDismissedPushes] = useState<string[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setPushPermission(Notification.permission);
    }
  }, []);

  const requestBrowserPermission = async () => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      try {
        const perm = await Notification.requestPermission();
        setPushPermission(perm);
        analytics.track('push_permission_changed', { permission: perm });
      } catch (e) {
        console.error('Push notification request error', e);
      }
    }
  };

  const triggerPush = (item: PushNotificationItem) => {
    if (dismissedPushes.includes(item.id)) return;

    setActivePush(item);
    analytics.track('push_triggered', { pushId: item.id, title: item.title });

    // Try native browser notification if granted
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(item.title, {
          body: item.body,
          icon: '/favicon.ico',
        });
      } catch (e) {}
    }
  };

  // Exit-intent trigger
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 10 && hasStartedQuiz && !activePush) {
        const item = PUSH_RECOVERY_CAMPAIGNS.find((p) => p.triggerCondition === 'exit_intent');
        if (item) triggerPush(item);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasStartedQuiz, activePush, dismissedPushes]);

  // Abandoned quiz timer push (after 20s if in quiz)
  useEffect(() => {
    if (hasStartedQuiz && !hasCompletedQuiz) {
      const timer = setTimeout(() => {
        const item = PUSH_RECOVERY_CAMPAIGNS.find((p) => p.triggerCondition === 'abandoned_quiz');
        if (item) triggerPush(item);
      }, 20000);

      return () => clearTimeout(timer);
    }
  }, [hasStartedQuiz, hasCompletedQuiz]);

  const handlePushClick = () => {
    if (!activePush) return;
    const finalUrl = appendUtmsToUrl(checkoutUrl);
    analytics.track('push_click', { pushId: activePush.id, destination: finalUrl });
    window.location.href = finalUrl;
  };

  const handleDismiss = () => {
    if (activePush) {
      setDismissedPushes((prev) => [...prev, activePush.id]);
      setActivePush(null);
    }
  };

  return (
    <>
      {/* Web Push Banner Toast */}
      {activePush && (
        <div id="push-notification-toast" className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-96 z-50 bg-[#2B160F] text-white border-2 border-orange-500 rounded-2xl shadow-2xl p-4 animate-slide-up transition-all font-sans">
          <div className="flex items-start justify-between gap-3 mb-2">
            <div className="flex items-center gap-2">
              <span className="text-xl">{activePush.icon}</span>
              <span className="text-[11px] font-black uppercase tracking-wider bg-gradient-to-r from-orange-500 to-amber-500 text-white px-2.5 py-0.5 rounded-md font-poppins">
                {activePush.badgeText || 'NOTIFICAÇÃO PUSH'}
              </span>
            </div>

            <button
              onClick={handleDismiss}
              className="text-stone-400 hover:text-white p-1 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <h4 className="text-sm font-extrabold text-amber-100 mb-1 leading-snug font-poppins">
            {activePush.title}
          </h4>

          <p className="text-xs text-stone-300 leading-relaxed mb-3 font-normal">
            {activePush.body}
          </p>

          <button
            onClick={handlePushClick}
            className="w-full py-3 px-4 bg-[#F05A28] hover:bg-[#d94c1f] text-white font-black text-xs rounded-xl shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-transform active:scale-95 font-poppins uppercase tracking-wider animate-pulse-glow"
          >
            <span>RESGATAR PLANO DE R$10 AGORA</span>
            <ExternalLink className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      )}

      {/* Floating Push Permission Prompt helper */}
      {pushPermission === 'default' && (
        <div className="fixed bottom-20 right-4 z-40 bg-white/95 backdrop-blur-md border-2 border-amber-300 p-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs text-stone-800 font-sans">
          <Bell className="w-4 h-4 text-[#F05A28] animate-bounce shrink-0" />
          <span className="font-bold text-[11px] font-poppins">Ativar alertas de oferta R$10?</span>
          <button
            onClick={requestBrowserPermission}
            className="bg-[#2B160F] text-amber-300 text-[10px] font-black px-3 py-1.5 rounded-xl hover:bg-black transition-colors cursor-pointer font-poppins uppercase tracking-wider"
          >
            Ativar
          </button>
        </div>
      )}
    </>
  );
};
