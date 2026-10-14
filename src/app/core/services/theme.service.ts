import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Theme } from '../models/portfolio.models';

const THEME_STORAGE_KEY = 'sm_portfolio_theme';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  readonly theme = signal<Theme>('dark');
  readonly isDark = computed(() => this.theme() === 'dark');

  constructor() {
    this.initializeTheme();
  }

  private initializeTheme(): void {
    if (!this.isBrowser) {
      return;
    }

    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) as Theme | null;
      if (savedTheme === 'light' || savedTheme === 'dark') {
        this.setTheme(savedTheme, false);
        return;
      }

      // Fallback to system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      this.setTheme(prefersDark ? 'dark' : 'light', false);
    } catch {
      this.setTheme('dark', false);
    }
  }

  setTheme(newTheme: Theme, persist = true): void {
    this.theme.set(newTheme);

    if (this.isBrowser) {
      const root = document.documentElement;
      root.setAttribute('data-theme', newTheme);
      if (newTheme === 'dark') {
        root.classList.add('dark');
        root.classList.remove('light');
      } else {
        root.classList.add('light');
        root.classList.remove('dark');
      }

      if (persist) {
        try {
          localStorage.setItem(THEME_STORAGE_KEY, newTheme);
        } catch {
          // Ignore localStorage errors (e.g. private browsing storage quota)
        }
      }
    }
  }

  toggleTheme(): void {
    const nextTheme: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.setTheme(nextTheme, true);
  }
}
