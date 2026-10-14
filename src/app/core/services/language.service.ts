import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Language, PortfolioData } from '../models/portfolio.models';
import { PORTFOLIO_DATA_EN } from '../data/portfolio-data.en';
import { PORTFOLIO_DATA_AR } from '../data/portfolio-data.ar';

const LANG_STORAGE_KEY = 'sm_portfolio_lang';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  readonly currentLang = signal<Language>('en');

  readonly data = computed<PortfolioData>(() =>
    this.currentLang() === 'ar' ? PORTFOLIO_DATA_AR : PORTFOLIO_DATA_EN
  );

  readonly isRtl = computed<boolean>(() => this.currentLang() === 'ar');
  readonly currentDir = computed<'ltr' | 'rtl'>(() => (this.currentLang() === 'ar' ? 'rtl' : 'ltr'));

  constructor() {
    this.initializeLanguage();
  }

  private initializeLanguage(): void {
    if (!this.isBrowser) {
      return;
    }

    try {
      const savedLang = localStorage.getItem(LANG_STORAGE_KEY) as Language | null;
      if (savedLang === 'en' || savedLang === 'ar') {
        this.setLanguage(savedLang, false);
        return;
      }

      // Check browser language preference (starts with 'ar' -> Arabic)
      const browserPref = navigator.language?.toLowerCase() || '';
      if (browserPref.startsWith('ar')) {
        this.setLanguage('ar', false);
        return;
      }

      this.setLanguage('en', false);
    } catch {
      this.setLanguage('en', false);
    }
  }

  setLanguage(newLang: Language, persist = true): void {
    this.currentLang.set(newLang);

    if (this.isBrowser) {
      const dir = newLang === 'ar' ? 'rtl' : 'ltr';
      const root = document.documentElement;
      root.setAttribute('lang', newLang);
      root.setAttribute('dir', dir);

      // Dynamically update document title based on language
      if (newLang === 'ar') {
        document.title = 'صالح محمد — مهندس برمجيات وتطوير الأنظمة الخلفية (.NET / APIs)';
      } else {
        document.title = 'Saleh Mohamed — Software Engineer // Backend & Systems Integrations';
      }

      if (persist) {
        try {
          localStorage.setItem(LANG_STORAGE_KEY, newLang);
        } catch {
          // Ignore localStorage errors
        }
      }
    }
  }

  toggleLanguage(): void {
    const nextLang: Language = this.currentLang() === 'en' ? 'ar' : 'en';
    this.setLanguage(nextLang, true);
  }
}
