import { PushNotificationItem } from '../types';

export const PUSH_RECOVERY_CAMPAIGNS: PushNotificationItem[] = [
  {
    id: 'push_exit_intent',
    delayMs: 500,
    title: '⚠️ Espere! Seu plano de R$10 está quase pronto',
    body: 'Não saia de mãos vazias. As 5 receitas e mensagens do WhatsApp estão reservadas com desconto!',
    icon: '🍰',
    badgeText: 'RECUPERAÇÃO',
    ctaUrl: '{{CHECKOUT_URL}}',
    triggerCondition: 'exit_intent',
  },
  {
    id: 'push_quiz_abandon',
    delayMs: 30000,
    title: '🎁 [Faltam 2 cliques] Resgate seu Kit Dia dos Pais por R$10',
    body: 'Fature até R$2.000 neste Dia dos Pais. Receba cardápio, custos e fotos prontas.',
    icon: '🎁',
    badgeText: 'OFERTA R$10',
    ctaUrl: '{{CHECKOUT_URL}}',
    triggerCondition: 'abandoned_quiz',
  },
  {
    id: 'push_checkout_reminder',
    delayMs: 60000,
    title: '🚨 Vagas do lote promocional acabando!',
    body: 'Apenas mais 7 licenças por R$10 restantes para o Dia dos Pais. Garanta agora!',
    icon: '⚡',
    badgeText: 'URGENTE',
    ctaUrl: '{{CHECKOUT_URL}}',
    triggerCondition: 'checkout_intent',
  },
];
