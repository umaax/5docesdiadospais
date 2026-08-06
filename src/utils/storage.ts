import { QuizAnswers } from '../types';

const STORAGE_KEY_ANSWERS = 'quiz_fatherday_doces_answers';
const STORAGE_KEY_STEP = 'quiz_fatherday_doces_step';
const STORAGE_KEY_UTM = 'quiz_fatherday_doces_utms';

export function getStoredAnswers(): QuizAnswers {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_ANSWERS);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Failed to load stored answers', e);
  }
  return { salesChannels: [] };
}

export function saveStoredAnswers(answers: QuizAnswers): void {
  try {
    localStorage.setItem(STORAGE_KEY_ANSWERS, JSON.stringify(answers));
  } catch (e) {
    console.error('Failed to save answers', e);
  }
}

export function getStoredStep(): number {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_STEP);
    if (raw) return parseInt(raw, 10);
  } catch (e) {}
  return 0; // 0 is landing page
}

export function saveStoredStep(step: number): void {
  try {
    localStorage.setItem(STORAGE_KEY_STEP, step.toString());
  } catch (e) {}
}

export function captureAndStoreUtms(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const utms: Record<string, string> = {};
    const relevantKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'src', 'sck'];

    relevantKeys.forEach((key) => {
      const val = urlParams.get(key);
      if (val) utms[key] = val;
    });

    if (Object.keys(utms).length > 0) {
      localStorage.setItem(STORAGE_KEY_UTM, JSON.stringify(utms));
      return utms;
    } else {
      const stored = localStorage.getItem(STORAGE_KEY_UTM);
      if (stored) return JSON.parse(stored);
    }
  } catch (e) {}
  return {};
}

export function appendUtmsToUrl(baseUrl: string): string {
  try {
    const utms = captureAndStoreUtms();
    if (!utms || Object.keys(utms).length === 0) return baseUrl;

    const url = new URL(baseUrl);
    Object.entries(utms).forEach(([k, v]) => {
      url.searchParams.set(k, v);
    });
    return url.toString();
  } catch (e) {
    return baseUrl;
  }
}

export function clearStoredProgress(): void {
  try {
    localStorage.removeItem(STORAGE_KEY_ANSWERS);
    localStorage.removeItem(STORAGE_KEY_STEP);
  } catch (e) {}
}
