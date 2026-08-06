import { AnalyticsEvent } from '../types';

declare global {
  interface Window {
    dataLayer?: any[];
    fbq?: any;
    gtag?: any;
  }
}

type EventListener = (events: AnalyticsEvent[]) => void;

class AnalyticsManager {
  private events: AnalyticsEvent[] = [];
  private listeners: EventListener[] = [];

  constructor() {
    if (typeof window !== 'undefined') {
      window.dataLayer = window.dataLayer || [];
    }
  }

  public track(eventName: string, payload: Record<string, any> = {}) {
    const eventItem: AnalyticsEvent = {
      id: Math.random().toString(36).substring(2, 9),
      eventName,
      payload: {
        ...payload,
        url: typeof window !== 'undefined' ? window.location.href : '',
      },
      timestamp: new Date().toLocaleTimeString(),
    };

    this.events.unshift(eventItem);
    if (this.events.length > 50) this.events.pop();

    // Standard Window DataLayer
    if (typeof window !== 'undefined') {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: eventName,
        ...payload,
        timestamp: new Date().toISOString(),
      });

      // Meta Pixel stub call if fbq is present
      if (typeof window.fbq === 'function') {
        window.fbq('trackCustom', eventName, payload);
      }
    }

    this.notify();
  }

  public subscribe(listener: EventListener) {
    this.listeners.push(listener);
    listener([...this.events]);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach((l) => l([...this.events]));
  }

  public getEvents() {
    return this.events;
  }

  public clearEvents() {
    this.events = [];
    this.notify();
  }
}

export const analytics = new AnalyticsManager();
