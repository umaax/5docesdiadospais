export type QuizExperience = 'seller' | 'occasional' | 'baker_family' | 'beginner';
export type QuizBlocker = 'recipes' | 'pricing' | 'assets' | 'sales' | 'time';
export type QuizRevenueGoal = 'r500' | 'r1000' | 'r2000' | 'validation';
export type QuizCapacity = 'cap5' | 'cap10' | 'cap20' | 'cap20plus' | 'unknown';
export type QuizSalesChannel = 'whatsapp' | 'instagram' | 'local_groups' | 'friends_family' | 'none';

export interface QuizAnswers {
  experience?: QuizExperience;
  blocker?: QuizBlocker;
  revenueGoal?: QuizRevenueGoal;
  capacity?: QuizCapacity;
  socialProof?: string;
  salesChannels: QuizSalesChannel[];
}

export interface ProfileRecommendation {
  id: 'A' | 'B' | 'C';
  title: string;
  badge: string;
  text: string;
  recommendation: string;
}

export interface MathematicalScenario {
  title: string;
  kitsCount: number;
  unitPrice: number;
  totalGross: number;
  description: string;
}

export interface AnalyticsEvent {
  id: string;
  eventName: string;
  payload: Record<string, any>;
  timestamp: string;
}

export interface EmailTemplate {
  id: string;
  triggerDelay: string;
  stageName: string;
  subject: string;
  previewText: string;
  bodyHtml: string;
  ctaText: string;
  ctaUrl: string;
}

export interface PushNotificationItem {
  id: string;
  delayMs: number;
  title: string;
  body: string;
  icon: string;
  badgeText?: string;
  ctaUrl: string;
  triggerCondition: 'exit_intent' | 'abandoned_quiz' | 'checkout_intent' | 'timed';
}
